#!/usr/bin/env python3
"""Gom wiki/qa/*.md, wiki/items-info.md, wiki/items-detail.md, game-notes.md và icons.md thành wiki/data.js.

Chạy từ thư mục gốc: python3 tools/build.py
Chỉ dùng thư viện có sẵn. Báo lỗi và dừng nếu thiếu hình hoặc sơ đồ.
"""
import hashlib, html, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GROUPS = ["Nước", "Rượu", "Trồng trọt và gen", "Máy và module",
          "Đạn và súng", "Nhân vật và quest", "Kho và trao đổi"]
ITEM_GROUPS = ["Máy", "Module và nâng cấp máy", "Điện và tăng tốc", "Nước",
               "Rượu", "Trồng trọt và chăn nuôi", "Hóa chất và thuốc", "Đạn và nguyên liệu làm đạn",
               "Súng", "Kim loại, phế liệu, đồ in 3D", "Dụng cụ", "Kho chứa",
               "Giấy tờ, quest, đồ đặc biệt"]
TAGS = {"game": "thấy trong game", "tự tính": "tự tính", "đoán": "đoán", "tự chế": "tự chế được"}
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
    s = re.sub(r"\[([^\]]+)\]\((https?://[^)\s]+|#?[\w./-]+)\)", r'<a href="\2">\1</a>', s)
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
        f, vi, group, alias, *vals = [c.strip() for c in l.strip().strip("|").split("|")]
        if f not in items or f in seen or len(vals) != 5:
            errors.append(f"items-info.md: dòng sai, lạ hoặc trùng: {f}")
            continue
        seen.add(f)
        d = items[f]
        d["group"] = group
        if vi != "-":
            d["vi"] = vi
        if group not in ITEM_GROUPS:
            errors.append(f"items-info.md: {f} có nhóm lạ {group}")
        d.update({k: v for k, v in zip(("price", "size", "use", "sell", "illegal"), vals) if v != "-"})
        d["alias"] = split(alias) if alias != "-" else []
        errors.extend(f"items-info.md: {f} có người bán lạ {n}" for n in split(d.get("sell", "")) if n not in names)
    if missing := sorted(set(items) - seen):
        errors.append(f"items-info.md thiếu: {missing}")


def read_detail(items):
    for sec in re.split(r"^## ", (ROOT / "wiki/items-detail.md").read_text(), flags=re.M)[1:]:
        f, body = sec.split("\n", 1)
        f = f.strip()
        if f not in items or "detail" in items[f]:
            errors.append(f"items-detail.md: mục lạ hoặc trùng: {f}")
            continue
        src = re.search(r"^src: (.+)$", body, flags=re.M)
        url = src.group(1).strip() if src else f"w:items/{f}"
        items[f]["detail"] = md(re.sub(r"^src: .+$", "", body, flags=re.M))
        if url != "-":
            items[f]["src"] = source(url)


def check_content(items, pages):
    """Món không có mục chi tiết thì phải được một bài nhắc tới, để trang món không bị trống."""
    text = re.sub(r"<[^>]+>", "\n", "\n".join(pages))
    for f, d in items.items():
        names = "|".join(re.escape(html.escape(n, quote=False)) for n in [d["name"], *d.get("alias", [])])
        if "detail" not in d and not re.search(rf"(?<![\w.])(?:{names})(?!\w)", text):
            errors.append(f"items-detail.md: {f} chưa có nội dung và chưa bài nào nhắc tới")


FLOW_HEAD = re.compile(r"^## (xanh|lam|vàng|đỏ)(, bước)?: (.+)$")


def read_flow(p, items, npcs):
    """Sơ đồ có icon và tooltip. Cách viết xem mục Sơ đồ trong AGENTS.md."""
    out = {"title": "", "lanes": []}
    for n, l in enumerate(p.read_text().split("\n"), 1):
        l = l.strip()
        if not l:
            continue
        if l.startswith("# "):
            out["title"] = l[2:]
        elif m := FLOW_HEAD.match(l):
            out["lanes"].append({"color": m[1], "step": bool(m[2]), "name": m[3], "nodes": [], "grid": [], "say": ""})
        elif not out["lanes"]:
            errors.append(f"diagrams/{p.name}:{n}: chưa có dòng ## nào")
        elif l in ("->", "+", "hoặc"):
            out["lanes"][-1]["nodes"].append(l)
        elif l.startswith("- "):
            ic, sub, label = ([x.strip() for x in l[2:].split("|")] + ["", ""])[:3]
            if not ic.startswith("? ") and ic.removeprefix("npc/") not in (npcs if ic.startswith("npc/") else items):
                errors.append(f"diagrams/{p.name}:{n}: không có hình {ic}")
            node = {"id": ic, "sub": sub.removeprefix("[tự chế]").strip(), "label": label}
            if ";" in label:  # tên Anh; tên Việt
                node["label"], node["vi"] = [x.strip() for x in label.split(";", 1)]
            if sub.startswith("[tự chế]"):
                node["craft"] = True
            out["lanes"][-1]["nodes"].append(node)
        elif l.startswith("| "):
            row, grid = [c.strip() for c in l.strip("|").split("|")], out["lanes"][-1]["grid"]
            if grid and row[0] not in items:
                errors.append(f"diagrams/{p.name}:{n}: không có hình {row[0]}")
            if grid and len(row) != len(grid[0]):
                errors.append(f"diagrams/{p.name}:{n}: hàng có {len(row)} ô, dòng đầu có {len(grid[0])}")
            for pic in [x for c in row[1:] for x in (c.split(";") + ["", ""])[2].split()] if grid else []:
                if not (ROOT / f"icons/module/{pic}.webp").exists():
                    errors.append(f"diagrams/{p.name}:{n}: không có hình icons/module/{pic}.webp")
            grid.append(row)
        elif l.startswith("> "):
            out["lanes"][-1]["say"] += f"<p>{inline(l[2:])}</p>"
        else:
            errors.append(f"diagrams/{p.name}:{n}: dòng lạ: {l}")
    if not out["title"]:
        errors.append(f"diagrams/{p.name}: thiếu tiêu đề (# ...)")
    return out


def main():
    items, npcs = read_icons()
    read_info(items, npcs)
    read_detail(items)
    qa, used = [], set()
    flows = {p.stem: read_flow(p, items, npcs) for p in sorted((ROOT / "wiki/diagrams").glob("*.md"))}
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
            if d not in flows and not (ROOT / f"wiki/diagrams/{d}.png").exists():
                errors.append(f"{p.name}: không có sơ đồ {d}")
        used |= set(dia)
        qa.append({"id": p.stem, "q": f.get("hoi"), "group": f.get("nhom"), "date": f.get("ngay"),
                   "icons": icons, "dia": dia, "diaNote": f.get("ghichu_sodo", ""),
                   "src": [source(s) for s in split(f.get("src", ""))], "html": md(body)})
    orphan = {p.stem for p in (ROOT / "wiki/diagrams").glob("*.*")} - used
    if orphan:
        errors.append(f"sơ đồ không câu nào dùng: {sorted(orphan)}")
    notes = []
    for sec in re.split(r"^## ", (ROOT / "game-notes.md").read_text(), flags=re.M)[1:]:
        title, body = sec.split("\n", 1)
        notes.append({"title": title.strip(), "html": md(body)})
    check_content(items, [x["html"] for x in qa + notes])
    if errors:
        sys.exit("LỖI\n" + "\n".join(errors))
    data = {"groups": GROUPS, "itemGroups": ITEM_GROUPS, "qa": qa, "flows": flows, "notes": notes, "items": items, "npcs": npcs}
    (ROOT / "wiki/data.js").write_text("window.WIKI = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n")
    # Gắn mã theo nội dung, để trình duyệt không dùng lại bản cũ sau khi đăng.
    page = ROOT / "index.html"
    page.write_text(re.sub(r'"(wiki/[\w.]+\.(?:js|css))(?:\?v=\w+)?"', lambda m: f'"{m[1]}?v={hashlib.md5((ROOT / m[1]).read_bytes()).hexdigest()[:8]}"', page.read_text()))
    print(f"{len(qa)} câu hỏi, {len(used)} sơ đồ, {len(notes)} mục ghi chú, {len(items)} vật phẩm, {len(npcs)} nhân vật")


main()
