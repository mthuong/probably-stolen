(() => {
  const W = window.WIKI, main = document.getElementById("main"), box = document.getElementById("q");
  const esc = s => s.replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  // Bỏ dấu để gõ "say nuoc" vẫn ra "Sậy Nước".
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  const text = h => { const t = document.createElement("template"); t.innerHTML = h.replace(/<\//g, " </"); return t.content.textContent; };

  const icon = id => {
    const npc = id.startsWith("npc/"), slug = npc ? id.slice(4) : id, d = (npc ? W.npcs : W.items)[slug];
    return {id, npc, name: d.name, note: d.note, src: `icons/${npc ? id : "items/" + id}.webp`, href: `#/${npc ? "nhan-vat" : "vat-pham"}/${slug}`};
  };
  const pic = i => `<span class="pic"><img src="${i.src}" alt="" loading="lazy"></span>`;
  const all = [...Object.keys(W.items), ...Object.keys(W.npcs).map(k => "npc/" + k)].map(icon);
  const noteText = i => i.note && i.npc ? "Chung hình với " + i.note : i.note;

  const iconKeys = i => norm(`${i.name} ${i.npc ? "" : i.note}`);
  const idx = {
    qa: W.qa.map(x => ({x, t: norm(x.q), k: norm(x.group + " ") + x.icons.map(i => iconKeys(icon(i))).join(" "), b: norm(text(x.html))})),
    notes: W.notes.map((x, n) => ({x, n, t: norm(x.title), b: norm(text(x.html))})),
    icons: all.map(x => ({x, t: iconKeys(x)})),
  };

  const qaCard = x => `<a class="card" href="#/hoi/${x.id}">${x.icons.length ? pic(icon(x.icons[0])) : ""}<span>${esc(x.q)}</span></a>`;
  const iconCard = i => `<a class="card" href="${i.href}">${pic(i)}<span>${esc(i.name)}${i.note ? `<br><span class="dim">${esc(noteText(i))}</span>` : ""}</span></a>`;
  const cards = l => `<div class="cards">${l.map(qaCard).join("")}</div>`;

  const pages = {
    "": () => `<h1>Hỏi đáp</h1><p class="dim">${W.qa.length} câu đã tra. Gõ vào ô tìm kiếm, không cần dấu.</p>` +
      W.groups.map(g => `<h2>${g}</h2>${cards(W.qa.filter(x => x.group === g))}`).join(""),
    "hoi": id => {
      const x = W.qa.find(q => q.id === id);
      if (!x) return null;
      return `<p class="dim"><a href="#/">Hỏi đáp</a> · ${x.group} · tra ngày ${x.date.split("-").reverse().join("/")}</p><h1>${esc(x.q)}</h1>
        <ul class="strip">${x.icons.map(icon).map(i => `<li><a href="${i.href}">${pic(i)}${esc(i.name)}</a></li>`).join("")}</ul>
        <div class="answer">${x.html}</div>
        ${x.dia.length ? "<h2>Sơ đồ</h2>" : ""}${x.dia.map(d => `<figure><a href="wiki/diagrams/${d}.png"><img src="wiki/diagrams/${d}.png" alt="Sơ đồ: ${esc(x.q)}"></a></figure>`).join("")}
        ${x.diaNote ? `<p class="dim">${esc(x.diaNote)}</p>` : ""}
        <h2>Nguồn</h2><ul class="src">${x.src.map(s => `<li><a href="${esc(s.url)}" rel="noopener">${esc(s.label)}</a></li>`).join("")}</ul>`;
    },
    "so-do": () => `<h1>Sơ đồ</h1><p class="dim">Bấm vào để xem sơ đồ đầy đủ kèm câu trả lời.</p><div class="gallery">` +
      W.groups.flatMap(g => W.qa.filter(x => x.group === g)).flatMap(x => x.dia.map(d => `<a href="#/hoi/${x.id}"><img src="wiki/diagrams/${d}.png" alt="" loading="lazy">${esc(x.q)}</a>`)).join("") + "</div>",
    "ghi-chu": n => `<h1>Ghi chú</h1><p class="dim">Tóm tắt mọi thứ đã tra. Mặc định theo wiki hoặc guide, trừ chỗ có nhãn.</p>` +
      W.notes.map((s, i) => `<section class="note" id="n${i}"><h2>${esc(s.title)}</h2>${s.html}</section>`).join(""),
    "vat-pham": s => iconPage("Vật phẩm, máy, module", all.filter(i => !i.npc), s),
    "nhan-vat": s => iconPage("Nhân vật", all.filter(i => i.npc), s && "npc/" + s),
  };

  function iconPage(title, list, id) {
    if (!id) return `<h1>${title}</h1><p class="dim">${list.length} hình đã có.</p><div class="icons">${list.map(iconCard).join("")}</div>`;
    const i = list.find(x => x.id === id);
    if (!i) return null;
    const qa = W.qa.filter(x => x.icons.includes(id));
    return `<p class="dim"><a href="${i.href.split("/").slice(0, 2).join("/")}">${title}</a></p><h1>${esc(i.name)}</h1>
      <figure><img src="${i.src}" alt="${esc(i.name)}" style="height:160px;image-rendering:pixelated;border:0"></figure>
      ${i.note ? `<p>${esc(noteText(i))}</p>` : ""}<h2>Câu hỏi liên quan</h2>${qa.length ? cards(qa) : '<p class="dim">Chưa có câu nào nhắc tới.</p>'}`;
  }

  function search(raw) {
    const words = norm(raw).split(/\s+/).filter(Boolean), has = s => words.every(w => s.includes(w));
    const qa = idx.qa.filter(r => has(`${r.t} ${r.k} ${r.b}`)).map(r => ({x: r.x, s: has(r.t) ? 0 : has(`${r.t} ${r.k}`) ? 1 : 2})).sort((a, b) => a.s - b.s).map(r => r.x);
    const notes = idx.notes.filter(r => has(`${r.t} ${r.b}`)), icons = idx.icons.filter(r => has(r.t)).map(r => r.x);
    let h = `<h1>Kết quả cho “${esc(raw)}”</h1>`;
    if (qa.length) h += `<h2>Hỏi đáp (${qa.length})</h2>${cards(qa)}`;
    if (icons.length) h += `<h2>Vật phẩm và nhân vật (${icons.length})</h2><div class="icons">${icons.map(iconCard).join("")}</div>`;
    if (notes.length) h += `<h2>Ghi chú (${notes.length})</h2><div class="cards">${notes.map(r => `<a class="card" href="#/ghi-chu/${r.n}">${esc(r.x.title)}</a>`).join("")}</div>`;
    return qa.length || icons.length || notes.length ? h : h + "<p>Không tìm thấy. Thử ít chữ hơn, hoặc dùng tên tiếng Anh.</p>";
  }

  function render() {
    const [page = "", arg] = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
    if (page === "tim") { if (document.activeElement !== box) box.value = arg || ""; main.innerHTML = search(arg || ""); }
    else { box.value = ""; main.innerHTML = (pages[page] && pages[page](arg)) || '<h1>Không có trang này</h1><p><a href="#/">Về trang hỏi đáp</a></p>'; }
    const tab = page === "hoi" ? "" : page;
    document.querySelectorAll("nav a").forEach(a => a.getAttribute("href") === "#/" + tab ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    const h = main.querySelector("h1");
    document.title = (page && h ? h.textContent + " · " : "") + "Tra cứu Probably Stolen";
    const sec = page === "ghi-chu" && arg && document.getElementById("n" + arg);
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
