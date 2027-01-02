// Xếp thử khoang đặt máy: kéo thả PowerBloc, pin và máy vào lưới, cộng số điện sạc được mỗi đêm.
// Phần tính không đụng tới trang, chạy được bằng node để kiểm tra.
(() => {
  // [rộng, cao, kJ máy dùng mỗi đêm]. Pin có số thứ ba là "pin", máy không có ô pin là 0.
  const TYPES = {
    "powerbloc": [2, 2, "sac"], "recharger": [4, 2, "sac"],
    "energy-cell": [1, 2, "pin"], "energy-cell-mk-ii": [1, 2, "pin"], "self-charging-energy-cell": [1, 2, "pin"],
    "hydroponic-system": [3, 4, 8], "recirculating-aquaculture-system": [4, 3, 5], "3d-printer": [3, 3, 8], "furnace": [3, 3, 8],
    "recycler": [3, 3, 6], "deconstructor": [3, 4, 12], "ammo-reloading-press": [3, 4, 6], "dna-manipulator": [3, 3, 12],
    "fridge": [3, 3, 2], "moisture-farm": [3, 3, 6], "evaporator": [3, 3, 6], "water-purifier": [3, 4, 4], "agewell": [3, 3, 24],
    "module-programmer": [3, 3, 24], "mirage-projector": [3, 3, 16], "cryptographic-desequencer": [3, 3, 10], "bottle-printer": [2, 3, 4],
    "animal-cage": [4, 3, 0], "blender": [3, 3, 0], "heating-plate": [3, 3, 0], "chem-finisher": [3, 3, 0], "yeast-bioreactor": [2, 2, 0],
    "uv-lamp": [5, 1, 0], "intake-hopper": [2, 2, 0], "outlet-hopper": [2, 2, 0],
  };
  const SIZES = [[6, 8, "Khoang đặt máy"], [11, 14, "Khoang mở rộng"]];
  const isPin = t => TYPES[t][2] === "pin", takes = t => t !== "recharger" && t !== "powerbloc" && TYPES[t][2] !== 0;
  const box = p => { const [w, h] = TYPES[p.t]; return p.r ? {x: p.x, y: p.y, w: h, h: w} : {x: p.x, y: p.y, w, h}; };
  const over = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  // Kề cạnh: nới khối a thêm 1 ô về bốn phía mà đụng b, trừ khi chỉ đụng ở góc.
  function near(a, b, diag) {
    const gx = Math.max(b.x - a.x - a.w, a.x - b.x - b.w), gy = Math.max(b.y - a.y - a.h, a.y - b.y - b.h);
    return gx <= 0 && gy <= 0 && (gx === 0) + (gy === 0) >= 1 && (diag || (gx === 0) !== (gy === 0));
  }
  const fits = (w, h, list, p, skip = -1) => { const b = box(p); return b.x >= 0 && b.y >= 0 && b.x + b.w <= w && b.y + b.h <= h && !list.some((q, k) => k !== skip && over(b, box(q))); };

  // Nguồn sạc món đặt kề: PowerBloc 2 kJ, bể có lươn điện thì e kJ (3 kJ mỗi con trưởng thành). Mỗi món nhận đủ, không chia ra, nhiều nguồn cộng dồn.
  const EEL = "recirculating-aquaculture-system";
  const power = (p, k) => p.t === "powerbloc" ? k : p.t === EEL ? p.e || 0 : 0;
  const sources = (list, k) => list.flatMap(p => power(p, k) ? [{...box(p), kj: power(p, k)}] : []);
  // Recharger cho 4 pin bên trong, mỗi pin 3 kJ. Lươn điện sạc luôn pin của bể. Wiki không nói nâng cấp nguồn điện có tăng phần của lươn, nên không nhân.
  function charge({list, psu = false, diag = false}) {
    const k = psu ? 4 : 2, boxes = list.map(box), from = list.map(p => power(p, k));
    const link = (i, j) => i !== j && from[i] && takes(list[j].t) && near(boxes[i], boxes[j], diag) ? from[i] : i === j && list[i].t === EEL ? from[i] : 0;
    const gain = list.map((p, j) => list.reduce((n, _, i) => n + link(i, j), 0));
    const give = list.map((p, i) => p.t === "recharger" ? 6 * k : list.reduce((n, _, j) => n + link(i, j), 0));
    const sum = f => list.reduce((n, p, i) => n + (f(p, i) || 0), 0), blocs = sum(p => p.t === "powerbloc");
    const pins = sum((p, i) => isPin(p.t) && gain[i]), machines = sum((p, i) => !isPin(p.t) && gain[i]), recharger = sum((p, i) => p.t === "recharger" && give[i]);
    return {gain, give, pins, machines, recharger, total: pins + machines + recharger, blocs,
      eel: sum((p, i) => p.t === EEL && give[i]), bloc: sum((p, i) => p.t === "powerbloc" && give[i]), max: blocs * 8 * k, self: list.filter(p => p.t === "self-charging-energy-cell").length * 4,
      use: sum(p => typeof TYPES[p.t][2] === "number" && TYPES[p.t][2]), idle: list.filter((p, i) => isPin(p.t) && !gain[i]).length};
  }

  // Lát pin 1×2 vào ô trống quanh các cục sạc sao cho tổng điểm lớn nhất. Duyệt từng ô, nhớ ô nào của hàng kế đã bị chiếm.
  // value(số kJ pin nhận, x, y, xoay) là điểm của một pin, 0 là không đặt.
  let trail = new Int32Array(0);
  const rows = [new Float64Array(2048).fill(-1), new Float64Array(2048).fill(-1)];
  function tile(w, h, boxes, from, value, diag) {
    const N = w * h, S = 1 << w, open = new Uint8Array(N), touch = new Uint16Array(N * 2);
    if (trail.length < N * S) trail = new Int32Array(N * S);
    // Pin kề cục sạc thì cả hai ô của nó cách cục sạc không quá 2 ô, các ô xa hơn khỏi xét.
    for (const c of from) for (let y = Math.max(0, c.y - 2); y < Math.min(h, c.y + c.h + 2); y++) for (let x = Math.max(0, c.x - 2); x < Math.min(w, c.x + c.w + 2); x++) {
      open[y * w + x] = 1;
      if (near(c, {x, y, w: 1, h: 2}, diag)) touch[(y * w + x) * 2] += c.kj;
      if (near(c, {x, y, w: 2, h: 1}, diag)) touch[(y * w + x) * 2 + 1] += c.kj;
    }
    for (const b of boxes) for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) open[y * w + x] = 0;
    let [row, next] = rows, live = [0];
    row[0] = 0;
    for (let i = 0; i < N; i++) {
      const x = i % w, y = i / w | 0, seen = [];
      const across = open[i] && x + 1 < w && open[i + 1] ? value(touch[i * 2 + 1], x, y, 1) : 0, down = open[i] && y + 1 < h && open[i + w] ? value(touch[i * 2], x, y, 0) : 0;
      const put = (m, v, f) => { if (next[m] < 0) seen.push(m); if (v > next[m]) { next[m] = v; trail[i * S + m] = f; } };
      for (const m of live) {
        const v = row[m]; row[m] = -1;
        put(m >> 1, v, m * 3);
        if (m & 1) continue;
        if (across && !(m & 2)) put((m | 2) >> 1, v + across, m * 3 + 1);
        if (down) put(m >> 1 | 1 << w - 1, v + down, m * 3 + 2);
      }
      [row, next] = [next, row]; live = seen;
    }
    for (const m of live) row[m] = -1;
    const out = [];
    for (let i = N - 1, m = 0; i >= 0; i--) { const f = trail[i * S + m], k = f % 3; if (k) { const r = k === 1 ? 1 : 0; out.push({x: i % w, y: i / w | 0, r, n: touch[i * 2 + r]}); } m = (f - k) / 3; }
    return out.reverse();
  }
  // Thêm pin vào ô trống kề nguồn sạc, bằng điểm thì dùng ít pin hơn.
  const fill = ({w, h, list, psu = false, diag = false}) => [...list, ...tile(w, h, list.map(box), sources(list, psu ? 4 : 2), n => n ? n * 1000 - 1 : 0, diag).map(({x, y, r}) => ({t: "energy-cell", x, y, r}))];

  // Tìm chỗ đặt PowerBloc tốt nhất, pin xếp theo quanh đó. machines là true thì được dời cả máy.
  // Thử đổi chỗ nhiều lần, cách kém hơn vẫn được giữ lại một lúc để khỏi kẹt.
  // Ưu tiên điện dùng được, sau đó là dời ít món. Máy nhận hơn mức dùng mỗi đêm thì phần dư không tính.
  const spot = p => `${p.t} ${p.x} ${p.y} ${p.r} ${p.e || 0}`;
  function movedOf(before, after) {
    const have = new Map(); before.forEach(p => have.set(spot(p), (have.get(spot(p)) || 0) + 1));
    return after.map(p => { const k = spot(p), n = have.get(k) || 0; if (n) have.set(k, n - 1); return !n; });
  }
  const useful = ({list, psu, diag}) => { const {gain} = charge({list, psu, diag}); return gain.reduce((n, g, i) => n + (isPin(list[i].t) ? g : Math.min(g, +TYPES[list[i].t][2] || 0)), 0); };
  function optimizer({w, h, list, psu = false, diag = false}, machines = false, seed = 1) {
    let r = seed; const rnd = n => (r = Math.imul(r ^ r >>> 15, 0x2c1b3c6d) + 0x9e3779b9 | 0, ((r ^ r >>> 13) >>> 0) % n);
    const pins = list.filter(p => isPin(p.t)), body = list.filter(p => !isPin(p.t)), k = psu ? 4 : 2, was = new Set(pins.map(p => `${p.x} ${p.y} ${p.r}`));
    const old = (x, y, d) => was.has(`${x} ${y} ${d}`) ? 1 : 0;
    // Đặt lại toàn bộ pin quanh các máy. Trả về null khi không đủ chỗ cho hết số pin.
    function seat(items) {
      if (!pins.length) return [];
      const boxes = items.map(box), from = sources(items, k); let best = null, top = -1;
      for (const curve of [n => n, n => n * n]) {
        const use = tile(w, h, boxes, from, (n, x, y, d) => curve(n) * 1000 + old(x, y, d) * 5 + 1, diag), spare = use.length > pins.length;
        use.sort((a, b) => b.n - a.n || old(b.x, b.y, b.r) - old(a.x, a.y, a.r)).splice(pins.length);
        const sum = use.reduce((n, p) => n + p.n * 100 + old(p.x, p.y, p.r), 0);
        if (sum > top) { top = sum; best = use; }
        if (!spare) break;  // không thừa chỗ thì cách tính thứ hai cũng ra y vậy
      }
      // Pin không còn chỗ kề cục sạc thì để tạm vào ô trống bất kỳ, ưu tiên chỗ cũ.
      const held = [...boxes, ...best.map(p => box({t: "energy-cell", ...p}))], drop = (x, y, r) => {
        const b = box({t: "energy-cell", x, y, r});
        if (best.length < pins.length && b.x + b.w <= w && b.y + b.h <= h && !held.some(q => over(b, q))) { held.push(b); best.push({x, y, r, n: 0}); }
      };
      for (const p of pins) drop(p.x, p.y, p.r);
      for (let y = 0; y < h && best.length < pins.length; y++) for (let x = 0; x < w; x++) { drop(x, y, 0); drop(x, y, 1); }
      return best.length < pins.length ? null : best;
    }
    // Pin nào đang nằm đúng chỗ thì giữ nguyên, pin còn lại chia vào các chỗ mới.
    function dress(items) {
      const free = seat(items); if (!free) return null;
      const rest = [], out = [];
      for (const p of pins) { const i = free.findIndex(f => f.x === p.x && f.y === p.y && f.r === p.r); if (i >= 0) { free.splice(i, 1); out.push(p); } else rest.push(p); }
      return [...items, ...out, ...rest.map((p, i) => ({t: p.t, x: free[i].x, y: free[i].y, r: free[i].r}))];
    }
    const score = full => useful({list: full, psu, diag}) * 25 - movedOf(list, full).reduce((n, m, i) => n + (m ? isPin(full[i].t) ? 0.3 : 1 : 0), 0);
    const ok = items => { for (let i = 0; i < items.length; i++) if (!fits(w, h, items, items[i], i)) return false; return true; };
    const swapIn = (items, changes) => items.map((p, i) => changes[i] ? {...p, ...changes[i]} : p);
    function step(items) {
      const n = items.length, i = can[rnd(can.length)], a = items[i], A = box(a), j = rnd(n), b = items[j], B = box(b), kind = machines ? rnd(10) : rnd(2) ? 3 : 9;
      if (kind < 3 && i !== j) {  // hai món cạnh nhau cùng hàng hoặc cùng cột thì đổi thứ tự, còn lại đổi góc cho nhau
        if (A.y === B.y && A.h === B.h && A.x + A.w === B.x) return swapIn(items, {[i]: {x: A.x + B.w}, [j]: {x: A.x}});
        if (A.x === B.x && A.w === B.w && A.y + A.h === B.y) return swapIn(items, {[i]: {y: A.y + B.h}, [j]: {y: A.y}});
        return swapIn(items, {[i]: {x: B.x, y: B.y}, [j]: {x: A.x, y: A.y}});
      }
      if (kind < 6) { const d = 1 + rnd(3), s = rnd(2) ? d : -d; return swapIn(items, {[i]: rnd(2) ? {x: a.x + s} : {y: a.y + s}}); }
      if (kind < 7) {  // đổi chỗ hai dải ngang nằm sát nhau
        const y = rnd(h), p = 2 + rnd(3), q = 2 + rnd(3);
        return items.map(o => { const c = box(o); return c.y >= y && c.y + c.h <= y + p ? {...o, y: o.y + q} : c.y >= y + p && c.y + c.h <= y + p + q ? {...o, y: o.y - p} : o; });
      }
      if (kind < 8) {  // dời cả dải ngang sang trái hoặc phải
        const d = rnd(2) ? 1 : -1; return items.map(o => { const c = box(o); return c.y < A.y + A.h && A.y < c.y + c.h ? {...o, x: o.x + d} : o; });
      }
      const [bw, bh] = TYPES[a.t], d = {t: a.t, x: 0, y: 0, r: bw === bh ? a.r : rnd(2)}, c = box(d);
      return swapIn(items, {[i]: {r: d.r, x: rnd(Math.max(1, w - c.w + 1)), y: rnd(Math.max(1, h - c.h + 1))}});
    }
    const can = body.flatMap((p, i) => machines || p.t === "powerbloc" ? [i] : []), start = dress(body) || list, wide = Math.max(1, ...body.map(p => power(p, k) / k)), top = body.reduce((n, p) => n + (p.t === EEL ? (p.e ? Infinity : 0) : power(p, k) * 8), 0);
    let best = list, high = score(list), now = body, cur = score(start);
    if (cur > high) { best = start; high = cur; }
    return {
      // Chạy một lượt. Lượt chẵn bắt đầu lại từ cách xếp ban đầu, lượt lẻ sửa tiếp cách tốt nhất đang có.
      round(turn, count = 3000) {
        // Bể lươn điện sạc mạnh hơn PowerBloc nên mỗi lần thử chênh nhau nhiều hơn, phải cho nới tay tương ứng.
        const hot = [3, 2, 30, 30][turn % 4] * wide;
        now = turn % 2 ? best.filter(p => !isPin(p.t)) : body; cur = turn % 2 ? high : score(start);
        for (let c = 0; c < count && can.length; c++) {
          const items = step(now); if (!ok(items)) continue;
          const full = dress(items); if (!full) continue;
          // Càng về cuối lượt càng ít nhận cách kém hơn.
          const heat = 1 - c / count, v = score(full);
          if (v >= cur || rnd(1e6) / 1e6 < Math.exp((v - cur) / (0.3 + hot * heat * heat))) { now = items; cur = v; }
          if (v > high) { high = v; best = full; }
        }
      },
      get best() { return best; }, get value() { return useful({list: best, psu, diag}); }, top,
    };
  }

  // Lấp kín chỗ trống bằng PowerBloc, Recharger và pin, thêm bao nhiêu cũng được, máy giữ nguyên. Tự tìm số lượng cho nhiều điện nhất:
  // thêm cục sạc thì bớt chỗ cho pin, nên nhiều cục hơn chưa chắc nhiều điện hơn. extra là false thì không thêm Recharger, cái đang có vẫn để yên.
  function filler({w, h, list, psu = false, diag = false, extra = true}, seed = 1) {
    let r = seed; const rnd = n => (r = Math.imul(r ^ r >>> 15, 0x2c1b3c6d) + 0x9e3779b9 | 0, ((r ^ r >>> 13) >>> 0) % n);
    const loose = t => t === "powerbloc" || extra && t === "recharger";
    const k = psu ? 4 : 2, body = list.filter(p => !isPin(p.t) && !loose(p.t)), pins = list.filter(p => isPin(p.t)), walls = body.map(box);
    const users = body.flatMap((p, i) => takes(p.t) ? [[walls[i], TYPES[p.t][2]]] : []), spots = [];
    const was = new Set(list.map(spot)), kept = new Set(pins.map(p => `${p.x} ${p.y} ${p.r}`)), src = p => ({...box(p), p});
    for (const [t, r] of [["powerbloc", 0], ...(extra ? [["recharger", 0], ["recharger", 1]] : [])]) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (fits(w, h, body, {t, x, y, r})) spots.push(src({t, x, y, r}));
    const near2 = set => set.filter(b => b.p.t === "powerbloc"), eels = sources(body, k), base = charge({list: body, diag}).gain.filter((_, i) => takes(body[i].t));
    const lay = set => tile(w, h, [...walls, ...set], [...near2(set).map(b => ({...b, kj: k})), ...eels], (n, x, y, d) => n * 1000 + 1 + (kept.has(`${x} ${y} ${d}`) ? 0.01 : 0), diag);
    // Bằng điện thì lấy cách tốn ít cục sạc hơn, rồi tới cách phải dời ít hơn.
    const score = set => { const blocs = near2(set); return users.reduce((n, [b, use], i) => n + Math.min(use, base[i] + blocs.filter(c => near(c, b, diag)).length * k), 0) + lay(set).reduce((n, p) => n + p.n + 0.002, 0) + (set.length - blocs.length) * 6 * k -
      set.reduce((n, b) => n + (was.has(spot(b.p)) ? 0.1 : 0.12), 0); };
    const put = (set, b) => [...set.filter(c => !over(b, c)), b];
    let best = list.filter(p => loose(p.t)).map(src), high = score(best);
    const start = best;
    return {
      round(turn, count = 1500) {
        const hot = [6, 2, 10, 3][turn % 4];
        let now = turn % 2 ? best : turn % 4 ? [] : start, cur = score(now);
        for (let c = 0; c < count && spots.length; c++) {
          const kind = rnd(10), i = rnd(now.length || 1), a = now[i]; let next;
          if (kind < 4 || !a) next = put(now, spots[rnd(spots.length)]);
          else if (kind < 5) next = now.filter((_, j) => j !== i);
          else {
            const s = rnd(2) ? 1 : -1, x = rnd(2), to = spot({...a.p, x: a.x + (x ? s : 0), y: a.y + (x ? 0 : s)}), b = spots.find(q => spot(q.p) === to);
            if (!b) continue;
            next = put(now.filter((_, j) => j !== i), b);
          }
          const heat = 1 - c / count, v = score(next);
          if (v >= cur || rnd(1e6) / 1e6 < Math.exp((v - cur) / (0.2 + hot * heat * heat))) { now = next; cur = v; }
          if (v > high) { high = v; best = now; }
        }
      },
      // Pin đang có được dùng trước, giữ nguyên chỗ nếu được, thiếu thì thêm Energy Cell. Ô trống còn lại cũng đặt pin cho kín.
      get best() {
        const free = lay(best).map(({x, y, r}) => ({x, y, r})), held = [...walls, ...best, ...free.map(p => box({t: "energy-cell", ...p}))];
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (const r of [1, 0]) {
          const b = box({t: "energy-cell", x, y, r}); if (b.x + b.w > w || b.y + b.h > h || held.some(q => over(b, q))) continue;
          held.push(b); free.push({x, y, r});
        }
        const out = [], rest = [];
        for (const p of pins) { const i = free.findIndex(f => f.x === p.x && f.y === p.y && f.r === p.r); if (i >= 0) { free.splice(i, 1); out.push(p); } else rest.push(p); }
        rest.sort((a, b) => (a.t === "energy-cell") - (b.t === "energy-cell"));
        return [...body, ...best.map(b => b.p), ...out, ...free.map((f, i) => ({t: rest[i] ? rest[i].t : "energy-cell", ...f}))];
      },
    };
  }

  // Cách xếp mẫu, viết "tên x y" cách nhau bằng dấu phẩy, thêm r là xoay ngang, e6 là bể có lươn điện sạc 6 kJ.
  const SHORT = {S: "powerbloc", p: "energy-cell", P: "energy-cell-mk-ii", T: "self-charging-energy-cell", cay: "hydroponic-system", be: "recirculating-aquaculture-system", in3d: "3d-printer", lo: "furnace", tl: "fridge", adn: "dna-manipulator", nuoc: "moisture-farm", chieu: "mirage-projector", ra: "deconstructor", dan: "ammo-reloading-press", taiche: "recycler", long: "animal-cage", loc: "water-purifier", R: "recharger", uv: "uv-lamp", chai: "bottle-printer"};
  const read = s => s.split(",").map(a => { const [t, x, y, r] = a.trim().split(" "); return {t: SHORT[t], x: +x, y: +y, r: r === "r" ? 1 : 0, ...(r && r[0] === "e" ? {e: +r.slice(1)} : {})}; });
  const A = "tl 0 0, tl 3 0, adn 6 0, nuoc 0 3, chieu 3 3, cay 0 6 r, cay 0 11 r, ", B = "cay 0 0 r, lo 4 0, be 7 0, be 0 3, cay 0 8 r, long 0 11, lo 4 11, long 7 11, S 3 6, S 7 6, p 0 6, p 1 6 r, p 1 7 r, P 5 6 r, T 5 7 r, P 9 6 r, P 9 7 r, ",
    C = "R 0 0 r, loc 2 0, cay 5 0, loc 8 0, loc 0 4 r, loc 6 4 r, loc 0 7 r, cay 6 7 r, loc 2 10, loc 5 10, loc 8 10, uv 10 4 r, S 4 4, S 4 8, p 4 6, p 5 6, ";
  const PRESETS = [
    ["Khoang 6×8, chỉ pin", 0, read("p 0 0 r, P 2 0, p 3 0 r, p 5 0, S 0 1, S 3 1, P 2 2, p 5 2, P 0 3, P 1 3, P 3 3, P 4 3, P 2 4, p 5 4, S 0 5, S 3 5, P 2 6, p 5 6, p 0 7 r, p 3 7 r")],
    ["Khoang mở rộng, chỉ pin", 1, fill({w: 11, h: 14, list: read("S 2 2, S 6 2, S 2 6, S 6 6")})],
    ["Khoang tủ lạnh, trước", 1, read(A + "in3d 4 6, ra 7 6 r, in3d 4 11, dan 7 11 r, S 2 9, S 6 9, P 0 9 r, P 4 9 r, p 4 10 r, p 8 9 r, P 8 10 r")],
    ["Khoang tủ lạnh, đổi chỗ", 1, read(A + "ra 4 6 r, in3d 8 6, dan 4 11 r, in3d 8 11, S 3 9, S 7 9, P 1 9 r, p 1 10 r, P 5 9 r, p 5 10 r, p 9 9 r, P 9 10 r")],
    ["Khoang bể cá, trước", 1, read(B + "in3d 4 3, be 7 3, taiche 4 8, cay 7 8 r")],
    ["Khoang bể cá, đổi chỗ", 1, read(B + "be 4 3, in3d 8 3, cay 4 8 r, taiche 8 8")],
    ["Khoang bể cá có lươn điện, trước", 1, read(B.replace("be 0 3", "be 0 3 e6") + "in3d 4 3, be 7 3, taiche 4 8, cay 7 8 r")],
    ["Khoang bể cá có lươn điện, đổi chỗ", 1, read("cay 0 0 r, lo 4 0, be 7 0, in3d 0 3, cay 7 3 r, be 3 5 e6, cay 0 8 r, taiche 4 8, be 7 8, long 0 11, lo 4 11, long 7 11, S 0 6, S 9 6, P 3 3, T 4 3, P 5 3, P 6 3, p 2 6, p 7 6 r, p 7 7 r")],
    ["Khoang lọc nước, trước", 1, read(C + "chai 0 10")],
    ["Khoang lọc nước, thêm Recharger", 1, read(C + "R 0 10 r")],
  ];
  if (typeof module !== "undefined") { module.exports = {TYPES, SIZES, PRESETS, box, near, fits, charge, fill, tile, sources, optimizer, filler, movedOf, useful}; return; }

  /* ---------- Trang ---------- */
  const W = window.WIKI, KEY = "ps-xep-khoang", esc = s => s.replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]));
  const name = t => W.items[t].name, pic = t => `icons/items/${t}.webp`;
  const vi = t => W.items[t].alias[0] || "";
  let s = {size: 0, list: PRESETS[0][2], psu: false, diag: false, extra: true};
  try {
    const old = JSON.parse(localStorage.getItem(KEY));
    if (old && SIZES[old.size] && Array.isArray(old.list) && old.list.every(p => TYPES[p.t])) s = {...s, ...old};
  } catch { /* không đọc được thì dùng mẫu đầu */ }
  let sel = -1, arm = null, turn = 0, undo = [], drag = null, root = null;
  let tip = null;  // kết quả tự xếp: {list, moved, text, alt}, chỉ hiện khi lưới còn đúng cách xếp đó
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* bỏ qua */ } };
  const dim = () => SIZES[s.size];
  const change = list => { undo = [...undo.slice(-49), {size: s.size, list: s.list}]; s.list = list; };
  const can = (p, skip) => fits(dim()[0], dim()[1], s.list, p, skip);

  const place = b => `left:calc(var(--c)*${b.x});top:calc(var(--c)*${b.y});width:calc(var(--c)*${b.w});height:calc(var(--c)*${b.h})`;
  const art = p => { const [w, h] = TYPES[p.t]; return `<img src="${pic(p.t)}" alt="" draggable="false" style="width:calc(var(--c)*${w} - 8px);height:calc(var(--c)*${h} - 8px);transform:translate(-50%,-50%)${p.r ? " rotate(90deg)" : ""}">`; };
  function piece(p, i, c) {
    const kind = TYPES[p.t][2], src = kind === "sac", n = src ? c.give[i] : c.gain[i], cls = src ? "bloc" : kind === 0 ? "none" : n > 2 * (s.psu ? 2 : 1) ? "hi" : n ? "ok" : "zero";
    const say = src ? `sạc ra ${n} kJ` : kind === 0 ? "không dùng điện" : `nhận ${n} kJ`;
    return `<button type="button" class="piece ${cls}${tip && tip.list === s.list && tip.moved[i] ? " moved" : ""}" data-i="${i}" aria-pressed="${sel === i}" aria-label="${esc(name(p.t))}, cột ${p.x + 1}, hàng ${p.y + 1}, ${say}" style="${place(box(p))}">${art(p)}${kind === 0 ? "" : `<b>${n}</b>`}${p.e ? `<em>lươn ${p.e} kJ</em>` : ""}</button>`;
  }
  const PALETTE = [["Cục sạc và pin", t => typeof TYPES[t][2] === "string"], ["Máy dùng điện", t => TYPES[t][2] > 0], ["Không dùng điện", t => TYPES[t][2] === 0]];
  const palette = () => PALETTE.map(([title, f]) => `<fieldset><legend>${title}</legend><div class="pal">${Object.keys(TYPES).filter(f).map(t => {
    const [w, h, use] = TYPES[t];
    return `<button type="button" data-t="${t}" data-tip="${t}" aria-pressed="${arm === t}"><img src="${pic(t)}" alt="" draggable="false"><span>${esc(name(t))}${W.items[t].vi ? `<span class="vi" lang="vi">${esc(W.items[t].vi)}</span>` : ""}<small>${w}×${h}${use > 0 ? `, ${use} kJ` : ""}</small></span></button>`;
  }).join("")}</div></fieldset>`).join("");
  const kj = n => n.toLocaleString("vi") + " kJ";
  function result(c) {
    const used = useful(s) + c.recharger, row = (a, b, cls = "") => `<div class="line${cls}"><span>${a}</span><b>${b}</b></div>`;
    return `<div class="sum"><strong>${kj(c.total)}</strong><span>sạc được mỗi đêm</span>${c.blocs ? `<span class="dim">PowerBloc dùng ${Math.round(c.bloc / c.max * 100)}% sức, tối đa ${kj(c.max)} cho ${c.blocs} cục</span>` : ""}</div>
      ${row("Vào pin rời", kj(c.pins))}${row("Vào thẳng máy", kj(c.machines))}${c.eel ? row("Trong đó từ lươn điện<small>không cần trả tiền điện, mất điện vẫn sạc</small>", kj(c.eel)) : ""}${c.recharger ? row("Trong Recharger<small>tính đủ 4 pin mỗi máy</small>", kj(c.recharger)) : ""}
      ${c.use ? row("Máy cần mỗi đêm<small>nếu mọi máy trong khoang đều chạy</small>", kj(c.use)) : ""}
      ${c.self ? `<p class="dim">Self Charging Energy Cell tự thêm ${kj(c.self)} mỗi đêm, đặt đâu cũng vậy nên không cộng vào tổng.</p>` : ""}
      ${s.psu ? `<p class="hint">Đang tính gấp đôi vì ô Commercial Grade Power Supply Unit bật: mỗi chỗ chạm 4 kJ thay vì 2. Chưa mua nâng cấp này thì tắt đi.</p>` : ""}
      ${c.total > used ? `<p class="hint">${kj(c.total - used)} bị thừa: có máy nhận nhiều hơn mức nó dùng mỗi đêm.</p>` : ""}
      ${c.idle ? `<p class="hint">${c.idle} pin không kề PowerBloc hay bể lươn điện nên không được sạc.</p>` : ""}`;
  }
  function html() {
    const [w, h] = dim(), c = charge(s), p = s.list[sel], chip = (act, v, on, t) => `<button type="button" class="chip" data-do="${act}" data-v="${v}" aria-pressed="${on}">${t}</button>`;
    const check = (k, t, sub) => `<label class="line"><span>${t}<small>${sub}</small></span><input type="checkbox" data-c="${k}"${s[k] ? " checked" : ""}></label>`;
    return `<div id="bay"><h1>Xếp thử khoang đặt máy</h1>
      <p class="dim">Chọn món rồi bấm vào ô để đặt, hoặc kéo thả. Bấm vào món đã đặt để chọn, kéo để dời. Phím R xoay, Delete bỏ ra, Esc thôi chọn. <b>Lấp kín tối ưu</b> tự thêm PowerBloc, Recharger và pin quanh các máy đã đặt.</p>
      <div class="chips">${SIZES.map(([a, b, t], i) => chip("size", i, s.size === i, `${t} <b>${a}×${b}</b>`)).join("")}</div>
      <details class="fold"><summary><h2>Cách xếp mẫu</h2></summary><div class="chips samples">${PRESETS.map(([t, size, list], i) => chip("preset", i, false, `${t} <b>${kj(charge({list}).total)}</b>`)).join("")}</div></details>
      <div class="bay" style="--w:${w};--h:${h}"><div><p class="mini" aria-hidden="true"><b>${kj(c.total)}</b> sạc được mỗi đêm${s.psu ? ", đang tính gấp đôi" : ""}</p><div class="frame"><div class="board" id="board">${s.list.map((p, i) => piece(p, i, c)).join("")}<div class="ghost" id="ghost" hidden></div></div></div>
        ${p ? `<div class="picked"><b>${esc(name(p.t))}</b><div class="chips"><button type="button" class="chip" data-do="turn">Xoay</button><button type="button" class="chip" data-do="copy">Đặt thêm</button><button type="button" class="chip" data-do="del">Bỏ ra</button></div>${p.t === EEL ? `<div class="chips"><span>Lươn điện trưởng thành</span>${[0, 1, 2, 3, 4].map(n => chip("eel", n, (p.e || 0) === n * 3, `${n} con`)).join("")}</div>` : ""}</div>` : ""}
        <div class="chips tools"><button type="button" class="chip main" data-do="best"${busy() ? " disabled" : ""}>${busy() ? "Đang tìm…" : "Lấp kín tối ưu"}</button><button type="button" class="chip" data-do="tidy"${c.blocs && !busy() ? "" : " disabled"}>Chỉ xếp lại món đang có</button><button type="button" class="chip" data-do="undo"${undo.length ? "" : " disabled"}>Hoàn tác</button><button type="button" class="chip" data-do="fill"${c.blocs ? "" : " disabled"}>Chỉ thêm pin</button><button type="button" class="chip" data-do="clear"${s.list.length ? "" : " disabled"}>Dọn hết</button></div>
        ${tip && tip.list === s.list ? `<div class="found" role="status"><p>${tip.text}</p>${tip.alt ? `<button type="button" class="chip" data-do="alt">Dời cả máy để được <b>${kj(tip.alt.value)}</b></button><small>${tip.alt.say}</small>` : ""}</div>` : ""}
        <p class="legend dim"><span><i class="hi"></i>kề từ 2 cục, ${s.psu ? 8 : 4} kJ trở lên</span><span><i class="ok"></i>kề 1 cục, ${s.psu ? 4 : 2} kJ</span><span><i class="zero"></i>không được sạc</span><span><i class="bloc"></i>cục sạc</span></p>
        ${check("psu", "Commercial Grade Power Supply Unit", "chỉ bật khi đã mua nâng cấp này, mỗi chỗ chạm được 4 kJ")}${check("diag", "Tính cả chạm chéo góc", "wiki không nói rõ, bật nếu trong game thấy có sạc")}${check("extra", "Lấp kín được thêm Recharger", "sạc nhiều hơn ở chỗ hẹp, nhưng phải tự lấy pin ra thay cho máy")}</div>
        <div class="side"><div id="bay-out" aria-live="polite">${result(c)}</div>
        <div class="palette">${palette()}</div></div></div>
      <p class="dim">Mỗi PowerBloc cho từng pin và từng máy đặt kề 2 kJ, nhiều cục cộng dồn. Cần trả tiền điện và đêm đó không mất điện. Bể cá có lươn điện thì bấm vào bể để khai số con: mỗi con trưởng thành sạc 3 kJ cho bể và từng món đặt cạnh, không chia ra. Trang tính như thể pin nào cũng còn chỗ chứa.</p>
      <h2>Nguồn</h2><ul class="src"><li><a href="https://wikily.gg/probably-stolen/machines/powerbloc" rel="noopener">wikily: PowerBloc</a></li><li><a href="https://wikily.gg/probably-stolen/machines/recharger" rel="noopener">wikily: Recharger</a></li><li><a href="https://wikily.gg/probably-stolen/aquaculture/sturgeon-and-eels" rel="noopener">wikily: lươn điện</a></li><li><a href="https://wikily.gg/probably-stolen/storage-bays" rel="noopener">wikily: cỡ các khoang</a></li><li><a href="#/hoi/xep-sac-pin">Bài: xếp PowerBloc và pin thế nào cho nhiều điện nhất</a></li></ul></div>`;
  }

  function draw() {
    save();
    const f = document.activeElement, open = root.querySelector("details").open;
    const key = f && root.contains(f) ? ["do", "v", "t", "c", "i"].filter(k => f.dataset[k] !== undefined).map(k => `[data-${k}="${f.dataset[k]}"]`).join("") : "";
    const t = document.createElement("template"); t.innerHTML = html(); root.replaceChildren(...t.content.firstElementChild.childNodes);
    root.querySelector("details").open = open;
    const back = key && root.querySelector(key); if (back) back.focus({preventScroll: true});
  }
  // Ô dưới con trỏ, tính theo số ô lẻ để giữ đúng chỗ tay đang cầm.
  const at = e => { const r = root.querySelector("#board").getBoundingClientRect(), c = r.width / dim()[0]; return {x: (e.clientX - r.left) / c, y: (e.clientY - r.top) / c, c}; };
  function aim(e, t, r, grab) {
    const b = box({t, x: 0, y: 0, r}), m = at(e), [w, h] = dim(), inside = m.x >= 0 && m.y >= 0 && m.x < w && m.y < h;
    const lim = (v, max) => Math.max(0, Math.min(max, v));
    return {inside, p: {...(drag && drag.i >= 0 ? s.list[drag.i] : {}), t, r, x: lim(Math.round(m.x - (grab ? grab.x : b.w / 2)), w - b.w), y: lim(Math.round(m.y - (grab ? grab.y : b.h / 2)), h - b.h)}};
  }
  function ghost(p, skip = -1) {
    const g = root.querySelector("#ghost");
    g.hidden = !p; if (!p) return;
    const ok = can(p, skip), rest = s.list.filter((_, k) => k !== skip), d = ok ? charge({...s, list: [...rest, p]}).total - charge({...s, list: rest}).total : 0;
    g.className = "ghost" + (ok ? "" : " no"); g.style.cssText = place(box(p)); g.innerHTML = art(p) + (ok ? `<b>+${d}</b>` : "");
  }
  let last = null;
  const live = () => root && root.isConnected;
  const hover = e => { last = e; if (drag) { const a = aim(e, drag.t, drag.r, drag.grab); ghost(a.inside ? a.p : null, drag.i); } else if (arm) { const a = aim(e, arm, turn); ghost(a.inside ? a.p : null); } };
  function put(p, skip) {
    if (!can(p, skip)) return false;
    change(skip >= 0 ? s.list.map((q, k) => k === skip ? p : q) : [...s.list, p]);
    return true;
  }
  function rotate() {
    if (drag) { drag.r ^= 1; drag.grab = null; if (last) hover(last); return; }
    if (arm) { turn ^= 1; if (last) hover(last); return; }
    const p = s.list[sel]; if (!p) return;
    // Xoay tại chỗ mà vướng thì thử dời quanh đó một chút.
    for (const [dx, dy] of [[0, 0], [-1, 0], [0, -1], [1, 0], [0, 1], [-1, -1], [-2, 0], [0, -2], [-3, 0], [0, -3]]) if (put({...p, r: p.r ^ 1, x: p.x + dx, y: p.y + dy}, sel)) break;
    draw();
  }
  // Tìm từng lượt ngắn, xen giữa là lúc trang vẽ và nhận thao tác. Người dùng đổi gì trên lưới thì bỏ kết quả đang tìm.
  let job = null;
  const busy = () => job && job.list === s.list && job.size === s.size && job.psu === s.psu && job.diag === s.diag && job.extra === s.extra;
  const count = (list, moved) => [["PowerBloc", t => t === "powerbloc"], ["máy", t => t !== "powerbloc" && !isPin(t)], ["pin", isPin]].map(([n, f]) => [moved.filter((m, i) => m && f(list[i].t)).length, n]).filter(x => x[0]).map(x => x.join(" ")).join(", ");
  function search(o, me, most, ms, done) {
    const t0 = performance.now(); let n = 0;
    const tick = () => {
      if (job !== me || !live() || !busy()) return;
      // Đang kéo dở thì chờ, vẽ lại lúc này sẽ làm rơi món đang cầm.
      if (drag) return setTimeout(tick, 100);
      o.round(n++);
      n < most && performance.now() - t0 < ms ? setTimeout(tick) : done();
    };
    setTimeout(tick, 30);
  }
  const worth = list => useful({...s, list}) + charge({...s, list}).recharger;
  const start = () => [s.list, worth(s.list), job = {...s}, {w: dim()[0], h: dim()[1], ...s}];
  function show(list, moved, text, alt = null) { job = null; if (list !== s.list) { change(list); sel = -1; } tip = {list: s.list, moved, text, alt}; draw(); }
  const total = list => charge({...s, list}).total, gained = (from, to) => `từ ${kj(total(from))} lên <b>${kj(total(to))}</b> mỗi đêm`, ring = "có viền trắng đứt";
  // Thêm PowerBloc và pin cho kín chỗ trống.
  function best() {
    const [was, from, me, arg] = start(), o = filler(arg);
    search(o, me, 24, 3500, () => {
      const now = o.best, to = worth(now);
      if (to <= from) return show(was, [], `Khoang này đã được mức cao nhất tìm thấy, ${kj(total(was))} mỗi đêm.`);
      const num = (list, f) => list.filter(p => f(p.t)).length, bloc = t => t === "powerbloc";
      const add = [["PowerBloc", bloc, "powerbloc"], ["Recharger", t => t === "recharger", "recharger"], ["pin", isPin, "energy-cell"]].map(([n, f, t]) => ({n, d: num(now, f) - num(was, f), price: +W.items[t].price}));
      const say = (word, l) => l.length ? `${word} ${l.map(x => `<b>${Math.abs(x.d)} ${x.n}</b>`).join(", ")}` : "", more = add.filter(x => x.d > 0), less = add.filter(x => x.d < 0);
      const what = [say("thêm", more), say("bớt", less)].filter(Boolean).join(", ") || "xếp lại chỗ";
      show(now, movedOf(was, now), `${what[0].toUpperCase() + what.slice(1)}: ${gained(was, now)}. ${was.some(p => typeof TYPES[p.t][2] === "number") ? "Máy giữ nguyên, món" : "Món"} mới hoặc đã dời ${ring}.` +
        (more.length ? ` Mua thêm hết khoảng ${more.reduce((n, x) => n + x.d * x.price, 0).toLocaleString("vi")} cr${more.some(x => x.n === "Recharger") ? ", chưa kể 4 pin cho mỗi Recharger" : ""}.` : ""));
    });
  }
  // Chỉ dùng đúng các món đang có. Dời cả máy mà hơn thì đưa ra thành lựa chọn riêng.
  function tidy() {
    const [was, from, me, arg] = start(), a = optimizer(arg, false), hasMachine = was.some(p => typeof TYPES[p.t][2] === "number");
    search(a, me, 8, 2000, () => {
      const fixed = charge(arg).recharger, better = a.value + fixed > from, list = better ? a.best : was, moved = movedOf(was, list), full = a.value >= a.top;
      const text = better ? `Dời ${count(list, moved)}: ${gained(was, list)}. Món đã dời ${ring}.` : "Không tìm được chỗ đặt PowerBloc nào tốt hơn.";
      if (full || !hasMachine) return show(list, moved, text + (full ? " Các cục sạc đã dùng hết sức." : ""));
      const b = optimizer(arg, true);
      search(b, me, 40, 5000, () => {
        const m = movedOf(was, b.best);
        b.value > a.value ? show(list, moved, text, {list: b.best, moved: m, value: total(b.best), say: `phải dời ${count(b.best, m)} so với ban đầu`}) : show(list, moved, text + " Dời cả máy cũng không hơn.");
      });
    });
  }
  const act = {
    best, tidy,
    alt: () => { const {alt} = tip; change(alt.list); sel = -1; tip = {list: s.list, moved: alt.moved, alt: null, text: `Đã xếp lại, được <b>${kj(alt.value)}</b> mỗi đêm. Món đã dời so với ban đầu có viền trắng đứt.`}; },
    eel: d => { change(s.list.map((q, i) => i === sel ? {...q, e: d.v * 3} : q)); },
    size: d => { if (+d.v === s.size) return; const [w, h] = SIZES[+d.v]; change(s.list.filter(p => { const b = box(p); return b.x + b.w <= w && b.y + b.h <= h; })); s.size = +d.v; sel = -1; },
    preset: d => { change(PRESETS[+d.v][2]); s.size = PRESETS[+d.v][1]; sel = -1; arm = null; },
    undo: () => { const u = undo.at(-1); if (u) { undo = undo.slice(0, -1); s = {...s, ...u}; sel = -1; } },
    clear: () => { change([]); sel = -1; },
    fill: () => { change(fill({w: dim()[0], h: dim()[1], ...s})); sel = -1; },
    del: () => { if (s.list[sel]) change(s.list.filter((_, k) => k !== sel)); sel = -1; },
    copy: () => { arm = s.list[sel].t; turn = s.list[sel].r; sel = -1; },
  };
  function free(t) { const [w, h] = dim(); for (const r of [turn, turn ^ 1]) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (can({t, x, y, r})) return {t, x, y, r}; return null; }

  function mount(main) {
    root = main.querySelector("#bay"); drag = null; arm = null; sel = -1; job = null;
    root.addEventListener("click", e => {
      const b = e.target.closest("[data-do]"); if (b) { if (b.dataset.do === "turn") rotate(); else { act[b.dataset.do](b.dataset); draw(); } return; }
      const t = e.target.closest("[data-t]"); if (!t) return;
      // Bấm bằng bàn phím thì đặt luôn vào chỗ trống đầu tiên.
      if (!e.detail) { const p = free(t.dataset.t); if (p) { put(p, -1); sel = s.list.length - 1; } draw(); return; }
      arm = arm === t.dataset.t ? null : t.dataset.t; turn = arm && isPin(arm) ? 1 : 0; sel = -1; draw();
      // Màn hình nhỏ thì danh sách nằm dưới lưới, chọn xong đưa lưới lên lại.
      if (arm && matchMedia("(max-width:900px)").matches) root.querySelector(".mini").scrollIntoView();
    });
    root.addEventListener("change", e => { const k = e.target.dataset.c; if (k) { s[k] = e.target.checked; draw(); } });
    root.addEventListener("pointerdown", e => {
      if (e.button) return;
      const p = e.target.closest(".piece"), t = e.target.closest("[data-t]"), start = {sx: e.clientX, sy: e.clientY, id: e.pointerId};
      if (t && e.pointerType === "mouse") drag = {...start, i: -1, t: t.dataset.t, r: isPin(t.dataset.t) ? 1 : 0, grab: null, moved: false};
      else if (p && !arm && (e.pointerType === "mouse" || +p.dataset.i === sel)) { const i = +p.dataset.i, q = s.list[i], m = at(e); drag = {...start, i, t: q.t, r: q.r, grab: {x: m.x - q.x, y: m.y - q.y}, moved: false}; }
    });
    root.addEventListener("pointerup", e => {
      if (drag) return;
      if (!e.target.closest("#board")) return;
      if (arm) { const a = aim(e, arm, turn); if (a.inside && put(a.p, -1)) { draw(); if (e.pointerType === "mouse") hover(e); } return; }
      const p = e.target.closest(".piece"); sel = p ? +p.dataset.i : -1; draw();
    });
    root.addEventListener("contextmenu", e => { if (drag || (arm && e.target.closest("#board"))) { e.preventDefault(); rotate(); } });
  }
  addEventListener("pointermove", e => {
    if (!live()) return;
    if (drag && !drag.moved) { if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 5) return; drag.moved = true; arm = null; root.classList.add("dragging"); }
    if (drag || (arm && e.pointerType === "mouse")) hover(e);
  });
  // Bắt ở pha capture để biết là vừa kéo xong hay chỉ bấm, trước khi khung xử lý.
  addEventListener("pointerup", e => {
    if (!live() || !drag) return;
    const d = drag, a = d.moved && aim(e, d.t, d.r, d.grab); drag = null; root.classList.remove("dragging");
    if (!d.moved) { if (d.i >= 0) { sel = d.i; draw(); } else return; }
    else {
      if (a.inside && put(a.p, d.i)) sel = d.i >= 0 ? d.i : s.list.length - 1;
      // Nhả chuột xong trình duyệt còn bắn thêm một click, chặn lại để khỏi chọn nhầm món trong danh sách.
      const stop = x => x.stopPropagation(); addEventListener("click", stop, true); setTimeout(() => removeEventListener("click", stop, true));
      draw();
    }
    e.stopPropagation();
  }, true);
  addEventListener("pointercancel", () => { if (!live() || !drag) return; drag = null; root.classList.remove("dragging"); ghost(null); });
  addEventListener("keydown", e => {
    if (!live() || e.metaKey || e.ctrlKey || e.altKey || e.target.matches("input[type=search],input[type=text]")) return;
    const step = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]}[e.key], p = s.list[sel];
    if (e.key === "r" || e.key === "R") rotate();
    else if (e.key === "Escape") { drag = null; arm = null; sel = -1; root.classList.remove("dragging"); draw(); }
    else if ((e.key === "Delete" || e.key === "Backspace") && p) { act.del(); draw(); }
    else if (step && p) { put({...p, x: p.x + step[0], y: p.y + step[1]}, sel); draw(); }
    else return;
    e.preventDefault();
  });
  window.BAY = {html, mount};
})();
