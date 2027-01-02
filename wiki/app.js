(() => {
  const W = window.WIKI, main = document.getElementById("main"), box = document.getElementById("q");
  const esc = s => s.replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  // Bỏ dấu để gõ "say nuoc" vẫn ra "Sậy Nước".
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  const text = h => { const t = document.createElement("template"); t.innerHTML = h.replace(/<\//g, " </"); return t.content.textContent; };

  const icon = id => {
    const npc = id.startsWith("npc/"), slug = npc ? id.slice(4) : id, d = (npc ? W.npcs : W.items)[slug];
    return {id, npc, name: d.name, vi: d.vi, note: d.note, d, src: `icons/${npc ? id : "items/" + id}.webp`, href: `#/${npc ? "nhan-vat" : "vat-pham"}/${slug}`};
  };
  const pic = i => `<span class="pic"><img src="${i.src}" alt="" loading="lazy"></span>`;
  const all = [...Object.keys(W.items), ...Object.keys(W.npcs).map(k => "npc/" + k)].map(icon);
  // Tên Anh ở trên, tên Việt ở dưới. Món chưa có tên Việt thì chỉ hiện tên Anh.
  const viHtml = s => s ? `<span class="vi" lang="vi">${esc(s)}</span>` : "";
  const nameHtml = i => esc(i.name) + viHtml(i.vi);
  // Ghi chú hay bắt đầu bằng tên Việt, bỏ đi để không hiện hai lần.
  const noteText = i => i.npc ? i.note && "Chung hình với " + i.note
    : i.vi && i.note.toLowerCase().startsWith(i.vi.toLowerCase()) && /^(, |$)/.test(i.note.slice(i.vi.length)) ? i.note.slice(i.vi.length + 2) : i.note;

  const iconKeys = i => norm(`${i.name} ${i.npc ? "" : `${i.note} ${i.vi || ""} ${i.d.alias.join(" ")}`}`);
  const idx = {
    qa: W.qa.map(x => ({x, t: norm(x.q), k: norm(x.group + " ") + x.icons.map(i => iconKeys(icon(i))).join(" "), b: norm(text(x.html))})),
    notes: W.notes.map((x, n) => ({x, n, t: norm(x.title), b: norm(text(x.html))})),
    icons: all.map(x => ({x, t: iconKeys(x)})),
  };

  const qaCard = x => `<a class="card" href="#/hoi/${x.id}">${x.icons.length ? pic(icon(x.icons[0])) : ""}<span>${esc(x.q)}</span></a>`;
  const iconCard = i => `<a class="card" href="${i.href}" data-tip="${i.id}">${pic(i)}<span>${nameHtml(i)}${noteText(i) ? `<span class="dim block">${esc(noteText(i))}</span>` : ""}</span></a>`;
  const cards = l => `<div class="cards">${l.map(qaCard).join("")}</div>`;

  const facts = (i, full) => {
    if (i.npc) {
      const sells = all.filter(x => !x.npc && (x.d.sell || "").split(", ").includes(i.name)).map(x => x.name);
      return (sells.length ? `<p>Có bán: ${esc(sells.slice(0, 8).join(", "))}${sells.length > 8 ? ` và ${sells.length - 8} món khác` : ""}</p>` : "") +
        (i.note ? `<p class="dim">${esc(noteText(i))}</p>` : "");
    }
    const {price, size, use, sell, illegal} = i.d;
    const shops = (sell || "").split(", "), where = full || shops.length < 6 ? sell : `${shops.slice(0, 4).join(", ")} và ${shops.length - 4} nơi khác`;
    const row = (k, v) => v ? `<dt>${k}</dt><dd>${esc(v)}</dd>` : "";
    return `${use ? `<p>${esc(use)}</p>` : ""}<dl>${row("Giá gốc", price && Number(price).toLocaleString("vi") + " cr")}${row("Cỡ", size && size.replace("x", "×") + " ô")}${row("Bán ở", where)}</dl>` +
      (illegal === "có" ? '<p class="bad">Hàng cấm</p>' : "");
  };

  // Gắn hình và tooltip vào mọi tên vật phẩm, nhân vật có trong bài viết.
  const byName = new Map();
  all.forEach(i => [i.name, ...(i.d.alias || [])].forEach(n => byName.set(esc(n), i)));  // decorate() dò trên chữ đã esc, tên có dấu " mới khớp
  const PLAIN = ["Model Citizen"];  // cụm từ chứa tên nhân vật nhưng không phải nhân vật
  const nameRe = new RegExp("(?<![\\p{L}\\p{N}.])(" + [...byName.keys(), ...PLAIN].sort((a, b) => b.length - a.length)
    .map(n => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")(?![\\p{L}\\p{N}])", "gu");
  function decorate(root) {
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
    while (walk.nextNode()) if (!walk.currentNode.parentElement.closest("a,code,.tag,h2,h3")) nodes.push(walk.currentNode);
    for (const n of nodes) {
      const h = esc(n.data).replace(nameRe, m => {
        const i = byName.get(m);
        return i ? `<a class="it" href="${i.href}" data-tip="${i.id}"><img src="${i.src}" alt="">${m}</a>` : m;
      });
      if (h.includes('class="it"')) { const t = document.createElement("template"); t.innerHTML = h; n.replaceWith(t.content); }
    }
  }

  // Gom các đoạn trong bài hướng dẫn và ghi chú có nhắc tới từng món, để trang món có nội dung thật.
  let quotes = null;
  function mentions(id) {
    if (!quotes) {
      quotes = new Map();
      const scan = (key, href, title, html) => {
        const t = document.createElement("template"), root = document.createElement("div");
        root.innerHTML = html; t.content.append(root); decorate(root);
        root.querySelectorAll("[data-tip]").forEach(a => {
          const block = a.closest("li,tr,p"), k = a.dataset.tip;
          if (!block) return;
          if (!quotes.has(k)) quotes.set(k, new Map());
          const m = quotes.get(k);
          if (!m.has(key)) m.set(key, {key, href, title, blocks: new Set()});
          m.get(key).blocks.add(block);
        });
      };
      W.qa.forEach(x => scan(x.id, `#/hoi/${x.id}`, x.q, x.html));
      W.notes.forEach((x, n) => scan("n" + n, `#/ghi-chu/${n}`, "Ghi chú: " + x.title, x.html));
    }
    // Bài lấy món này làm hình đầu thì đứng trước, ghi chú đứng cuối.
    const rank = m => { const x = W.qa.find(q => q.id === m.key), n = x ? x.icons.indexOf(id) : 98; return n < 0 ? 97 : n; };
    return [...(quotes.get(id) || new Map()).values()].sort((a, b) => rank(a) - rank(b));
  }
  function quoteHtml(m) {
    let h = "", table = null;
    const close = () => { if (table) h += "</tbody></table></div>"; table = null; };
    for (const b of [...m.blocks].slice(0, 5)) {
      if (b.matches("tr")) {
        const t = b.closest("table"), head = t.querySelector("thead");
        if (head.contains(b)) continue;
        if (t !== table) { close(); h += `<div class="table"><table>${head.outerHTML}<tbody>`; table = t; }
        h += b.outerHTML;
      } else { close(); h += `<p>${b.innerHTML}</p>`; }
    }
    close();
    return `<section class="quote"><h3><a href="${m.href}">${esc(m.title)}</a></h3>${h}</section>`;
  }

  const tip = Object.assign(document.createElement("div"), {id: "tip", hidden: true});
  tip.setAttribute("role", "tooltip");
  document.body.append(tip);
  let tipFor = null, touch = false;
  function hideTip() { if (tipFor) tipFor.removeAttribute("aria-describedby"); tipFor = null; tip.hidden = true; }
  function showTip(a) {
    if (a === tipFor) return;
    hideTip();
    const i = icon(a.dataset.tip), body = facts(i);
    tip.innerHTML = `<div class="tip-head">${pic(i)}<b>${nameHtml(i)}</b></div>${body}${touch ? '<p class="dim">Chạm lần nữa để mở trang</p>' : ""}`;
    tip.hidden = false; tipFor = a; a.setAttribute("aria-describedby", "tip");
    const r = a.getClientRects()[0], w = tip.offsetWidth, h = tip.offsetHeight, vw = document.documentElement.clientWidth;
    tip.style.left = Math.max(8, Math.min(r.left, vw - w - 8)) + "px";
    tip.style.top = (r.bottom + h + 14 < innerHeight || r.top < h + 14 ? r.bottom + 6 : r.top - h - 6) + "px";
  }
  const tipOf = e => e.target.closest && e.target.closest("[data-tip]");
  addEventListener("pointerdown", e => { touch = e.pointerType === "touch"; if (!tipOf(e)) hideTip(); });
  document.addEventListener("pointerover", e => { if (e.pointerType === "touch") return; const a = tipOf(e); a ? showTip(a) : hideTip(); });
  document.addEventListener("focusin", e => { const a = tipOf(e); if (a && !touch) showTip(a); });
  document.addEventListener("focusout", () => { if (!touch) hideTip(); });
  // Màn hình cảm ứng: chạm lần đầu hiện tooltip, chạm lần nữa mới mở trang.
  document.addEventListener("click", e => { const a = tipOf(e); if (a && touch && a.matches(".it,.node") && a !== tipFor) { e.preventDefault(); showTip(a); } });
  addEventListener("keydown", e => { if (e.key === "Escape") hideTip(); });
  addEventListener("scroll", hideTip, {passive: true});

  // Sơ đồ vẽ bằng icon thật, rê chuột vào món nào thì hiện tooltip của món đó.
  const COLOR = {"xanh": "green", "lam": "blue", "vàng": "gold", "đỏ": "red"};
  function flowNode(n) {
    if (n === "->") return '<span class="arrow" aria-hidden="true"></span>';
    if (typeof n === "string") return `<span class="op">${n}</span>`;
    const sub = (n.craft ? '<span class="tag tag-3">tự chế được</span>' : "") + (n.sub ? `<span class="dim">${esc(n.sub)}</span>` : "");
    if (n.id.startsWith("? ")) return `<span class="node"><span class="pic none">chưa có hình</span><b>${esc(n.id.slice(2))}</b>${viHtml(n.vi)}${sub}</span>`;
    const i = icon(n.id);
    return `<a class="node" href="${i.href}" data-tip="${i.id}">${pic(i)}<b>${esc(n.label || i.name)}</b>${viHtml(n.label ? n.vi : i.vi)}${sub}</a>`;
  }
  // Bảng có hình: hàng đầu là tên cột, ô "số; chú thích; hình trong icons/module", * phía trước là ô nổi bật, - là không có.
  function gridHtml([head, ...rows]) {
    const two = s => { const [a, b, p] = s.split(";"); return `${p ? `<span class="shapes">${p.trim().split(" ").map(x => `<img src="icons/module/${x}.webp" alt="">`).join("")}</span>` : ""}<b>${esc(a.trim())}</b>${b ? `<span class="dim">${esc(b.trim())}</span>` : ""}`; };
    const cell = (c, k) => { const best = c.startsWith("*"); return `<div role="cell" class="val${best ? " best" : ""}${c === "-" ? " no" : ""}"><small aria-hidden="true">${esc(head[k + 1].split(";")[0])}</small>${c === "-" ? '<span class="dim">không có</span>' : two(best ? c.slice(1) : c)}</div>`; };
    return `<div class="grid" role="table" style="--n:${head.length - 1}"><div class="head" role="row">${head.map(h => `<div role="columnheader">${two(h)}</div>`).join("")}</div>${rows.map(([id, ...cs]) => {
      const i = icon(id);
      return `<div class="row" role="row"><div role="rowheader"><a class="name" href="${i.href}" data-tip="${i.id}">${pic(i)}<b>${nameHtml(i)}</b></a></div>${cs.map(cell).join("")}</div>`;
    }).join("")}</div>`;
  }
  function flowHtml(f) {
    const lane = l => `<section class="lane${l.step ? " step" : ""}${l.grid.length ? " wide" : ""}" style="--c:var(--${COLOR[l.color]})"><h3>${esc(l.name.replace(/–/g, "\u2060–\u2060"))}</h3>${l.grid.length ? gridHtml(l.grid) : ""}${l.nodes.length ? `<div class="nodes">${l.nodes.map(flowNode).join("")}</div>` : ""}${l.say ? `<div class="say">${l.say}</div>` : ""}</section>`;
    let h = "", open = false;
    for (const l of f.lanes) {
      if (l.step !== open) { h += open ? "</div>" : '<div class="steps">'; open = l.step; }
      h += lane(l);
    }
    return `<div class="flow"><h2>${esc(f.title)}</h2><p class="dim">Rê chuột hoặc chạm vào hình để xem thông tin, bấm để mở trang của món.</p>${h}${open ? "</div>" : ""}</div>`;
  }

  const pages = {
    "": () => `<h1>Hỏi đáp</h1><p class="dim">${W.qa.length} câu đã tra. Gõ vào ô tìm kiếm, không cần dấu.</p>` +
      W.groups.map(g => `<h2>${g}</h2>${cards(W.qa.filter(x => x.group === g))}`).join(""),
    "hoi": id => {
      const x = W.qa.find(q => q.id === id);
      if (!x) return null;
      const flows = x.dia.filter(d => W.flows[d]), pngs = x.dia.filter(d => !W.flows[d]);
      return `<p class="dim"><a href="#/">Hỏi đáp</a> · ${x.group} · tra ngày ${x.date.split("-").reverse().join("/")}</p><h1>${esc(x.q)}</h1>
        ${flows.length ? flows.map(d => flowHtml(W.flows[d])).join("") : `<ul class="strip">${x.icons.map(icon).map(i => `<li><a href="${i.href}" data-tip="${i.id}">${pic(i)}<span>${nameHtml(i)}</span></a></li>`).join("")}</ul>`}
        ${CALC.has(id) ? CALC.html(id) : ""}
        <div class="answer">${x.html}</div>
        ${pngs.length ? "<h2>Sơ đồ</h2>" : ""}${pngs.map(d => `<figure><a href="wiki/diagrams/${d}.png"><img src="wiki/diagrams/${d}.png" alt="Sơ đồ: ${esc(x.q)}"></a></figure>`).join("")}
        ${x.diaNote ? `<p class="dim">${esc(x.diaNote)}</p>` : ""}
        <h2>Nguồn</h2><ul class="src">${x.src.map(s => `<li><a href="${esc(s.url)}" rel="noopener">${esc(s.label)}</a></li>`).join("")}</ul>`;
    },
    "pha-ruou": () => WINE.html(),
    "xep-khoang": () => BAY.html(),
    "so-do": () => `<h1>Sơ đồ</h1><p class="dim">Bấm vào để xem sơ đồ đầy đủ kèm câu trả lời.</p><div class="gallery">` +
      W.groups.flatMap(g => W.qa.filter(x => x.group === g)).flatMap(x => x.dia.map(d => `<a href="#/hoi/${x.id}">${W.flows[d] ? `<span class="thumb">${W.flows[d].lanes.flatMap(l => l.nodes).filter(n => n.id && !n.id.startsWith("? ")).slice(0, 8).map(n => pic(icon(n.id))).join("")}</span>` : `<img src="wiki/diagrams/${d}.png" alt="" loading="lazy">`}${esc(x.q)}</a>`)).join("") + "</div>",
    "ghi-chu": n => `<h1>Ghi chú</h1><p class="dim">Tóm tắt mọi thứ đã tra. Mặc định theo wiki hoặc guide, trừ chỗ có nhãn.</p>` +
      W.notes.map((s, i) => `<section class="note" id="n${i}"><h2>${esc(s.title)}</h2>${s.html}</section>`).join(""),
    "vat-pham": s => iconPage("Vật phẩm, máy, module", all.filter(i => !i.npc), s),
    "nhan-vat": s => iconPage("Nhân vật", all.filter(i => i.npc), s && "npc/" + s),
  };

  const itemCard = i => `<a class="card" href="${i.href}" data-tip="${i.id}">${pic(i)}<span>${nameHtml(i)}${noteText(i) ? `<span class="dim block">${esc(noteText(i))}</span>` : ""}<span class="use">${esc(i.d.use || "")}</span></span></a>`;
  function itemList(title, list) {
    const groups = W.itemGroups.map((g, n) => ({g, n, l: list.filter(i => i.d.group === g)}));
    return `<h1>${title}</h1><p class="dim">${list.length} món. Bấm vào món để xem cách lấy, cách dùng và các bài có nhắc tới.</p>
      <div class="jump">${groups.map(x => `<a href="#/vat-pham/nhom-${x.n}">${esc(x.g)} <span class="dim">${x.l.length}</span></a>`).join("")}</div>` +
      groups.map(x => `<section id="nhom-${x.n}"><h2>${esc(x.g)}</h2><div class="icons">${x.l.map(itemCard).join("")}</div></section>`).join("");
  }

  function iconPage(title, list, id) {
    const items = !list[0].npc;
    if (!id && !items) return `<h1>${title}</h1><p class="dim">${list.length} hình đã có.</p><div class="icons">${list.map(iconCard).join("")}</div>`;
    if (items && (!id || W.itemGroups[id.replace("nhom-", "")])) return itemList(title, list);
    const i = list.find(x => x.id === id);
    if (!i) return null;
    const said = mentions(id), first = said.slice(0, 5), rest = said.slice(5), {group, detail, src} = i.d;
    const qa = W.qa.filter(x => x.icons.includes(id) && !said.some(m => m.key === x.id));
    const near = all.filter(x => !x.npc && x.id !== id && refs(x).has(id));
    return `<p class="dim"><a href="${i.href.split("/").slice(0, 2).join("/")}">${title}</a>${group ? ` · <a href="#/vat-pham/nhom-${W.itemGroups.indexOf(group)}">${esc(group)}</a>` : ""}</p><h1>${nameHtml(i)}</h1>
      <div class="item"><img src="${i.src}" alt="${esc(i.name)}"><div>${!i.npc && noteText(i) ? `<p class="dim">${esc(noteText(i))}</p>` : ""}<div class="facts">${facts(i, true)}</div></div></div>
      ${detail ? `<h2>Cách lấy và cách dùng</h2><div class="answer more">${detail}</div>` : ""}
      ${said.length ? `<h2>Trong bài hướng dẫn</h2>${first.map(quoteHtml).join("")}${rest.length ? `<details><summary>Xem thêm ${rest.length} bài</summary>${rest.map(quoteHtml).join("")}</details>` : ""}` : ""}
      ${near.length ? `<h2>Món liên quan</h2><ul class="strip">${near.map(x => `<li><a href="${x.href}" data-tip="${x.id}">${pic(x)}<span>${nameHtml(x)}</span></a></li>`).join("")}</ul>` : ""}
      ${qa.length ? `<h2>Câu hỏi liên quan</h2>${cards(qa)}` : ""}
      ${src ? `<h2>Nguồn</h2><ul class="src"><li><a href="${esc(src.url)}" rel="noopener">${esc(src.label)}</a></li></ul>` : ""}`;
  }
  // Các món được nhắc trong công dụng và nội dung của một món khác.
  const refs = x => x.refs || (x.refs = new Set([...text(`${esc(x.d.use || "")} ${x.d.detail || ""}`).matchAll(nameRe)].map(m => byName.get(m[1])).filter(Boolean).map(i => i.id)));

  function search(raw) {
    const words = norm(raw).split(/\s+/).filter(Boolean), has = s => words.every(w => s.includes(w));
    const qa = idx.qa.filter(r => has(`${r.t} ${r.k} ${r.b}`)).map(r => ({x: r.x, s: has(r.t) ? 0 : has(`${r.t} ${r.k}`) ? 1 : 2})).sort((a, b) => a.s - b.s).map(r => r.x);
    const notes = idx.notes.filter(r => has(`${r.t} ${r.b}`)), icons = idx.icons.filter(r => has(r.t)).map(r => r.x);
    let h = `<h1>Kết quả cho “${esc(raw)}”</h1>`;
    const wine = has(norm("máy tính pha rượu ủ nho men bloomberry wine yeast"));
    const bay = has(norm("xếp thử khoang đặt máy mở rộng sắp xếp sạc pin powerbloc recharger machine bay"));
    if (wine || bay) h += `<h2>Công cụ</h2><div class="cards">${wine ? `<a class="card" href="#/pha-ruou">${pic(icon("wine-bottle"))}<span>Máy tính pha rượu</span></a>` : ""}${bay ? `<a class="card" href="#/xep-khoang">${pic(icon("powerbloc"))}<span>Xếp thử khoang đặt máy</span></a>` : ""}</div>`;
    if (qa.length) h += `<h2>Hỏi đáp (${qa.length})</h2>${cards(qa)}`;
    if (icons.length) h += `<h2>Vật phẩm và nhân vật (${icons.length})</h2><div class="icons">${icons.map(iconCard).join("")}</div>`;
    if (notes.length) h += `<h2>Ghi chú (${notes.length})</h2><div class="cards">${notes.map(r => `<a class="card" href="#/ghi-chu/${r.n}">${esc(r.x.title)}</a>`).join("")}</div>`;
    return wine || bay || qa.length || icons.length || notes.length ? h : h + "<p>Không tìm thấy. Thử ít chữ hơn, hoặc dùng tên tiếng Anh.</p>";
  }

  function render() {
    hideTip();
    const [page = "", arg] = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
    if (page === "tim") { if (document.activeElement !== box) box.value = arg || ""; main.innerHTML = search(arg || ""); }
    else { box.value = ""; main.innerHTML = (pages[page] && pages[page](arg)) || '<h1>Không có trang này</h1><p><a href="#/">Về trang hỏi đáp</a></p>'; }
    if (page === "pha-ruou") WINE.mount(main);
    if (page === "xep-khoang") BAY.mount(main);
    main.querySelectorAll(".answer,.note,.facts,.say").forEach(decorate);
    if (page === "hoi" && CALC.has(arg)) CALC.mount(main, arg, decorate);
    const tab = page === "hoi" ? "" : page;
    document.querySelectorAll("nav a").forEach(a => a.getAttribute("href") === "#/" + tab ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    const h = main.querySelector("h1");
    document.title = (page && h ? h.firstChild.textContent + " · " : "") + "Tra cứu Probably Stolen";
    const sec = arg && (page === "ghi-chu" ? document.getElementById("n" + arg) : page === "vat-pham" && document.getElementById(arg));
    window.scrollTo(0, sec ? sec.offsetTop - document.querySelector("header").offsetHeight : 0);
  }

  box.addEventListener("input", () => {
    const v = box.value.trim(), h = v ? "#/tim/" + encodeURIComponent(v) : "#/";
    // Đang gõ thì thay địa chỉ tại chỗ, để nút Back không phải lùi từng chữ.
    if (location.hash.startsWith("#/tim/")) { history.replaceState(null, "", h); render(); } else location.hash = h;
  });
  addEventListener("hashchange", render);
  render();
})();
