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
  function nomore({mush = 0, strength = 70, parts = 1, extract = 0}) {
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
  const FILTER = 200;  // ml cặn một Water Filter 400 độ bền giữ được, đo trong game: 589,65 còn 389,65 ml
  // Saltpeter sau khi lọc: đèn UV biến vi khuẩn thành nước, Evaporator chỉ làm bay nước, chất khác thì còn lẫn lại.
  const dry = ({salt, water = 0, microbes = 0, other = 0, debris = 0}) => ({filters: up(debris / FILTER), wet: water + microbes, nights: up((water + microbes) / DRY), left: salt + other, purity: salt + other ? salt / (salt + other) * 100 : 0});
  // Gunpowder: 15 Saltpeter : 3 Than : 2 Lưu huỳnh, ép 50 ml mỗi lần. Than bằng một nửa Plant Matter.
  function powder({salt}) {
    const total = salt * 20 / 15;
    return {coal: salt * 3 / 15, plant: salt * 6 / 15, sulfur: salt * 2 / 15, total, presses: Math.floor(total / 50 + 1e-9)};
  }
  // Nguyên liệu nấu than, ml nung được mỗi cái. Đo trong game: Nutrifruit cỡ thường 249,99 ml = 44,99 tinh bột và đường + 196,37 nước + chất khác.
  // Cỡ khác suy theo kcal (225 : 375 : 600 : 1.200). Dream Cap lấy ml bã trên wiki trừ 35% hao. each = 0 là chưa ai ghi.
  const FRUIT = 44.99, WET = 196.37 / FRUIT, FULL = 249.99 / FRUIT;
  const FUEL = [
    {id: "small-nutrifruit", name: "Small Nutrifruit", label: "Nhỏ", each: FRUIT * 0.6, price: 8, from: "guess"},
    {id: "nutrifruit", name: "Nutrifruit", label: "Thường", each: FRUIT, price: 12, from: "game"},
    {id: "large-nutrifruit", name: "Large Nutrifruit", label: "Lớn", each: FRUIT * 1.6, price: 18, from: "guess"},
    {id: "huge-nutrifruit", name: "Huge Nutrifruit", label: "Khổng lồ", each: FRUIT * 3.2, price: 32, from: "guess"},
    {id: "meal-cap", name: "Meal Cap", label: "Meal Cap", each: 0, price: 19, cap: true},
    {id: "dream-cap", name: "Dream Cap", label: "Dream Cap", cap: true, from: "wiki", sizes: [["Nhỏ", 19.2, 17], ["Thường", 29.3, 23], ["Lớn", 65.1, 31]]},
    {id: "nightmare-cap", name: "Nightmare Cap", label: "Nightmare Cap", each: 0, price: 26, cap: true},
  ];
  // Loại đang chọn. Số người dùng tự đo (mine) thay cho số có sẵn, nhớ riêng từng loại và cỡ.
  function fuel({kind, size = 1, mine = {}}) {
    const f = FUEL.find(x => x.id === kind), [label, mush, cost] = f.sizes ? f.sizes[size] : [], key = f.sizes ? `${kind}/${size}` : kind;
    const base = f.sizes ? mush * (100 - LOSS[0]) / 100 : f.each;
    return {...f, key, mush, size: label, price: cost || f.price, each: mine[key] ?? base, from: key in mine ? "mine" : f.from};
  }
  // Số cái cần xay để đủ than, làm tròn lên.
  function fruits({coal, each}) {
    const count = up(coal * 2 / each);
    return {count, starch: count * each, coal: count * each / 2};
  }
  // Trộn 15 : 3 : 2 theo chất nào thiếu nhất, phần dư để lại.
  function blend({salt, coal, sulfur}) {
    const part = Math.min(salt / 15, coal / 3, sulfur / 2);
    return {salt: part * 15, coal: part * 3, sulfur: part * 2, total: part * 20};
  }
  // Cà phê vừa xay: 10% mỗi thứ Caffeine, Protein, chất béo, cặn và 4% nước. Đun thì 75% bã thành Caffeine. Lipobond bằng 1/8 chất béo.
  const coffee = ({ml, mush = 56}) => ({mush: ml * mush / 100, part: ml / 10, water: ml * 0.04, lipobond: ml / 80, caff: ml / 10 + ml * mush / 100 * 0.75});
  // Mỗi Dream Cap có 29,3 ml bã trước khi trừ phần Blender làm hao.
  const caps = ({caps: n, mods = 0}) => n * 29.3 * (100 - LOSS[mods]) / 100;
  // Chem Finisher thêm tạp chất tùy số module. Hàng khô còn lẫn tối đa 0,1 ml nước, cồn. Hạng quyết định giá.
  const DIRT = [12, 6, 3, 1, 0], GRADE = [[99, 135], [90, 85], [80, 40], [60, 0], [45, -45], [30, -75], [0, -95]];
  function press({main, other = 0, mods = 0, dose, price}) {
    const total = main + other, purity = total ? main / (total + 0.1) * (100 - DIRT[mods]) : 0, bonus = GRADE.find(g => purity >= g[0])[1];
    const count = Math.floor(total / dose + 1e-9), each = price * (100 + bonus) / 100;
    return {count, left: total - count * dose, purity, bonus, each, money: count * each};
  }
  if (typeof module !== "undefined") { module.exports = {alcohol, nomore, saltpeter, grind, dry, powder, fruits, fuel, blend, coffee, caps, press}; return; }

  const num = n => n.toLocaleString("vi", {maximumFractionDigits: 1});
  const STRENGTH = ["strength", "Độ cồn", "%, Mini Alcohol Bottle là 70", 1, 100, 70];
  const bottles = r => `Cần <b>${r.bottles} chai</b> Mini Alcohol Bottle, tức ${r.packs} gói Chemical Supplies (Common).`;
  const tooBig = n => n > BIG ? `<p class="bad">Quá ${num(BIG)} ml, một chai lớn không chứa hết. Hãy chia ra nhiều chai.</p>` : "";
  const BLENDER = ["mods", "Chemical Equipment Module", "số module gắn vào Blender, 0–4", 0, 4, 0];
  const FINISHER = ["mods", "Chemical Equipment Module", "số module gắn vào Chem Finisher, 0–4", 0, 4, 0];
  const PARTS = (what, n) => ["parts", "Chia làm mấy lần đun", `đổ cồn một lần, ${what} chia đều`, 1, 20, n];
  const acid = n => n ? `<li><b>Bỏ Protein:</b> thêm từ từ ${num(n)} ml Acidic Solution, hết Protein thì dừng, rồi rót qua Water Filter lần nữa.</li>` : "";
  const pressed = (r, unit, dose, recipe) => `<p class="big"><strong>${num(r.count)} ${unit}</strong>, khoảng ${num(Math.round(r.money))} cr</p>
    <ul><li><b>Thiết lập máy:</b> bấm Configure, chọn ${recipe}, rồi bấm Output ${num(r.count)} lần.</li>
    <li><b>Độ tinh khiết:</b> khoảng ${Math.floor(r.purity)}%, ${r.bonus ? `giá ${r.bonus > 0 ? "+" : "−"}${Math.abs(r.bonus)}%` : "đúng giá"}, tức ${num(r.each)} cr mỗi ${unit}.</li>
    <li><b>Mỗi ${unit}:</b> ${dose} ml${r.left > 0.05 ? `, dư ${num(r.left)} ml` : ""}.</li></ul>`;
  // Mỗi bước ứng với một ô có số thứ tự trong sơ đồ, đúng thứ tự. next() điền kết quả sang bước sau.
  const TOOLS = {
    "ca-phe": {start: 1, steps: [
      {
        title: "Bước 1. Xay: trong cà phê xay có gì",
        next: v => ({ml: v.ml}),
        fields: [
          ["ml", "Cà phê đã xay trong chai", "ml, đọc trên tooltip", 0, 20000, 384],
          ["beans", "Số hạt đã xay", "để so với bán hạt. Không nhớ thì để 0", 0, 9999, 0],
        ],
        out(v) {
          if (!v.ml) return "<p>Nhập số ml cà phê đã xay để tính.</p>";
          const c = coffee(v), r = press({main: c.caff, dose: 5, price: 10}), sell = v.beans * 28;
          return `<p class="big"><strong>${num(c.mush)} ml</strong> bã cà phê</p>
            <ul><li><b>Có sẵn:</b> ${num(c.part)} ml Caffeine, và cũng chừng đó Protein, chất béo, cặn.</li>
            <li><b>Làm viên, lọc sạch hết:</b> khoảng ${num(r.count)} viên, ${num(Math.round(r.money))} cr khi máy không có module.</li>
            ${sell ? `<li><b>Bán ${num(v.beans)} hạt chưa xay:</b> ${num(sell)} cr, ${sell > r.money ? "lời hơn làm viên" : "ít hơn làm viên"}. Mỗi hạt ra ${num(v.ml / v.beans)} ml.</li>` : ""}</ul>`;
        },
      },
      {
        title: "Bước 2. Đun với cồn: đổ bao nhiêu",
        next(v) { const c = coffee(v), r = alcohol(v); return {caff: c.caff, liquid: r.pour + c.water, protein: c.part}; },
        fields: [
          ["ml", "Cà phê đã xay trong chai", "ml, đọc trên tooltip, trước khi đổ cồn", 0, 20000, 384],
          ["mush", "Coffee Bean Mush chiếm", "%, cà phê vừa xay xong là 56", 1, 100, 56], STRENGTH, PARTS("cà phê", 1),
        ],
        out(v) {
          if (!v.ml) return "<p>Nhập số ml cà phê đã xay để tính.</p>";
          const r = alcohol(v), c = coffee(v);
          return `<p class="big"><strong>${num(r.pour)} ml</strong> từ chai cồn</p>
            <ul><li><b>Trước khi đun:</b> thêm ${num(c.lipobond)} ml Lipobond Agent để làm vón chất béo.</li>
            ${v.parts > 1 ? `<li>Đổ cồn một lần, rồi mỗi lần thêm ${num(v.ml / v.parts)} ml cà phê. Hết bã mới đổ phần tiếp.</li>` : ""}<li>Trong đó có ${num(r.pure)} ml cồn, còn lại là nước.</li>
            <li>${bottles(r)} ${r.bottles} chai đủ cho tối đa ${num(r.room)} ml.</li>
            <li><b>Thiết lập Heating Plate:</b> chọn LOW, giữ 60–70 °C, gần 70 °C thì bấm OFF. Có 2 module thì đặt đích 70 °C.</li>
            <li><b>Đun xong:</b> chai có ${num(r.total)} ml, trong đó khoảng ${num(c.caff)} ml Caffeine.</li></ul>${tooBig(r.total)}`;
        },
      },
      {
        title: "Bước 3. Làm khô: lọc gì, mấy đêm",
        next: v => ({main: v.caff, other: v.protein + v.dirt}),
        fields: [
          ["caff", "Caffeine trong chai", "ml, đọc trên máy phân tích sau khi đun", 0, 20000, 199.7],
          ["liquid", "Cồn và nước", "ml, cộng cả hai", 0, 20000, 246.4],
          ["protein", "Protein còn lại", "ml, bỏ rồi thì để 0", 0, 20000, 38.4],
          ["dirt", "Cặn, chất béo, Plant Matter còn lại", "ml, lọc rồi thì để 0", 0, 20000, 0],
        ],
        out(v) {
          if (!v.caff) return "<p>Nhập số ml Caffeine để tính.</p>";
          const n = up(v.liquid / DRY);
          return `<p class="big"><strong>${n ? `${num(n)} đêm` : "Không cần"}</strong> Evaporator</p>
            <ul><li><b>Lọc trước:</b> rót qua Water Pitcher gắn Water Filter để bỏ cặn, chất béo và Plant Matter.</li>${acid(v.protein)}
            <li><b>Làm bay:</b> ${num(v.liquid)} ml cồn và nước, mỗi đêm tối đa ${DRY} ml. Còn tối đa 0,1 ml thì máy ép mới nhận.</li></ul>`;
        },
      },
      {
        title: "Bước 4. Ép viên: được bao nhiêu",
        fields: [
          ["main", "Caffeine đã khô", "ml", 0, 20000, 199.7],
          ["other", "Chất khác còn sót", "ml, bỏ hết Protein rồi thì để 0", 0, 20000, 38.4], FINISHER,
        ],
        out: v => v.main ? pressed(press({...v, dose: 5, price: 10}), "viên", 5, "Caffeine Pill") : "<p>Nhập số ml Caffeine để tính.</p>",
      },
    ]},
    "nomore": {start: 1, steps: [
      {
        title: "Bước 1. Xay nấm: được bao nhiêu Dream Cap Mush",
        next: v => ({mush: caps(v)}),
        fields: [["caps", "Dream Cap", "số cây nấm", 0, 9999, 6], BLENDER],
        out(v) {
          if (!v.caps) return "<p>Nhập số cây nấm để tính.</p>";
          const m = caps(v);
          return `<p class="big">khoảng <strong>${num(m)} ml</strong> Dream Cap Mush (Bã Nấm Mộng)</p>
            <ul><li><b>Blender làm hao:</b> ${LOSS[v.mods]}%.</li>
            <li><b>Cuối cùng được:</b> khoảng ${num(nomore({mush: m}).shots)} ống Nomore Injector.</li></ul>
            <p class="dim">Các bài thử được 14–20 ml mỗi cây khi không gắn module. Đo lại trên máy phân tích rồi sửa ở bước 2.</p>`;
        },
      },
      {
        title: "Bước 2. Chiết xuất: đổ bao nhiêu cồn",
        next(v) { const r = nomore(v); return {extract: r.extract, liquid: r.pour}; },
        fields: [["mush", "Dream Cap Mush<span class=\"vi\">Bã Nấm Mộng</span>", "ml, đọc trên máy phân tích", 0, 20000, 114], STRENGTH, PARTS("Dream Cap Mush", 3)],
        out(v) {
          if (!v.mush) return "<p>Nhập số ml Dream Cap Mush để tính.</p>";
          const r = nomore(v);
          return `<p class="big"><strong>${num(r.pour)} ml</strong> từ chai cồn</p>
            <ul>${v.parts > 1 ? `<li>Đổ cồn một lần, rồi mỗi lần thêm ${num(v.mush / v.parts)} ml Dream Cap Mush. Hết Mush mới đổ phần tiếp.</li>` : ""}
            <li>Trong đó có ${num(r.pure)} ml cồn, còn lại là nước.</li><li>${bottles(r)}</li>
            <li><b>Giữ khoảng 45 °C.</b> Được khoảng ${num(r.extract)} ml Dream Cap Extract (Tinh chất Nấm Mộng).</li></ul>${tooBig(v.mush + r.pour)}`;
        },
      },
      {
        title: "Bước 3. Lọc rồi làm khô: mấy đêm",
        next: v => ({extract: v.extract}),
        fields: [
          ["extract", "Dream Cap Extract<span class=\"vi\">Tinh chất Nấm Mộng trong chai</span>", "ml, đọc trên máy phân tích", 0, 20000, 57],
          ["liquid", "Cồn và nước", "ml, cộng cả hai", 0, 20000, 272],
          ["protein", "Protein còn lại", "ml, không có thì để 0", 0, 20000, 0],
        ],
        out(v) {
          if (!v.extract) return "<p>Nhập số ml Dream Cap Extract để tính.</p>";
          const n = up(v.liquid / DRY);
          return `<p class="big"><strong>${n ? `${num(n)} đêm` : "Không cần"}</strong> Evaporator</p>
            <ul><li><b>Lọc trước:</b> rót qua Water Pitcher gắn Kotton Fabric, rồi gắn Water Filter.</li>${acid(v.protein)}
            <li><b>Làm bay:</b> ${num(v.liquid)} ml cồn và nước, mỗi đêm tối đa ${DRY} ml.</li></ul>`;
        },
      },
      {
        title: "Bước 4. Phản ứng: thêm bao nhiêu",
        next: v => ({main: nomore(v).out}),
        fields: [["extract", "Dream Cap Extract<span class=\"vi\">Tinh chất Nấm Mộng đã khô</span>", "ml, đo lại sau bước 3", 0, 20000, 57]],
        out(v) {
          if (!v.extract) return "<p>Nhập số ml Dream Cap Extract để tính.</p>";
          const r = nomore(v);
          return `<p class="big"><strong>${num(r.reducing)} ml Reducing Agent + ${num(r.lipobond)} ml Lipobond Agent</strong></p>
            <ul><li><b>Cần:</b> ${num(up(r.reducing / 250))} chai Reducing Agent 250 ml, ${num(up(r.lipobond / 150))} chai Lipobond Agent 150 ml.</li>
            <li><b>Giữ khoảng 50 °C.</b> Từ 55 °C Lipobond bay hơi, từ 60 °C Dream Cap Extract hỏng.</li>
            <li><b>Được:</b> khoảng ${num(r.out)} ml Nomore, bằng 60% Dream Cap Extract.</li></ul>`;
        },
      },
      {
        title: "Bước 5. Lọc lại, làm khô, ép",
        fields: [
          ["main", "Nomore đã khô", "ml, đo sau khi lọc lại và làm bay Lipobond", 0, 20000, 34.2],
          ["other", "Chất khác còn sót", "ml, lọc sạch thì để 0", 0, 20000, 0], FINISHER,
        ],
        out: v => v.main ? pressed(press({...v, dose: 4, price: 50}), "ống", 4, "Nomore Injector") : "<p>Nhập số ml Nomore để tính.</p>",
      },
    ]},
  };
  const brew = {
    title: "Bước 2. Ủ: tính lượng chất cần thêm",
    next: v => ({salt: saltpeter(v).out, debris: v.waste * 0.85}),
    fields: [
      ["waste", "Rác thải hữu cơ", "ml, đọc trên AquaScan. 1,32 L là 1320", 0, 50000, 1323],
      ["mineral", "Khoáng chất đang có", "ml, không có thì để 0", 0, 50000, 15],
      ["culture", "Catalytic Culture đang có<span class=\"vi\">Nuôi Cấy Xúc Tác (men)</span>", "ml, chưa đổ thì để 0", 0, 50000, 0],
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
  TOOLS["phan-dong-vat"] = {start: 1, steps: [
    {
      title: "Bước 1. Xay: được bao nhiêu rác hữu cơ",
      next: v => ({waste: grind(v).waste}),
      fields: [
        ["small", "Animal Feces (Small)", "bãi, chuột dưới 600 g", 0, 9999, 10],
        ["mid", "Animal Feces", "bãi, chuột 600 g đến dưới 1 kg", 0, 9999, 0],
        ["large", "Animal Feces (Large)", "bãi, chuột từ 1 kg", 0, 9999, 0],
        BLENDER,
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
        ["salt", "Saltpeter<span class=\"vi\">Diêm Tiêu</span>", "ml, đọc trên máy đo sau khi ủ", 0, 50000, 331],
        ["water", "Nước", "ml", 0, 50000, 284],
        ["microbes", "Vi khuẩn / Vi sinh vật", "ml, đèn UV biến thành nước. Chiếu rồi thì để 0", 0, 50000, 245],
        ["debris", "Cặn không tan và khoáng chất", "ml, cộng cả hai, để tính số lõi lọc", 0, 50000, 1125],
        ["other", "Chất khác còn sót", "ml, không tính cặn, khoáng chất (lõi lọc giữ) và men (chiếu đèn là mất)", 0, 50000, 0],
      ],
      out(v) {
        if (!v.salt) return "<p>Nhập số ml Saltpeter để tính.</p>";
        const r = dry(v);
        return `<p class="big"><strong>${r.nights ? `${num(r.nights)} đêm` : "Không cần"}</strong> Evaporator</p>
          <ul><li><b>Khi nào làm:</b> hết dòng Rác thải hữu cơ thì làm ngay, không cần để thêm.</li>
          <li><b>Thứ tự:</b> chiếu UV Lamp lên chai, lọc qua Water Pitcher, rồi bỏ vào Evaporator.</li>
          ${r.filters ? `<li><b>Lọc:</b> gắn Kotton Fabric trước để giữ cặn không tan, rồi 1 Water Filter để giữ khoáng chất. Chỉ dùng Water Filter thì cần khoảng <b>${num(r.filters)} lõi</b>, mỗi lõi 400 độ bền giữ ${FILTER} ml.</li>` : ""}
          <li><b>Làm bay:</b> ${num(r.wet)} ml nước, mỗi đêm tối đa ${DRY} ml.</li>
          <li><b>Còn lại:</b> ${num(r.left)} ml, trong đó ${num(r.purity)}% là Saltpeter.</li></ul>
          <p class="dim">Kim loại nặng và tạp chất hóa học chỉ vài ml thì không cần lọc. Saltpeter lọt qua lõi, không hụt.</p>`;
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
  // Mang số Saltpeter từ bước 1 tới bước trộn. Chưa nhập thì bỏ qua để giữ số mặc định.
  const keep = v => v.salt ? {salt: v.salt} : {};
  TOOLS["thuoc-sung"] = {start: 1, steps: [
    {
      title: "Bước 1. Mua đồ: cần bao nhiêu than và lưu huỳnh",
      next: v => ({coal: powder(v).coal, ...keep(v)}),
      fields: [["salt", "Saltpeter đang có<span class=\"vi\">Diêm Tiêu</span>", "ml, đọc trên máy đo", 0, 50000, 298.1]],
      out(v) {
        if (!v.salt) return "<p>Nhập số ml Saltpeter để tính.</p>";
        const r = powder(v);
        return `<p class="big"><strong>${num(r.coal)} ml than + ${num(r.sulfur)} ml lưu huỳnh</strong></p>
          <ul><li><b>Than:</b> nung từ ${num(r.plant)} ml tinh bột, đường hoặc Plant Matter đã khô.</li>
          <li><b>Bottle of Sulfur:</b> ${num(up(r.sulfur / BOTTLE))} chai 250 ml.</li>
          <li><b>Pha được:</b> ${num(r.total)} ml, chưa tính tạp chất có sẵn trong chai. Mỗi lần ép dùng 50 ml.</li></ul>`;
      },
    },
    {
      title: "Bước 2. Xay: chọn loại, form tính số lượng",
      state: {kind: "nutrifruit", size: 1, mine: {}},
      next(v) {
        const f = fuel(v);
        if (!f.each) return keep(v);
        const r = fruits({coal: v.coal, each: f.each});
        return {water: f.cap ? 0 : r.starch * WET, starch: r.starch, ...keep(v)};
      },
      top(v) {
        const tile = x => {
          const f = fuel({...v, kind: x.id});
          return `<button type="button" class="fuel" data-set="kind:${x.id}" aria-pressed="${x.id === v.kind}"><img src="icons/items/${x.id}.webp" alt="" data-tip="${x.id}"><b>${x.label}</b><small>${f.each ? `${["guess", "wiki"].includes(f.from) ? "~" : ""}${num(f.each)} ml` : "chưa có số"}</small></button>`;
        };
        const set = (name, l) => `<div role="group" aria-label="${name}"><h3>${name}</h3><div class="fuels">${l.map(tile).join("")}</div></div>`;
        const f = fuel(v);
        return `<div class="kinds">${set("Nutrifruit", FUEL.filter(x => !x.cap))}${set("Nấm", FUEL.filter(x => x.cap))}</div>` +
          (f.sizes ? `<div class="sizes" role="group" aria-label="Cỡ nấm"><span>Cỡ nấm:</span>${f.sizes.map((s, n) => `<button type="button" data-set="size:${n}" aria-pressed="${n === v.size}">${s[0]}</button>`).join("")}</div>` : "");
      },
      choose(v, k, x) { v[k] = k === "size" ? +x : x; v.have = 0; },
      sync(v) { v.each = Math.round(fuel(v).each * 10) / 10; },
      edit(v, k) { if (k === "each") { const {key} = fuel(v); if (v.each) v.mine[key] = v.each; else delete v.mine[key]; } },
      fields: [
        ["coal", "Charcoal cần có<span class=\"vi\">Than</span>", "ml, lấy từ bước 1", 0, 50000, 59.6],
        ["each", "Mỗi cái nung được", "ml tinh bột + đường, nấm thì Plant Matter. Đo được số khác thì sửa ở đây", 0, 50000, 45],
        ["have", "Đã xay sẵn trong bình", "mấy quả hoặc cây cùng loại", 0, 9999, 0],
      ],
      out(v) {
        if (!v.coal) return "<p>Nhập số ml than cần có để tính.</p>";
        const f = fuel(v), unit = f.cap ? "cây" : "quả", img = id => `<img src="icons/items/${id}.webp" alt="" data-tip="${id}">`;
        const why = {
          guess: `Số ${num(f.each)} ml là <b>đoán</b> theo kcal, dựa trên quả cỡ thường đã đo. Xay thử 1 quả rồi sửa ô bên trái cho chắc.`,
          game: "Đo trong game. Gắn thêm hoặc tháo module trên Blender thì số này đổi, nên đo lại.",
          wiki: `Wiki ghi ${num(f.mush || 0)} ml bã mỗi cây. Số ở đây đã trừ ${LOSS[0]}% hao khi Blender không có module, và <b>đoán</b> là bã thành Plant Matter hết.`,
          mine: "Đang dùng số bạn tự đo. Xóa ô đó về 0 để lấy lại số có sẵn.",
        }[f.from];
        const nightmare = f.id === "nightmare-cap" ? '<p class="bad">Wiki không ghi bã Nightmare Cap có thành Plant Matter hay không, và đây là hàng cấm nặng. Nên dùng loại khác.</p>' : "";
        if (!f.each) return `<div class="need">${img(f.id)}<p class="big"><strong>Xay thử 1 ${unit}</strong><br>${f.name}</p></div>
          <p>Chưa nguồn nào ghi mỗi ${unit} ra bao nhiêu. Đo bằng AquaScan rồi nhập số ml vào ô "Mỗi cái nung được". Cần tổng cộng ${num(v.coal * 2)} ml.</p>${nightmare}`;
        const r = fruits({coal: v.coal, each: f.each}), more = Math.max(0, r.count - v.have), wet = r.starch * WET, spare = r.coal - v.coal;
        const node = (pic, name, sub) => `<li>${pic}<b>${name}</b><small>${sub}</small></li>`;
        return `<div class="need">${img(f.id)}<p class="big"><strong>${num(r.count)} ${unit}</strong><br>${f.name}${f.size ? ` cỡ ${f.size.toLowerCase()}` : ""}${v.have ? `, ${more ? `xay thêm <b>${num(more)}</b>` : "đã đủ"}` : ""}</p></div>
          <ol class="run">${node(img("blender"), "Xay", `${num(r.starch)} ml`)}${f.id === "dream-cap" ? node(img("heating-plate"), "Đun bã", "từ 50 °C") : ""}${node(img("evaporator"), "Làm khô", f.cap ? "nếu còn nước" : `${num(up(wet / DRY))} đêm`)}${node(img("heating-plate"), "Nung", "140 °C")}${node(img("charcoal"), "Than", `${num(r.coal)} ml`)}</ol>
          <dl class="sums"><div><dt>Than dư</dt><dd>${num(Math.max(0, spare))} ml</dd></div>${f.cap ? "" : `<div><dt>Bình phải chứa</dt><dd>${num(up(r.starch * FULL))} ml</dd></div>`}<div><dt>Giá gốc</dt><dd>${num(r.count * f.price)} cr</dd></div></dl>
          ${nightmare}<p class="dim">${why}</p>`;
      },
    },
    {
      title: "Bước 3. Làm khô: mấy đêm",
      next: v => ({starch: v.starch, ...keep(v)}),
      fields: [
        ["water", "Nước", "ml, đọc trên máy đo", 0, 50000, 589.1],
        ["starch", "Tinh bột, đường, Plant Matter", "ml, cộng lại", 0, 50000, 135],
        ["protein", "Protein", "ml, mỗi quả Nutrifruit có 5. Không muốn bỏ thì để 0", 0, 50000, 0],
      ],
      out(v) {
        const n = up(v.water / DRY);
        if (!v.water) return "<p>Nhập số ml nước để tính. Máy đo không có dòng Nước thì bỏ qua bước này.</p>";
        return `<p class="big"><strong>${num(n)} đêm</strong> Evaporator</p>
          <ul>${v.protein ? `<li><b>Bỏ Protein trước:</b> thêm từ từ ${num(v.protein)} ml Acidic Solution, hết Protein thì dừng, rồi rót qua Water Filter.</li>` : ""}
          <li><b>Làm bay:</b> ${num(v.water)} ml nước, mỗi đêm tối đa ${DRY} ml.</li>
          <li><b>Còn nước thì không ra than.</b> Đo lại trước khi nung.</li></ul>`;
      },
    },
    {
      title: "Bước 4. Nung: ra bao nhiêu than",
      next: v => ({coal: v.starch / 2, ...keep(v)}),
      fields: [["starch", "Tinh bột, đường, Plant Matter đã khô", "ml, cộng lại", 0, 50000, 135]],
      out: v => v.starch ? `<p class="big"><strong>${num(v.starch / 2)} ml</strong> than</p>
        <ul><li><b>Thiết lập Heating Plate:</b> gắn 2 Chemical Equipment Module, đặt 140 °C.</li>
        <li><b>Đủ cho:</b> ${num(v.starch / 2 * 5)} ml Saltpeter.</li></ul>` : "<p>Nhập số ml đã khô để tính.</p>",
    },
    {
      title: "Bước 5. Trộn: đổ mỗi thứ bao nhiêu",
      next: v => ({total: blend(v).total}),
      fields: [
        ["salt", "Saltpeter<span class=\"vi\">Diêm Tiêu</span>", "ml đang có", 0, 50000, 298.1],
        ["coal", "Charcoal<span class=\"vi\">Than</span>", "ml đang có", 0, 50000, 67.5],
        ["sulfur", "Sulfur<span class=\"vi\">Lưu huỳnh</span>", "ml đang có, 1 chai là 250", 0, 50000, 250],
      ],
      out(v) {
        const r = blend(v);
        if (!r.total) return "<p>Nhập đủ cả ba chất để tính. Thiếu một chất thì máy từ chối.</p>";
        const left = [["Saltpeter", v.salt - r.salt], ["than", v.coal - r.coal], ["lưu huỳnh", v.sulfur - r.sulfur]].filter(x => x[1] > 0.1);
        return `<p class="big"><strong>${num(r.salt)} ml Saltpeter + ${num(r.coal)} ml than + ${num(r.sulfur)} ml lưu huỳnh</strong></p>
          <ul><li><b>Được:</b> ${num(r.total)} ml.</li>
          ${left.length ? `<li><b>Để lại, đừng đổ hết:</b> ${left.map(x => `${num(x[1])} ml ${x[0]}`).join(", ")}.</li>` : ""}
          <li><b>Than còn lẫn tạp chất:</b> số ml phải đổ = ${num(r.coal)} ÷ % than trên máy đo. Ví dụ bình 72% than thì đổ ${num(r.coal / 0.72)} ml.</li></ul>`;
      },
    },
    {
      title: "Bước 6. Ép: được mấy lần",
      fields: [
        ["total", "Hỗn hợp ba chất", "ml, không tính tạp chất", 0, 50000, 397.5],
        ["other", "Tạp chất còn lẫn", "ml, cộng mọi chất khác", 0, 50000, 3.8],
      ],
      out(v) {
        if (!v.total) return "<p>Nhập số ml hỗn hợp để tính.</p>";
        const all = v.total + v.other, n = Math.floor(all / 50 + 1e-9), pure = v.total / all * 100;
        return `<p class="big"><strong>${num(n)} lần ép</strong>, mỗi lần 50 ml</p>
          <ul><li><b>Độ tinh khiết trước khi ép:</b> khoảng ${Math.floor(pure)}%.</li>
          <li><b>Được:</b> ${num(n * 10)}–${num(n * 60)} lần dùng, càng tinh khiết càng nhiều.</li></ul>
          ${pure < 45 ? '<p class="bad">Dưới 45%, máy sẽ từ chối.</p>' : ""}`;
      },
    },
  ]};
  const WHOLE = ["have", "parts", "small", "mid", "large", "mods", "beans", "caps"];  // ô chỉ nhận số nguyên
  const form = (t, v) => `<h2>${t.title}</h2><div class="box">${t.top ? `<div class="top">${t.top(v)}</div>` : ""}<div>${t.fields.map(([k, name, sub, min, max]) =>
    `<label><span>${name}<small>${sub}</small></span><input type="number" inputmode="decimal" min="${min}" max="${max}" value="${v[k]}" data-k="${k}"></label>`).join("")}</div>
    <div class="answer res" aria-live="polite"></div></div>`;
  const html = () => '<section id="tool"></section>';
  function mount(main, id, decorate) {
    const root = main.querySelector("#tool"), {steps, start} = TOOLS[id];
    const vals = steps.map(t => Object.fromEntries([...t.fields.map(f => [f[0], f[5]]), ...Object.entries(structuredClone(t.state || {}))])), edited = steps.map(() => new Set());
    let cur = start;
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
      if (steps[cur].edit) { steps[cur].edit(vals[cur], k); root.querySelector(".top").innerHTML = steps[cur].top(vals[cur]); }
      carry(cur); draw();
    });
    // Nút chọn bằng hình ở đầu form, data-set="tên:giá trị".
    root.addEventListener("click", e => {
      const b = e.target.closest("[data-set]");
      if (!b) return;
      const [k, x] = b.dataset.set.split(":"), t = steps[cur];
      t.choose(vals[cur], k, x); t.sync(vals[cur]); carry(cur);
      root.innerHTML = form(t, vals[cur]); draw(); root.querySelector(`[data-set="${b.dataset.set}"]`).focus({preventScroll: true});
    });
    // Các ô có số thứ tự trong sơ đồ, form mở ngay dưới ô được bấm (hoặc dưới cả hàng nếu các ô xếp cạnh nhau).
    const cards = [...main.querySelectorAll(".flow .lane")].filter(c => /^\d+\. /.test(c.querySelector("h3").textContent));
    if (cards.length !== steps.length) throw Error(`${id}: sơ đồ có ${cards.length} bước, form có ${steps.length}`);
    const pick = n => {
      const c = cards[n]; cur = n; (c.closest(".steps") || c).after(root);
      root.innerHTML = form(steps[n], vals[n]); draw();
      cards.forEach((x, i) => { x.classList.toggle("on", i === n); x.querySelector(".pick").setAttribute("aria-pressed", i === n); });
    };
    main.querySelector(".flow>.dim").append(" Bấm vào một bước để mở form tính của bước đó.");
    cards.forEach((c, n) => {
      const h = c.querySelector("h3"), b = Object.assign(document.createElement("button"), {type: "button", className: "pick"});
      b.append(...h.childNodes, Object.assign(document.createElement("small"), {textContent: "Nhập số"})); h.append(b);
      c.addEventListener("click", e => { if (e.target.closest("a")) return; pick(n); root.scrollIntoView({block: "nearest"}); });
    });
    pick(cur);
  }
  window.CALC = {has: id => Object.hasOwn(TOOLS, id), html, mount};
})();
