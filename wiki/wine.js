// Máy tính pha rượu. Phần tính không đụng tới trang, chạy được bằng node để kiểm tra.
(() => {
  const BERRIES = [
    // plan() dựa vào thứ tự này: ô đầu +2, ô thứ hai +1.
    {id: "normal", name: "Normal", vi: "chín, to", p: 2, say: "Quả to, tím đậm, lá xanh. Tốt nhất để làm rượu."},
    {id: "small", name: "Small", vi: "chín, nhỏ", p: 1, say: "Nhiều quả nhỏ, xếp khít."},
    {id: "under-red", name: "Underripe", vi: "chưa chín, đỏ", p: 0, say: "Giống Normal nhưng ngả hồng."},
    {id: "under-orange", name: "Underripe", vi: "chưa chín, cam", p: 0, say: "Giống Normal nhưng màu cam."},
    {id: "over", name: "Overripe", vi: "quá chín", p: 0, say: "Quả nhăn, không bóng, lá xám."},
    {id: "mold", name: "Moldy", vi: "mốc", p: -1, say: "Có mảng mốc xám ở góc dưới bên phải."},
  ];
  const WATER = [
    {name: "Pure", say: "từ 99,9%", p: 1}, {name: "High-Quality", say: "từ 99%", p: 1}, {name: "Basewater", say: "98–99%", p: 0},
    {name: "Ghostwater", say: "96–98%", p: -1}, {name: "Rustwater", say: "90–96%", p: -2}, {name: "Gutterflow", say: "dưới 90%", p: -3},
  ];
  const TIERS = [
    {name: "Undrinkable", id: "wine-undrinkable", vi: "Không uống nổi", min: -99, pct: -100}, {name: "Bucket Brew", id: "wine-bucket-brew", vi: "Rượu ủ xô", min: 1, pct: -15}, {name: "Homebrew", id: "wine-homebrew", vi: "Rượu vang Tự nấu ở nhà", min: 2, pct: 0},
    {name: "Production Wine", id: "wine-production", vi: "Rượu vang Đóng chai Tiêu chuẩn", min: 3, pct: 25}, {name: "Reserve", id: "wine-reserve", vi: "Rượu vang Thượng hạng", min: 5, pct: 50}, {name: "Master Vintage", id: "wine-master-vintage", vi: "Rượu vang Kiệt tác Đỉnh cao", min: 6, pct: 75},
  ];
  const YEAST = {
    "yeast": {name: "Yeast", w: 1, nights: 2}, "super-yeast": {name: "Super Yeast", w: 1, nights: 1},
    "yeast-bioreactor": {name: "Yeast Bioreactor", w: 2, nights: 2}, "synthetic-yeast": {name: "Men Nhân tạo", w: 1, nights: 2},
  };
  const MARKUP = [["Cozy", 20], ["Normal", 15], ["Hard", 0], ["Challenge", 0]];
  const MAX_BOTTLES = 10;

  const tierOf = score => TIERS.findLastIndex(t => score >= t.min);
  const agePerNight = s => s.agewell ? 2 + Math.floor(Math.max(0, s.quality) / 125) : 1;
  // Tính bằng số nguyên rồi mới chia, vì game làm tròn .5 về số chẵn (172,5 thành 172).
  function price(tier, days, markup) {
    const n = (100 + 3 * days) * (100 + TIERS[tier].pct) * (100 + markup), q = Math.floor(n / 10000), r = n - q * 10000;
    return r > 5000 || (r === 5000 && q % 2) ? q + 1 : q;
  }
  const scoreOf = (points, yeast, water) => points.reduce((a, b) => a + b, 0) + (points.length > 1 ? 1 : 0) + (yeast ? 1 : 0) + water;

  // Mỗi chai có 6 cột: quả chiếm 2, gói men chiếm 1, Yeast Bioreactor chiếm 2. Có men thì tối đa 2 quả.
  // Quả Moldy chỉ có ích khi ủ một mình; quả 0 điểm chỉ có ích trong chai 1 hoặc 2 quả.
  const MIXES = [[1,0,0],[0,1,0],[0,0,1],[2,0,0],[1,1,0],[1,0,1],[0,2,0],[0,1,1],[0,0,2],[3,0,0],[2,1,0],[1,2,0],[0,3,0]];
  function plan({berries, water, yeast, superYeast, bio, bottles, days = 0, markup = 15}) {
    const N = Math.min(bottles, MAX_BOTTLES), wp = WATER[water].p;
    const zero = berries[2] + berries[3] + berries[4];
    const A = Math.min(berries[0], 3 * N), B = Math.min(berries[1], 3 * N), C = Math.min(zero, 2 * N);
    const Y = bio ? 0 : Math.min(yeast + superYeast, N);
    const opts = [];
    for (const [a, b, c] of MIXES) for (const y of [0, 1]) {
      if (y && (a + b + c > 2 || !(bio || Y))) continue;
      const score = scoreOf([...Array(a).fill(2), ...Array(b).fill(1), ...Array(c).fill(0)], y, wp), tier = tierOf(score), cr = price(tier, days, markup);
      // Tiền là chính. Bằng tiền thì chọn cách nhanh hơn, rồi cách tốn ít quả tốt hơn.
      if (cr > 0) opts.push({a, b, c, y, score, tier, cr, v: cr * 1000 + (y ? (bio ? -1 : 40) : 0) - 5 * a - 3 * b - c});
    }
    const sb = C + 1, sa = sb * (B + 1), sy = sa * (A + 1), sn = sy * (Y + 1), f = new Float64Array(sn * (N + 1));
    const at = (n, y, a, b, c) => n * sn + y * sy + a * sa + b * sb + c;
    for (let n = 1; n <= N; n++) for (let y = 0; y <= Y; y++) for (let a = 0; a <= A; a++) for (let b = 0; b <= B; b++) for (let c = 0; c <= C; c++) {
      const i = at(n, y, a, b, c);
      let best = f[i - sn];
      for (const o of opts) if (o.a <= a && o.b <= b && o.c <= c && (bio || o.y <= y)) {
        const v = o.v + f[i - sn - (bio ? 0 : o.y * sy) - o.a * sa - o.b * sb - o.c];
        if (v > best) best = v;
      }
      f[i] = best;
    }
    const mt = tierOf(scoreOf([-1], 1, wp)), mcr = price(mt, days, markup), M = mcr > 0 ? Math.min(berries[5], N, bio ? N : Y) : 0;
    let m = 0, top = -1;
    for (let k = 0; k <= M; k++) { const v = f[at(N - k, bio ? 0 : Y - k, A, B, C)] + k * (mcr * 1000 + (bio ? -1 : 40)); if (v > top) { top = v; m = k; } }
    const out = [];
    let n = N - m, y = bio ? 0 : Y - m, a = A, b = B, c = C;
    while (n > 0) {
      const v = f[at(n, y, a, b, c)];
      if (v === f[at(n - 1, y, a, b, c)]) { n--; continue; }
      const o = opts.find(o => o.a <= a && o.b <= b && o.c <= c && (bio || o.y <= y) && o.v + f[at(n - 1, y - (bio ? 0 : o.y), a - o.a, b - o.b, c - o.c)] === v);
      out.push(o); n--; y -= bio ? 0 : o.y; a -= o.a; b -= o.b; c -= o.c;
    }
    for (let k = 0; k < m; k++) out.push({a: 0, b: 0, c: 0, mold: 1, y: 1, score: scoreOf([-1], 1, wp), tier: mt, cr: mcr});
    // Đổi về đúng loại quả và loại men đang có.
    const left = berries.slice(), sup = {n: superYeast};
    const list = out.sort((p, q) => q.tier - p.tier || q.y - p.y).map(o => {
      const use = [o.a, o.b, 0, 0, 0, o.mold || 0];
      for (let k = 0; k < o.c; k++) use[[2, 3, 4].find(t => left[t] - use[t] > 0)]++;
      use.forEach((u, t) => { left[t] -= u; });
      const kind = !o.y ? null : sup.n > 0 ? (sup.n--, "super-yeast") : bio ? "yeast-bioreactor" : "yeast";
      return {use, yeast: kind, score: o.score, tier: o.tier, cr: o.cr, nights: kind ? YEAST[kind].nights : 4};
    });
    const bioRuns = list.filter(x => x.yeast === "yeast-bioreactor").length;
    return {bottles: list, left, total: list.reduce((s, x) => s + x.cr, 0), bioRuns, nights: Math.max(0, bioRuns * 2, ...list.map(x => x.nights))};
  }

  // Một chai tự xếp. items: mã quả hoặc mã men.
  function bottle(items, water, days, markup) {
    const b = items.filter(i => !YEAST[i]).map(i => BERRIES.find(x => x.id === i)), y = items.filter(i => YEAST[i]);
    if (y.includes("synthetic-yeast")) return {gloom: true, nights: 2, yeasts: y.length};
    if (!b.length) return null;
    const score = scoreOf(b.map(x => x.p), y.length, WATER[water].p), tier = tierOf(score);
    return {score, tier, cr: price(tier, days, markup), berries: b, yeasts: y.length, mixed: new Set(y.map(i => YEAST[i].nights)).size > 1, nights: y.length ? YEAST[y.at(-1)].nights : 4};
  }

  // Mọi công thức ra đúng một hạng. mix: số quả +2, +1, 0, −1 điểm; quả 0 điểm gộp chung vì tác dụng như nhau.
  // Các loại nước cùng ra hạng đó thì gộp thành một công thức (từ waters[0], tốt nhất, tới waters.at(-1)).
  function recipes(tier) {
    const out = [], pts = m => m.flatMap((n, i) => Array(n).fill(2 - i));
    const run = (m, y) => WATER.map((w, i) => i).filter(i => tierOf(scoreOf(pts(m), y, WATER[i].p)) === tier);
    for (const y of [1, 0]) for (let a = 0; a <= 3; a++) for (let b = 0; a + b <= 3; b++) for (let c = 0; a + b + c <= 3; c++) for (let d = 0; a + b + c + d <= 3; d++) {
      const mix = [a, b, c, d], n = a + b + c + d;
      if (!n || (y && n > 2)) continue;
      const waters = run(mix, y);
      if (!waters.length) continue;
      const scores = waters.map(i => scoreOf(pts(mix), y, WATER[i].p));
      // Thừa quả: bỏ bớt 1 quả mà với các loại nước đó vẫn không tụt hạng.
      const spare = n > 1 && mix.some((k, i) => k && waters.every(w => tierOf(scoreOf(pts(mix.map((x, j) => x - (i === j))), y, WATER[w].p)) >= tier));
      out.push({mix, yeast: y, waters, min: Math.min(...scores), max: Math.max(...scores), spare});
    }
    const cost = x => x.mix[0] * 100 + x.mix[1] * 10 + x.mix[2] + x.mix[3];
    return out.sort((p, q) => q.yeast - p.yeast || p.spare - q.spare || cost(p) - cost(q));
  }

  if (typeof module !== "undefined") { module.exports = {plan, bottle, price, agePerNight, scoreOf, tierOf, recipes}; return; }

  /* ---------- Trang ---------- */
  const KEY = "ps-pha-ruou-2", FRESH = {tab: 0, mode: 1, markup: 15, custom: false, berries: [0, 0, 0, 0, 0, 0], water: 1, yeast: 0, superYeast: 0, bio: false, bottles: 0, age: 0, agewell: false, quality: 0, items: [], want: 5, shut: [false, false]};
  let s = {...FRESH};
  try { s = {...s, ...JSON.parse(localStorage.getItem(KEY))}; } catch { /* không lưu được thì dùng mặc định */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* bỏ qua */ } };
  const cr = n => n.toLocaleString("vi") + " cr", sign = n => n > 0 ? "+" + n : n < 0 ? "−" + -n : "0";
  const item = id => `icons/items/${id}.webp`, nho = id => `icons/nho/${id}.webp`;
  const days = () => s.age * agePerNight(s);
  const full = b => `${b.name} (${b.vi})`;

  const step = (k, v, max, label) => `<span class="step-in"><button type="button" data-do="add" data-k="${k}" data-d="-1" data-max="${max}" aria-label="Bớt ${label}"${v ? "" : " disabled"}>−</button><input type="number" inputmode="numeric" min="0" max="${max}" value="${v}" data-k="${k}" aria-label="Số ${label}"><button type="button" data-do="add" data-k="${k}" data-d="1" data-max="${max}" aria-label="Thêm ${label}"${v < max ? "" : " disabled"}>+</button></span>`;
  const chip = (act, v, on, html) => `<button type="button" class="chip" data-do="${act}" data-v="${v}" aria-pressed="${on}">${html}</button>`;
  const water = () => `<fieldset><legend>Nước trong chai</legend><div class="chips">${WATER.map((w, i) => chip("water", i, s.water === i, `${w.name} <b>${sign(w.p)}</b><small>${w.say}</small>`)).join("")}</div></fieldset>`;
  const sell = nights => `<fieldset><legend>Khi bán</legend>
    ${nights ? `<div class="line"><span>Để thêm<small>đêm, tính từ lúc ủ xong</small></span>${step("age", s.age, 90, "đêm để lâu")}</div>` : ""}
    <label class="line"><span><img src="${item("agewell")}" alt="" data-tip="agewell">Để trong AgeWell<small>${agePerNight({...s, agewell: true})} ngày tuổi mỗi đêm, mỗi máy chứa 6 chai</small></span><input type="checkbox" data-c="agewell"${s.agewell ? " checked" : ""}></label>
    ${s.agewell ? `<div class="line"><span>Quality của AgeWell<small>cứ 125 thì thêm 1 ngày tuổi mỗi đêm</small></span>${step("quality", s.quality, 2000, "Quality")}</div>` : ""}</fieldset>`;
  const node = (src, name, sub, tip) => `<span class="node"${tip ? ` data-tip="${tip}"` : ""}><span class="pic"><img src="${src}" alt=""></span><b>${name}</b><span class="dim">${sub}</span></span>`;
  const plus = '<span class="op">+</span>', arrow = '<span class="arrow" aria-hidden="true"></span>';

  function batchOut() {
    const got = s.berries.some(Boolean);
    if (!got || !s.bottles) return `<div class="empty"><h2>${got ? "Chưa có chai" : "Chưa có quả nào"}</h2><p>${got ? "Nhập số chai rỗng (Wine Bottle) ở bên cạnh." : "Soi từng quả BloomBerry bằng Kính lúp, so với hình rồi nhập số lượng và số chai rỗng."}</p></div>`;
    const arg = {...s, days: days()}, r = plan(arg);
    if (!r.bottles.length) return `<div class="empty"><h2>Không ra được chai nào bán được</h2><p>Điểm quá thấp. Đổi sang nước sạch hơn hoặc thêm men.</p></div>`;
    const groups = new Map();
    r.bottles.forEach(b => { const k = JSON.stringify([b.use, b.yeast]); groups.has(k) ? groups.get(k).n++ : groups.set(k, {b, n: 1}); });
    const count = TIERS.map((t, i) => [t.name, r.bottles.filter(b => b.tier === i).length]).filter(x => x[1]).reverse();
    const left = BERRIES.map((b, i) => r.left[i] ? `${r.left[i]} ${full(b)}` : "").filter(Boolean);
    const better = WATER[s.water].p < 1 ? plan({...arg, water: 1}).total - r.total : 0;
    return `<div class="sum"><strong>${cr(r.total)}</strong><span>${r.bottles.length} chai: ${count.map(([n, c]) => `${c} ${n}`).join(", ")}</span><span class="dim">Xong sau ${r.nights} đêm${s.age ? `, để thêm ${s.age} đêm` : ""}${r.bioRuns > 1 ? `. Yeast Bioreactor ủ lần lượt ${r.bioRuns} chai` : ""}</span></div>
      ${[...groups.values()].map(({b, n}) => `<section class="brew t${b.tier}"><h3><span>${n > 1 ? n + " chai " : ""}${TIERS[b.tier].name} <small class="dim">${TIERS[b.tier].vi}</small></span><span class="dim">${b.nights} đêm${b.yeast === "yeast-bioreactor" && n > 1 ? " mỗi chai" : ""}</span></h3><div class="nodes">
        ${[...b.use.flatMap((u, i) => Array(u).fill(node(nho(BERRIES[i].id), BERRIES[i].name, `${BERRIES[i].vi}, ${sign(BERRIES[i].p)}`))),
          node(item("bottle-of-water-large"), WATER[s.water].name, `750 ml, ${sign(WATER[s.water].p)}`), ...(b.yeast ? [node(item(b.yeast), YEAST[b.yeast].name, "+1", b.yeast)] : [])].join(plus)}
        ${arrow}${node(item(TIERS[b.tier].id), cr(b.cr), `${b.score} điểm`, TIERS[b.tier].id)}</div></section>`).join("")}
      <p class="dim">Mỗi chai từ 2 quả trở lên được thêm +1 điểm.</p>
      ${better > 0 ? `<p class="hint">Dùng nước từ 99% thì cùng số quả này được thêm ${cr(better)}.</p>` : ""}
      ${left.length ? `<p class="hint">Còn dư: ${left.join(", ")}. Quả dư bán 14 cr hoặc để dành cho mẻ sau.</p>` : ""}
      ${r.bottles.length < s.bottles ? `<p class="hint">Còn dư ${s.bottles - r.bottles.length} chai rỗng.</p>` : ""}`;
  }
  const batch = () => `<div class="calc"><div class="inputs">
      <fieldset><legend>Quả BloomBerry, soi bằng Kính lúp</legend><button type="button" class="link" data-do="compare">So sánh hình lớn</button>
        ${BERRIES.map((b, i) => `<div class="line"><span><button type="button" class="zoom" data-do="compare" aria-label="Xem hình lớn ${full(b)}"><img src="${nho(b.id)}" alt=""></button><span>${b.name} <b>${sign(b.p)}</b><small>${b.vi}</small></span></span>${step("berries." + i, s.berries[i], 99, full(b))}</div>`).join("")}</fieldset>
      ${water()}
      <fieldset><legend>Men đang có</legend>
        ${[["yeast", "yeast"], ["superYeast", "super-yeast"]].map(([k, id]) => `<div class="line"><span><img src="${item(id)}" alt="" data-tip="${id}">${YEAST[id].name}<small>${YEAST[id].nights} đêm, mỗi chai 1 gói</small></span>${step(k, s[k], 99, YEAST[id].name)}</div>`).join("")}
        <label class="line"><span><img src="${item("yeast-bioreactor")}" alt="" data-tip="yeast-bioreactor">Yeast Bioreactor<small>2 đêm, dùng mãi, mỗi lần 1 chai</small></span><input type="checkbox" data-c="bio"${s.bio ? " checked" : ""}></label>
        <p class="dim">Không có men thì ủ 4 đêm.</p></fieldset>
      <fieldset><legend>Chai</legend><div class="line"><span><img src="${item("wine-bottle")}" alt="" data-tip="wine-bottle">Wine Bottle rỗng<small>tối đa ${MAX_BOTTLES} chai mỗi lần tính</small></span>${step("bottles", s.bottles, MAX_BOTTLES, "chai rỗng")}</div></fieldset>
      ${sell(true)}<button type="button" class="chip" data-do="reset">Xóa hết để nhập lại</button></div>
    <div class="out" id="wine-out" aria-live="polite">${batchOut()}</div></div>`;

  const width = i => YEAST[i] ? YEAST[i].w : 2, room = () => 6 - s.items.reduce((n, i) => n + width(i), 0);
  function oneOut() {
    const r = bottle(s.items, s.water, days(), s.markup);
    if (!r) return `<div class="empty"><h2>Chưa có quả nào</h2><p>Cần ít nhất 1 quả BloomBerry mới ủ được.</p></div>`;
    const warn = r.yeasts > 1 ? `<p class="hint">Có ${r.yeasts} men trong chai. Chai dùng hết cả, nhưng chỉ được +1 điểm một lần.</p>` : "";
    if (r.gloom) return `<div class="sum bad-sum pick"><img src="${item("wine-gloomberry")}" alt=""><strong>44 cr</strong><span>GloomBerry Wine, hàng cấm</span><span class="dim">Xong sau 2 đêm. Để lâu không tăng giá.</span></div><p class="hint">Men Nhân tạo làm mất hết quả trong chai. Bỏ nó ra thì có rượu BloomBerry.</p>${warn}`;
    const w = WATER[s.water], up = r.tier < 5 ? TIERS[r.tier + 1] : null;
    return `<div class="sum pick t${r.tier}"><img src="${item(TIERS[r.tier].id)}" alt=""><strong>${cr(r.cr)}</strong><span>${TIERS[r.tier].name} (${TIERS[r.tier].vi}), ${r.score} điểm</span><span class="dim">Xong sau ${r.nights} đêm${s.age ? `, để thêm ${s.age} đêm` : ""}</span></div>
      <div class="table"><table><tbody>${r.berries.map(b => `<tr><td>${full(b)}</td><td>${sign(b.p)}</td></tr>`).join("")}
        <tr><td>Từ 2 quả trở lên</td><td>${sign(r.berries.length > 1 ? 1 : 0)}</td></tr><tr><td>Có men</td><td>${sign(r.yeasts ? 1 : 0)}</td></tr><tr><td>Nước ${w.name}</td><td>${sign(w.p)}</td></tr><tr><th>Tổng</th><th>${sign(r.score).replace("+", "")}</th></tr></tbody></table></div>
      ${up ? `<p class="hint">Thiếu ${up.min - r.score} điểm nữa là lên ${up.name}.</p>` : ""}${warn}${r.mixed ? '<p class="hint">Trộn nhiều loại men thì tốc độ theo gói mà game đọc sau cùng, nên số đêm có thể khác.</p>' : ""}`;
  }
  const one = () => `<div class="calc"><div class="inputs">
      <fieldset><legend>Trong chai, 6 × 2 ô</legend><div class="grid6">${s.items.map((i, n) => `<button type="button" data-do="drop" data-v="${n}" style="grid-column:span ${width(i)}" aria-label="Bỏ ${YEAST[i] ? YEAST[i].name : full(BERRIES.find(b => b.id === i))}"><img src="${YEAST[i] ? item(i) : nho(i)}" alt=""></button>`).join("")}${"<span></span>".repeat(room())}</div>
        <p class="dim">Bấm vào món trong chai để bỏ ra. Quả chiếm 2 cột, gói men 1 cột, Yeast Bioreactor 2 cột.</p></fieldset>
      <fieldset><legend>Thêm quả</legend><div class="chips">${BERRIES.map(b => `<button type="button" class="chip" data-do="put" data-v="${b.id}"${room() < 2 ? " disabled" : ""}><img src="${nho(b.id)}" alt="">${b.name} <b>${sign(b.p)}</b><small>${b.vi}</small></button>`).join("")}</div></fieldset>
      <fieldset><legend>Thêm men</legend><div class="chips">${Object.entries(YEAST).map(([id, y]) => `<button type="button" class="chip" data-do="put" data-v="${id}" data-tip="${id}"${room() < y.w ? " disabled" : ""}><img src="${item(id)}" alt="">${y.name}<small>${y.nights} đêm</small></button>`).join("")}</div></fieldset>
      ${water()}${sell(true)}<button type="button" class="chip" data-do="clear">Bỏ hết ra khỏi chai</button></div>
    <div class="out" id="wine-out" aria-live="polite">${oneOut()}</div></div>`;

  const priceOut = () => `<div class="table"><table><thead><tr><th>Hạng</th><th>Điểm</th>${[0, 7, 14, 21, 28].map(n => `<th>${n ? n + " đêm" : "Mới xong"}</th>`).join("")}</tr></thead><tbody>
    ${TIERS.map((t, i) => `<tr><td><span class="hang"><img src="${item(t.id)}" alt="" data-tip="${t.id}"><span>${t.name}<br><span class="dim">${t.vi}</span></span></span></td><td>${RANGE[i]}</td>${[0, 7, 14, 21, 28].map(n => `<td>${price(i, n * agePerNight(s), s.markup).toLocaleString("vi")}</td>`).join("")}</tr>`).reverse().join("")}</tbody></table></div>
    <p class="dim">Giá theo cr, đã cộng ${s.markup}% của độ khó. Mỗi đêm được ${agePerNight(s)} ngày tuổi, mỗi ngày tuổi thêm 3 cr vào giá gốc 100 cr. Hạng chốt lúc bắt đầu ủ, để lâu không lên hạng.</p>`;
  const prices = () => `<div class="inputs wide">${sell(false)}</div><div id="wine-out">${priceOut()}</div>`;

  const RANGE = ["0 trở xuống", "1", "2", "3–4", "5", "từ 6"];
  const PURE = [99.9, 99, 98, 96, 90, 0];
  function waterNode(ws) {
    const top = ws[0], low = ws.at(-1), names = ws.map(i => WATER[i].name), p = [...new Set([WATER[low].p, WATER[top].p])];
    const name = !top ? (PURE[low] ? `Nước từ ${PURE[low]}%` : "Nước nào cũng được") : PURE[low] ? `Nước ${PURE[low]}–${PURE[top - 1]}%` : `Nước dưới ${PURE[top - 1]}%`;
    return node(item("bottle-of-water-large"), name, `${names.length > 2 ? `${names.at(-1)} tới ${names[0]}` : names.reverse().join(", ")}, ${p.map(sign).join(" tới ")}`);
  }
  const zeroNode = `<span class="node"><span class="pic many">${["under-red", "under-orange", "over"].map(i => `<img src="${nho(i)}" alt="">`).join("")}</span><b>Underripe</b><span class="dim">hoặc Overripe, 0</span></span>`;
  const MIX_NODE = [0, 1, null, 5].map(i => i === null ? zeroNode : node(nho(BERRIES[i].id), BERRIES[i].name, `${BERRIES[i].vi}, ${sign(BERRIES[i].p)}`));
  function wantOut() {
    const t = s.want, all = recipes(t), cost = cr(price(t, 0, s.markup));
    const pic = id => `<img src="${item(id)}" alt="" data-tip="${id}">`;
    const card = x => `<section class="brew t${t}">${x.spare ? '<h3><span class="dim">Thừa 1 quả, bỏ bớt không tụt hạng</span></h3>' : ""}<div class="nodes">${[...x.mix.flatMap((n, i) => Array(n).fill(MIX_NODE[i])), waterNode(x.waters), ...(x.yeast ? [node(item("yeast"), "Men", "+1", "yeast")] : [])].join(plus)}${arrow}${node(item(TIERS[t].id), cost, `${x.min === x.max ? x.min : `${x.min < 0 ? sign(x.min) : x.min} tới ${x.max < 0 ? sign(x.max) : x.max}`} điểm`)}</div></section>`;
    const part = (y, title, note) => { const l = all.filter(x => x.yeast === y); return `<details class="fold" data-fold="${y}"${s.shut[y] ? "" : " open"}><summary><h2>${title} <span class="dim">${l.length} công thức</span></h2></summary><p class="men dim">${note}</p>${l.length ? `<div class="ways">${l.map(card).join("")}</div>` : "<p>Không có cách nào ra đúng hạng này.</p>"}</details>`; };
    return `<div class="t${t}">${part(0, "Không men", "Ủ 4 đêm, bỏ được tối đa 3 quả.")}${part(1, "Có men", `${pic("yeast")}Yeast 2 đêm ${pic("super-yeast")}Super Yeast 1 đêm ${pic("yeast-bioreactor")}Yeast Bioreactor 2 đêm. Loại nào cũng +1, bỏ được tối đa 2 quả.`)}</div>
      <p class="dim">Công thức tốn ít quả Normal xếp trước. Từ 2 quả trở lên được thêm +1 điểm. Giá là lúc mới ủ xong, đã cộng ${s.markup}% của độ khó.</p>
      <p class="men hint">${pic("synthetic-yeast")}Men Nhân tạo luôn ra ${pic("wine-gloomberry")}GloomBerry Wine nên không có trong danh sách.</p>
      <p class="dim">Tên tiếng Việt của các hạng do trang này tự dịch, có thể khác chữ trong game.</p>`;
  }
  const wants = () => `<div class="tiers" role="group" aria-label="Chọn hạng rượu">${TIERS.map((t, i) => `<button type="button" class="tier t${i}" data-do="want" data-v="${i}" aria-pressed="${s.want === i}"><img src="${item(t.id)}" alt=""><b>${t.name}</b><span class="vi">${t.vi}</span><span>${i ? RANGE[i] + " điểm" : "0 điểm trở xuống"}</span><span>${sign(t.pct)}%, ${cr(price(i, 0, s.markup))}</span></button>`).reverse().join("")}</div><div id="wine-out" aria-live="polite">${wantOut()}</div>`;

  const TABS = [["Chia mẻ lời nhất", batch, batchOut, "bloomberry"], ["Thử 1 chai", one, oneOut, "wine-bottle"], ["Giá theo tuổi", prices, priceOut, "agewell"], ["Công thức theo hạng", wants, wantOut, "yeast"]];
  const html = () => `<div id="wine"><h1>Máy tính pha rượu</h1>
    <fieldset class="bare"><legend>Độ khó, quyết định phần cộng vào giá bán</legend><div class="chips">${MARKUP.map(([n, m], i) => chip("mode", i, !s.custom && s.mode === i, `${n} <b>${m}%</b>`)).join("")}${chip("mode", "x", s.custom, "Tự đặt")}${s.custom ? step("markup", s.markup, 30, "phần trăm cộng thêm") : ""}</div></fieldset>
    <div class="tabs" role="tablist">${TABS.map(([n, , , pic], i) => `<button type="button" role="tab" id="wt${i}" data-do="tab" data-v="${i}" aria-selected="${s.tab === i}" aria-controls="wine-pane" tabindex="${s.tab === i ? 0 : -1}"><img src="${item(pic)}" alt="">${n}</button>`).join("")}</div>
    <div role="tabpanel" id="wine-pane" aria-labelledby="wt${s.tab}">${TABS[s.tab][1]()}</div>
    <dialog id="nho"><form method="dialog"><h2>So sánh hình quả</h2><button class="chip">Đóng</button></form><div class="berries">${BERRIES.map(b => `<figure><img src="${nho(b.id)}" alt="" loading="lazy"><figcaption><b>${full(b)} ${sign(b.p)}</b><br>${b.say}</figcaption></figure>`).join("")}</div></dialog>
    <h2>Nguồn</h2><ul class="src"><li><a href="https://recreationalsuffering.com/probably-stolen/tools/wine-calculator/" rel="noopener">Recreational Suffering: Wine Calculator</a>, bản game 102-Rev2, có hình quả Small và hình chai của từng hạng. Trang này ghi Small +2, Normal +1; ở đây tính ngược lại theo người chơi</li><li><a href="https://wikily.gg/probably-stolen/wine" rel="noopener">wikily: Wine</a></li><li><a href="https://wikily.gg/probably-stolen/manuals-and-guides/bloomberry-wine-fermenting-guide" rel="noopener">wikily: sách hướng dẫn ủ rượu trong game</a></li><li><a href="#/hoi/ruou-ngon-nhat">Bài: pha rượu thế nào để ra hạng cao nhất</a></li></ul></div>`;

  function mount(main) {
    const root = main.querySelector("#wine");
    const draw = () => {
      save();
      // Vẽ lại rồi trả con trỏ về đúng nút vừa bấm.
      const f = document.activeElement, sel = f && root.contains(f) ? ["do", "k", "d", "v", "c"].filter(k => f.dataset[k] !== undefined).map(k => `[data-${k}="${f.dataset[k]}"]`).join("") : "";
      const t = document.createElement("template"); t.innerHTML = html(); root.replaceChildren(...t.content.firstElementChild.childNodes);
      const back = sel && root.querySelector(sel); if (back) back.focus({preventScroll: true});
    };
    const set = (k, v) => { const [a, i] = k.split("."); if (i) { s.berries = s.berries.slice(); s.berries[i] = v; } else s[a] = v; };
    const get = k => { const [a, i] = k.split("."); return i ? s.berries[i] : s[a]; };
    const act = {
      add: d => set(d.k, Math.max(0, Math.min(+d.max, get(d.k) + +d.d * (d.k === "quality" ? 25 : 1)))),
      water: d => { s.water = +d.v; }, tab: d => { s.tab = +d.v; }, want: d => { s.want = +d.v; },
      mode: d => { s.custom = d.v === "x"; if (!s.custom) { s.mode = +d.v; s.markup = MARKUP[s.mode][1]; } },
      put: d => { if (room() >= width(d.v)) s.items = [...s.items, d.v]; }, drop: d => { s.items = s.items.filter((_, n) => n !== +d.v); }, clear: () => { s.items = []; },
      reset: () => { s = {...FRESH, tab: s.tab, mode: s.mode, markup: s.markup, custom: s.custom, items: s.items, want: s.want, shut: s.shut}; },
    };
    root.addEventListener("click", e => {
      const b = e.target.closest("[data-do]"); if (!b) return;
      if (b.dataset.do === "compare") return root.querySelector("#nho").showModal();
      act[b.dataset.do](b.dataset); draw();
    });
    // Đang gõ số thì chỉ vẽ lại kết quả, để ô nhập không bị mất chữ.
    root.addEventListener("input", e => {
      const {k} = e.target.dataset; if (!k) return;
      set(k, Math.max(0, Math.min(+e.target.max, Math.floor(+e.target.value) || 0))); save();
      root.querySelector("#wine-out").innerHTML = TABS[s.tab][2]();
    });
    root.addEventListener("change", e => { if (e.target.dataset.c) s[e.target.dataset.c] = e.target.checked; if (e.target.dataset.c || e.target.dataset.k) draw(); });
    // Nhớ phần nào đang thu gọn, để đổi hạng hay mở lại trang vẫn giữ nguyên. Sự kiện toggle không nổi bọt nên phải bắt ở pha capture.
    root.addEventListener("toggle", e => {
      const y = e.target.dataset.fold; if (y === undefined || s.shut[y] === !e.target.open) return;
      s.shut = s.shut.slice(); s.shut[y] = !e.target.open; save();
    }, true);
    root.addEventListener("keydown", e => {
      const n = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (!n || e.target.getAttribute("role") !== "tab") return;
      s.tab = (s.tab + n + TABS.length) % TABS.length; draw(); root.querySelector("#wt" + s.tab).focus();
    });
  }
  window.WINE = {html, mount};
})();
