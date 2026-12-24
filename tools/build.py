#!/usr/bin/env python3
"""Gom wiki/qa/*.md, wiki/items-info.md, game-notes.md và icons.md thành wiki/data.js.

Chạy từ thư mục gốc: python3 tools/build.py
Chỉ dùng thư viện có sẵn. Báo lỗi và dừng nếu thiếu hình hoặc sơ đồ.
"""
import html, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GROUPS = ["Nước", "Rượu", "Trồng trọt và gen", "Máy và module",
          "Đạn và súng", "Nhân vật và quest", "Kho và trao đổi"]
TAGS = {"game": "thấy trong game", "tự tính": "tự tính", "đoán": "đoán"}
errors = []


def inline(s):
    s = html.escape(s, quote=False)
    codes = []

    def code(m):
        c = m.group(1)
        k = c.strip("[]")
        codes.append(f'<span class="tag tag-{list(TAGS).index(k)}">{TAGS[k]}</span>'
                     if k in TAGS and c != k else f"<code>{c}</code>")
        return f"\0{len(codes) - 1}\0"

    s = re.sub(r"`([^`]+)`", code, s)
    s = re.sub(r"\[([^\]]+)\]\((https?://[^)\s]+|[\w./-]+)\)", r'<a href="\2">\1</a>', s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"\*(.+?)\*", r"<em>\1</em>", s)
    return re.sub(r"\0(\d+)\0", lambda m: codes[int(m.group(1))], s)


LI = re.compile(r"^(\s*)([-*]|\d+\.)\s+(.*)$")


def render_list(lines, i):
    ind, mark = len(LI.match(lines[i]).group(1)), LI.match(lines[i]).group(2)
    tag = "ol" if mark[0].isdigit() else "ul"
    out = [f"<{tag}>"]
    while i < len(lines):
        m = LI.match(lines[i])
        if not m or len(m.group(1)) < ind:
            break
        if len(m.group(1)) > ind:
            sub, i = render_list(lines, i)
            out[-1] = out[-1][:-5] + sub + "</li>"
            continue
        if m.group(2)[0].isdigit() != (tag == "ol"):
            break
        out.append(f"<li>{inline(m.group(3))}</li>")
        i += 1
    return "".join(out) + f"</{tag}>", i


def md(text):
    lines, out, i = text.strip().split("\n"), [], 0
    while i < len(lines):
        l = lines[i]
        if not l.strip():
            i += 1
        elif m := re.match(r"^(#{2,4})\s+(.*)$", l):
            n = len(m.group(1))
            out.append(f"<h{n}>{inline(m.group(2))}</h{n}>")
            i += 1
        elif l.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                rows.append([c.strip() for c in lines[i].strip().strip("|").split("|")])
                i += 1
            head = "".join(f"<th>{inline(c)}</th>" for c in rows[0])
            body = "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>" for r in rows[2:])
            out.append(f'<div class="table"><table><thead><tr>{head}</tr></thead><tbody>{body}</tbody></table></div>')
        elif LI.match(l):
            h, i = render_list(lines, i)
            out.append(h)
        else:
            p = []
            while i < len(lines) and lines[i].strip() and lines[i][0] not in "|#" and not LI.match(lines[i]):
                p.append(lines[i])
                i += 1
            out.append(f"<p>{inline(' '.join(p))}</p>")
    return "\n".join(out)


def source(s):
    url = s.replace("w:", "https://wikily.gg/probably-stolen/", 1) if s.startswith("w:") else s
    host = re.sub(r"^www\.", "", url.split("/")[2])
    name = url.rstrip("/").split("/")[-1].replace("-", " ")
    return {"url": url, "label": f"{host}: {name}"}


def split(s):
    return [x.strip() for x in s.split(",") if x.strip()]


def read_icons():
    items, npcs, cur = {}, {}, None
    for l in (ROOT / "icons.md").read_text().split("\n"):
        if l.startswith("## "):
            cur = items if l.startswith("## Vật phẩm") else npcs if l.startswith("## Nhân vật") else None
        elif cur is not None and l.startswith("| ") and not l.startswith("| File"):
            f, name, note = [c.strip() for c in l.strip().strip("|").split("|")]
            cur[f] = {"name": name, "note": note}
    for d, folder in ((items, "items"), (npcs, "npc")):
        disk = {p.stem for p in (ROOT / "icons" / folder).glob("*.webp")}
        if disk != set(d):
            errors.append(f"icons.md lệch với icons/{folder}: {sorted(disk ^ set(d))}")
    return items, npcs


def read_info(items, npcs):
    """Thông tin tooltip. Thiếu dòng nào thì báo lỗi, để món mới luôn có tooltip."""
    names, seen = {n["name"] for n in npcs.values()}, set()
    for l in (ROOT / "wiki/items-info.md").read_text().split("\n"):
        if not l.startswith("| ") or l.startswith("| File"):
            continue
        f, alias, *vals = [c.strip() for c in l.strip().strip("|").split("|")]
        if f not in items or f in seen or len(vals) != 5:
            errors.append(f"items-info.md: dòng sai, lạ hoặc trùng: {f}")
            continue
        seen.add(f)
        d = items[f]
        d.update({k: v for k, v in zip(("price", "size", "use", "sell", "illegal"), vals) if v != "-"})
        d["alias"] = split(alias) if alias != "-" else []
        errors.extend(f"items-info.md: {f} có người bán lạ {n}" for n in split(d.get("sell", "")) if n not in names)
    if missing := sorted(set(items) - seen):
        errors.append(f"items-info.md thiếu: {missing}")


def main():
    items, npcs = read_icons()
    read_info(items, npcs)
    qa, used = [], set()
    for p in sorted((ROOT / "wiki/qa").glob("*.md")):
        _, head, body = p.read_text().split("---\n", 2)
        f = dict(l.split(": ", 1) for l in head.strip().split("\n"))
        for k in ("hoi", "nhom", "ngay", "src"):
            if k not in f:
                errors.append(f"{p.name}: thiếu {k}")
        if f.get("nhom") not in GROUPS:
            errors.append(f"{p.name}: nhóm lạ {f.get('nhom')}")
        icons = split(f.get("hinh", ""))
        for ic in icons:
            if ic.removeprefix("npc/") not in (npcs if ic.startswith("npc/") else items):
                errors.append(f"{p.name}: không có hình {ic}")
        dia = split(f.get("sodo", ""))
        for d in dia:
            if not (ROOT / f"wiki/diagrams/{d}.png").exists():
                errors.append(f"{p.name}: không có sơ đồ {d}")
        used |= set(dia)
        qa.append({"id": p.stem, "q": f.get("hoi"), "group": f.get("nhom"), "date": f.get("ngay"),
                   "icons": icons, "dia": dia, "diaNote": f.get("ghichu_sodo", ""),
                   "src": [source(s) for s in split(f.get("src", ""))], "html": md(body)})
    orphan = {p.stem for p in (ROOT / "wiki/diagrams").glob("*.png")} - used
    if orphan:
        errors.append(f"sơ đồ không câu nào dùng: {sorted(orphan)}")
    notes = []
    for sec in re.split(r"^## ", (ROOT / "game-notes.md").read_text(), flags=re.M)[1:]:
        title, body = sec.split("\n", 1)
        notes.append({"title": title.strip(), "html": md(body)})
    if errors:
        sys.exit("LỖI\n" + "\n".join(errors))
    data = {"groups": GROUPS, "qa": qa, "notes": notes, "items": items, "npcs": npcs}
    (ROOT / "wiki/data.js").write_text("window.WIKI = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n")
    print(f"{len(qa)} câu hỏi, {len(used)} sơ đồ, {len(notes)} mục ghi chú, {len(items)} vật phẩm, {len(npcs)} nhân vật")


main()
