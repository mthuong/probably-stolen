// Máy tính lượng cồn để đun Coffee Bean Mush. Phần tính không đụng tới trang, chạy được bằng node để kiểm tra.
(() => {
  const BOTTLE = 250, DRY = 300, BIG = 2000;  // ml: Mini Alcohol Bottle, Evaporator mỗi đêm, chai lớn
  const up = n => Math.ceil(n - 1e-9);
  // Cồn không bị tiêu hao, nên chia cà phê làm nhiều lần đun (parts) thì chỉ cần cồn cho một phần.
  // Tỷ lệ 3 cồn : 4 Coffee Bean Mush. Chai cồn có lẫn nước nên phải đổ nhiều hơn lượng cồn cần.
  function alcohol({ml, mush = 56, strength = 70, parts = 1}) {
    const pure = ml / parts * mush / 100 * 3 / 4, pour = up(pure / (strength / 100)), bottles = up(pour / BOTTLE);
    return {pure, pour, bottles, packs: up(bottles / 2), total: ml + pour, nights: up(pour / DRY), room: Math.floor(bottles * BOTTLE * strength / 100 * 4 / 3 / (mush / 100) * parts + 1e-9)};
  }
  if (typeof module !== "undefined") { module.exports = {alcohol}; return; }

  const FIELDS = [
    ["ml", "Cà phê đã xay trong chai", "ml, đọc trên tooltip, trước khi đổ cồn", 0, 20000, 384],
    ["mush", "Coffee Bean Mush chiếm", "%, cà phê vừa xay xong là 56", 1, 100, 56],
    ["strength", "Độ cồn", "%, Mini Alcohol Bottle là 70", 1, 100, 70],
    ["parts", "Chia làm mấy lần đun", "đổ cồn một lần, cà phê chia đều", 1, 20, 1],
  ];
  const num = n => n.toLocaleString("vi", {maximumFractionDigits: 1});
  const read = root => Object.fromEntries(FIELDS.map(([k, , , min, max]) => [k, Math.max(min, Math.min(max, +root.querySelector(`[data-k=${k}]`).value || 0))]));
  function out(v) {
    if (!v.ml) return "<p>Nhập số ml cà phê đã xay để tính.</p>";
    v.parts = Math.floor(v.parts);
    const r = alcohol(v);
    return `<p class="big"><strong>${num(r.pour)} ml</strong> từ chai cồn</p>
      <ul>${v.parts > 1 ? `<li>Đổ cồn một lần, rồi mỗi lần thêm ${num(v.ml / v.parts)} ml cà phê. Hết bã mới đổ phần tiếp.</li>` : ""}<li>Trong đó có ${num(r.pure)} ml cồn, còn lại là nước.</li>
      <li>Cần <b>${r.bottles} chai</b> Mini Alcohol Bottle, tức ${r.packs} gói Chemical Supplies (Common). ${r.bottles} chai đủ cho tối đa ${num(r.room)} ml.</li>
      <li>Đổ xong chai có ${num(r.total)} ml. Evaporator cần ít nhất ${r.nights} đêm để làm khô.</li></ul>
      ${r.total > BIG ? `<p class="bad">Quá ${num(BIG)} ml, một chai lớn không chứa hết. Hãy chia ra nhiều chai.</p>` : ""}`;
  }
  const html = () => `<section id="coffee"><h2>Tính lượng cồn cần đổ</h2><div class="box"><div>${FIELDS.map(([k, name, sub, min, max, v]) =>
    `<label><span>${name}<small>${sub}</small></span><input type="number" inputmode="decimal" min="${min}" max="${max}" value="${v}" data-k="${k}"></label>`).join("")}</div>
    <div class="answer res" aria-live="polite"></div></div></section>`;
  function mount(main, decorate) {
    const root = main.querySelector("#coffee"), res = root.querySelector(".res");
    const draw = () => { res.innerHTML = out(read(root)); decorate(res); };
    root.addEventListener("input", draw); draw();
  }
  window.COFFEE = {html, mount};
})();
