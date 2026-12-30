// Máy tính cân đo hóa chất, gắn vào bài có cùng tên file. Phần tính không đụng tới trang, chạy được bằng node để kiểm tra.
(() => {
  const BOTTLE = 250, DRY = 300, BIG = 2000;  // ml: Mini Alcohol Bottle, Evaporator mỗi đêm, chai lớn
  const up = n => Math.max(0, Math.ceil(n - 1e-9));
  // Cồn không bị tiêu hao, nên chia nguyên liệu làm nhiều lần đun (parts) thì chỉ cần cồn cho một phần.
  // Chai cồn có lẫn nước nên phải đổ nhiều hơn lượng cồn cần.
  function pourOf(pure, strength) {
    const pour = up(pure / (strength / 100)), bottles = up(pour / BOTTLE);
    return {pure, pour, bottles, packs: up(bottles / 2), nights: up(pour / DRY)};
  }
  // Tỷ lệ 3 cồn : 4 Coffee Bean Mush.
  function alcohol({ml, mush = 56, strength = 70, parts = 1}) {
    const r = pourOf(ml / parts * mush / 100 * 3 / 4, strength);
    return {...r, total: ml + r.pour, room: Math.floor(r.bottles * BOTTLE * strength / 100 * 4 / 3 / (mush / 100) * parts + 1e-9)};
  }
  // 5 cồn : 1 bã nấm, được một nửa thành tinh chất. Tinh chất : Chất Khử : Lipobond = 4 : 4 : 1, khoảng 60% thành Nomore, 4 ml mỗi ống.
  function nomore({mush, strength = 70, parts = 1, extract = 0}) {
    const e = extract || mush / 2, out = e * 0.6;
    return {...pourOf(mush / parts * 5, strength), extract: e, reducing: e, lipobond: e / 4, out, shots: Math.floor(out / 4 + 1e-9)};
  }
  // 40 Organic Waste : 1 Mineral : 2 Catalytic Culture, một phần tư thành Saltpeter. Trong bình có sẵn bao nhiêu thì trừ ra.
  function saltpeter({waste, mineral = 0, culture = 0, total = 0}) {
    const tablets = up(Math.max(0, waste / 40 - mineral) / 15), add = Math.max(0, waste / 20 - culture);
    return {needMineral: waste / 40, tablets, needCulture: waste / 20, culture: add, bottles: up(add / BOTTLE),
      total: Math.max(total, waste + mineral + culture) + tablets * 15 + add, out: waste / 4, debris: waste * 3 / 4};
  }
  // Phân nhỏ, vừa, lớn có 10, 20, 40 ml Organic Waste. Blender hao bớt tùy số Chemical Equipment Module.
  const LOSS = [35, 20, 10, 5, 0];
  function grind({small = 0, mid = 0, large = 0, mods = 0}) {
    const raw = small * 10 + mid * 20 + large * 40, waste = raw * (100 - LOSS[mods]) / 100;
    return {raw, waste, debris: waste / 10};
  }
  // Saltpeter sau khi lọc: Evaporator chỉ làm bay nước, chất khác còn lại thì lẫn vào.
  const dry = ({salt, water = 0, other = 0}) => ({nights: up(water / DRY), left: salt + other, purity: salt + other ? salt / (salt + other) * 100 : 0});
  // Gunpowder: 15 Saltpeter : 3 Than : 2 Lưu huỳnh, ép 50 ml mỗi lần. Than bằng một nửa Plant Matter.
  function powder({salt}) {
    const total = salt * 20 / 15;
    return {coal: salt * 3 / 15, plant: salt * 6 / 15, sulfur: salt * 2 / 15, total, presses: Math.floor(total / 50 + 1e-9)};
  }
  if (typeof module !== "undefined") { module.exports = {alcohol, nomore, saltpeter, grind, dry, powder}; return; }

  const num = n => n.toLocaleString("vi", {maximumFractionDigits: 1});
  const STRENGTH = ["strength", "Độ cồn", "%, Mini Alcohol Bottle là 70", 1, 100, 70];
  const bottles = r => `Cần <b>${r.bottles} chai</b> Mini Alcohol Bottle, tức ${r.packs} gói Chemical Supplies (Common).`;
  const tooBig = n => n > BIG ? `<p class="bad">Quá ${num(BIG)} ml, một chai lớn không chứa hết. Hãy chia ra nhiều chai.</p>` : "";
  const TOOLS = {
    "ca-phe": {
      title: "Tính lượng cồn cần đổ",
      fields: [
        ["ml", "Cà phê đã xay trong chai", "ml, đọc trên tooltip, trước khi đổ cồn", 0, 20000, 384],
        ["mush", "Coffee Bean Mush chiếm", "%, cà phê vừa xay xong là 56", 1, 100, 56], STRENGTH,
        ["parts", "Chia làm mấy lần đun", "đổ cồn một lần, cà phê chia đều", 1, 20, 1],
      ],
      out(v) {
        if (!v.ml) return "<p>Nhập số ml cà phê đã xay để tính.</p>";
        const r = alcohol(v);
        return `<p class="big"><strong>${num(r.pour)} ml</strong> từ chai cồn</p>
          <ul>${v.parts > 1 ? `<li>Đổ cồn một lần, rồi mỗi lần thêm ${num(v.ml / v.parts)} ml cà phê. Hết bã mới đổ phần tiếp.</li>` : ""}<li>Trong đó có ${num(r.pure)} ml cồn, còn lại là nước.</li>
          <li>${bottles(r)} ${r.bottles} chai đủ cho tối đa ${num(r.room)} ml.</li>
          <li>Đổ xong chai có ${num(r.total)} ml. Evaporator cần ít nhất ${r.nights} đêm để làm khô.</li></ul>${tooBig(r.total)}`;
      },
    },
    "nomore": {
      title: "Tính công thức cân đo",
      fields: [
        ["mush", "Bã Nấm Mộng", "ml, đọc trên máy phân tích", 0, 20000, 114], STRENGTH,
        ["parts", "Chia làm mấy lần đun", "đổ cồn một lần, bã nấm chia đều", 1, 20, 3],
        ["extract", "Tinh chất đo được", "ml, sau khi làm khô. Để 0 thì tự ước tính", 0, 20000, 0],
      ],
      out(v) {
        if (!v.mush && !v.extract) return "<p>Nhập số ml bã nấm hoặc tinh chất để tính.</p>";
        const r = nomore(v), about = v.extract ? "" : "khoảng ";
        return `<p class="big"><strong>${about}${num(r.shots)} ống</strong> Nomore Injector</p>
          <ul>${v.mush ? `<li><b>Chiết xuất:</b> đổ ${num(r.pour)} ml từ chai cồn${v.parts > 1 ? ` một lần, rồi mỗi lần thêm ${num(v.mush / v.parts)} ml bã nấm` : ""}. ${bottles(r)}</li>
          <li><b>Làm khô:</b> Evaporator ít nhất ${r.nights} đêm.</li>` : ""}
          <li><b>Phản ứng:</b> ${about}${num(r.extract)} ml tinh chất + <b>${num(r.reducing)} ml</b> Reducing Agent + <b>${num(r.lipobond)} ml</b> Lipobond Agent.</li>
          <li><b>Ép:</b> khoảng ${num(r.out)} ml Nomore, 4 ml mỗi ống.</li></ul>${tooBig(v.mush + r.pour)}`;
      },
    },
  };
  const brew = {
    title: "Bước 2. Ủ: tính lượng chất cần thêm",
    next: v => ({salt: saltpeter(v).out}),
    fields: [
      ["waste", "Rác thải hữu cơ", "ml, đọc trên AquaScan. 1,32 L là 1320", 0, 50000, 1323],
      ["mineral", "Khoáng chất đang có", "ml, không có thì để 0", 0, 50000, 15],
      ["culture", "Men xúc tác đang có", "ml, chưa đổ thì để 0", 0, 50000, 0],
      ["total", "Tổng đang có trong bình", "ml, dòng Tổng thể tích trên máy đo. Để 0 thì chỉ cộng 3 ô trên", 0, 50000, 0],
      ["cap", "Bình chứa được tối đa", "ml, chai lớn 2000, Water Pitcher 3000", 1, 50000, 2000],
    ],
    out(v) {
      if (!v.waste) return "<p>Nhập số ml rác thải hữu cơ để tính.</p>";
      const r = saltpeter(v), sum = v.waste + v.mineral + v.culture, over = r.total - v.cap;
      // Máy đo làm tròn tới 0,01 L nên cho lệch 10 ml.
      const wrong = v.total && v.total + 10 < sum ? `<p class="bad">Tổng đang có (${num(v.total)} ml) nhỏ hơn các chất cộng lại (${num(sum)} ml). Hãy xem lại: ô đầu là riêng rác thải hữu cơ, không phải cả bình.</p>` : "";
      return `<p class="big"><strong>${num(r.tablets)} viên + ${num(r.culture)} ml men</strong></p>
        <ul><li><b>Hydroponic Nutrient Tablet:</b> ${r.tablets ? `${num(r.tablets)} viên, mỗi viên 15 ml Mineral` : "không cần thêm"}. Phản ứng cần ${num(r.needMineral)} ml, đang có ${num(v.mineral)} ml.</li>
        <li><b>Bottle of Catalytic Culture:</b> ${r.bottles ? `${num(r.culture)} ml, lấy từ ${num(r.bottles)} chai` : "không cần thêm"}.</li>
        <li><b>Sau khi thêm:</b> ${v.total ? "" : "ít nhất "}${num(r.total)} ml trong bình ${num(v.cap)} ml${over > 0 ? "" : `, còn trống ${num(-over)} ml`}.${v.total ? "" : " Chưa tính nước, vi khuẩn, cặn, vì chưa nhập tổng đang có."}</li>
        <li><b>Được:</b> khoảng ${num(r.out)} ml Saltpeter, bằng ${num(r.out / 150)} chai 150 ml. Thêm ${num(r.debris)} ml cặn phải lọc.</li></ul>
        ${wrong}${over > 0 ? `<p class="bad">Tràn ${num(over)} ml. ${v.cap < 3000 && r.total <= 3000 ? "Đổ sang Water Pitcher 3 L chưa gắn lõi lọc, hoặc chia" : "Hãy chia"} đều ra ${up(r.total / v.cap)} bình rồi tính lại từng bình.</p>` : ""}`;
    },
  };
  // Mỗi bước ứng với một ô "bước" trong sơ đồ, đúng thứ tự. next() điền kết quả sang bước sau.
  TOOLS["phan-dong-vat"] = {start: 1, steps: [
    {
      title: "Bước 1. Xay: được bao nhiêu rác hữu cơ",
      next: v => ({waste: grind(v).waste}),
      fields: [
        ["small", "Animal Feces (Small)", "bãi, chuột dưới 600 g", 0, 9999, 10],
        ["mid", "Animal Feces", "bãi, chuột 600 g đến dưới 1 kg", 0, 9999, 0],
        ["large", "Animal Feces (Large)", "bãi, chuột từ 1 kg", 0, 9999, 0],
        ["mods", "Chemical Equipment Module", "số module gắn vào Blender, 0–4", 0, 4, 0],
      ],
      out(v) {
        const r = grind(v);
        if (!r.raw) return "<p>Nhập số bãi phân để tính.</p>";
        return `<p class="big"><strong>${num(r.waste)} ml</strong> rác hữu cơ</p>
          <ul><li><b>Trước khi xay:</b> ${num(r.raw)} ml Organic Waste. Blender làm hao ${LOSS[v.mods]}%.</li>
          <li><b>Lẫn thêm:</b> khoảng ${num(r.debris)} ml cặn không tan và một ít vi khuẩn.</li>
          <li><b>Ủ xong được:</b> khoảng ${num(r.waste / 4)} ml Saltpeter.</li></ul>`;
      },
    },
    brew,
    {
      title: "Bước 3. Lọc sạch: làm khô mấy đêm",
      next: v => ({salt: v.salt}),
      fields: [
        ["salt", "Saltpeter trong bình", "ml, đọc trên máy đo sau khi ủ", 0, 50000, 331],
        ["water", "Nước trong bình", "ml", 0, 50000, 284],
        ["other", "Chất khác còn sót", "ml, đo lại sau khi lọc và chiếu đèn. Sạch hết thì để 0", 0, 50000, 0],
      ],
      out(v) {
        if (!v.salt) return "<p>Nhập số ml Saltpeter để tính.</p>";
        const r = dry(v);
        return `<p class="big"><strong>${r.nights ? `${num(r.nights)} đêm` : "Không cần"}</strong> Evaporator</p>
          <ul><li><b>Thứ tự:</b> rót qua Water Filter, chiếu UV Lamp, rồi mới bỏ vào Evaporator.</li>
          <li><b>Làm bay:</b> ${num(v.water)} ml nước, mỗi đêm tối đa ${DRY} ml.</li>
          <li><b>Còn lại:</b> ${num(r.left)} ml, trong đó ${num(r.purity)}% là Saltpeter.</li></ul>
          <p class="dim">Wiki không ghi Saltpeter có lọt qua lõi lọc không, và men chết rồi có bay hơi không. Hãy lọc thử một ít trước.</p>`;
      },
    },
    {
      title: "Bước 4. Thành phẩm: pha Gunpowder",
      fields: [["salt", "Saltpeter đã khô", "ml", 0, 50000, 331]],
      out(v) {
        if (!v.salt) return "<p>Nhập số ml Saltpeter để tính.</p>";
        const r = powder(v);
        return `<p class="big"><strong>${num(r.coal)} ml than + ${num(r.sulfur)} ml lưu huỳnh</strong></p>
          <ul><li><b>Than:</b> nung ${num(r.plant)} ml Plant Matter đã khô.</li>
          <li><b>Bottle of Sulfur:</b> ${num(up(r.sulfur / BOTTLE))} chai 250 ml là đủ.</li>
          <li><b>Pha được:</b> ${num(r.total)} ml Gunpowder. Chem Finisher ép ${num(r.presses)} lần, mỗi lần 50 ml${r.total - r.presses * 50 > 0.05 ? `, dư ${num(r.total - r.presses * 50)} ml` : ""}.</li></ul>
          <p>Cách nung than và ép: xem <a href="#/hoi/thuoc-sung">bài thuốc súng</a>.</p>`;
      },
    },
  ]};
  const WHOLE = ["parts", "small", "mid", "large", "mods"];  // ô chỉ nhận số nguyên
  const form = (t, v) => `<h2>${t.title}</h2><div class="box"><div>${t.fields.map(([k, name, sub, min, max]) =>
    `<label><span>${name}<small>${sub}</small></span><input type="number" inputmode="decimal" min="${min}" max="${max}" value="${v[k]}" data-k="${k}"></label>`).join("")}</div>
    <div class="answer res" aria-live="polite"></div></div>`;
  const html = () => '<section id="tool"></section>';
  function mount(main, id, decorate) {
    const root = main.querySelector("#tool"), steps = TOOLS[id].steps || [TOOLS[id]];
    const vals = steps.map(t => Object.fromEntries(t.fields.map(f => [f[0], f[5]]))), edited = steps.map(() => new Set());
    let cur = TOOLS[id].start || 0;
    const draw = () => {
      const res = root.querySelector(".res");
      res.innerHTML = steps[cur].out(vals[cur]) + (steps[cur].next ? '<p class="dim">Kết quả tự điền sang bước sau, trừ ô bạn đã tự sửa.</p>' : ""); decorate(res);
    };
    // Điền kết quả sang các bước sau, không đè lên ô người dùng đã sửa.
    const carry = n => {
      if (!steps[n].next || !steps[n + 1]) return;
      for (const [k, x] of Object.entries(steps[n].next(vals[n]))) if (!edited[n + 1].has(k)) vals[n + 1][k] = Math.round(x * 10) / 10;
      carry(n + 1);
    };
    root.addEventListener("input", e => {
      const k = e.target.dataset.k, f = steps[cur].fields.find(x => x[0] === k);
      if (!f) return;
      vals[cur][k] = Math.max(f[3], Math.min(f[4], +e.target.value || 0)); edited[cur].add(k);
      if (WHOLE.includes(k)) vals[cur][k] = Math.floor(vals[cur][k]);
      carry(cur); draw();
    });
    const cards = steps.length > 1 ? [...main.querySelectorAll(".flow .step")] : [];
    const pick = n => {
      cur = n; root.innerHTML = form(steps[n], vals[n]); draw();
      cards.forEach((c, i) => { c.classList.toggle("on", i === n); c.querySelector(".pick").setAttribute("aria-pressed", i === n); });
    };
    if (cards.length) {
      cards[0].parentElement.after(root);
      main.querySelector(".flow>.dim").append(" Bấm vào một bước để mở form tính của bước đó.");
      cards.forEach((c, n) => {
        const h = c.querySelector("h3"), b = Object.assign(document.createElement("button"), {type: "button", className: "pick"});
        b.append(...h.childNodes, Object.assign(document.createElement("small"), {textContent: "Nhập số"})); h.append(b);
        c.addEventListener("click", e => { if (e.target.closest("a")) return; pick(n); root.scrollIntoView({block: "nearest"}); });
      });
    }
    pick(cur);
  }
  window.CALC = {has: id => Object.hasOwn(TOOLS, id), html, mount};
})();
