// Máy tính cân đo hóa chất, gắn vào bài có cùng tên file. Phần tính không đụng tới trang, chạy được bằng node để kiểm tra.
(() => {
  const BOTTLE = 250, DRY = 300, BIG = 2000;  // ml: Mini Alcohol Bottle, Evaporator mỗi đêm, chai lớn
  const up = n => Math.ceil(n - 1e-9);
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
  if (typeof module !== "undefined") { module.exports = {alcohol, nomore}; return; }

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
  const html = id => `<section id="tool"><h2>${TOOLS[id].title}</h2><div class="box"><div>${TOOLS[id].fields.map(([k, name, sub, min, max, v]) =>
    `<label><span>${name}<small>${sub}</small></span><input type="number" inputmode="decimal" min="${min}" max="${max}" value="${v}" data-k="${k}"></label>`).join("")}</div>
    <div class="answer res" aria-live="polite"></div></div></section>`;
  function mount(main, id, decorate) {
    const root = main.querySelector("#tool"), res = root.querySelector(".res"), {fields, out} = TOOLS[id];
    const draw = () => {
      const v = Object.fromEntries(fields.map(([k, , , min, max]) => [k, Math.max(min, Math.min(max, +root.querySelector(`[data-k=${k}]`).value || 0))]));
      v.parts = Math.floor(v.parts);
      res.innerHTML = out(v); decorate(res);
    };
    root.addEventListener("input", draw); draw();
  }
  window.CALC = {has: id => Object.hasOwn(TOOLS, id), html, mount};
})();
