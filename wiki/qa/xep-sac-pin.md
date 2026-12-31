---
hoi: Xếp PowerBloc, pin và máy trong khoang đặt máy thế nào để sạc nhiều và nhanh nhất?
nhom: Máy và module
ngay: 2026-12-31
hinh: powerbloc, energy-cell, energy-cell-mk-ii, recharger, hydroponic-system, 3d-printer, npc/dr-jackson
sodo: xep-sac-pin
src: w:machines/powerbloc, w:machines/recharger, w:energy-cells, w:storage-bays, w:machines
---
**Có máy chạy mỗi đêm thì chèn PowerBloc giữa các máy và lấp pin vào khe, đừng gom vào một khoang chỉ có pin.** Mỗi PowerBloc sạc tối đa 16 kJ mỗi đêm, và xếp đúng cách thì khoang có máy cũng đạt mức đó `[tự tính]`. Thử cách xếp của bạn ở [trang Xếp khoang](#/xep-khoang), trang tự cộng số điện.

Mỗi PowerBloc cho **từng** pin và **từng** máy kề nó 2 kJ, không chia ra, nhiều cục cộng dồn. Nó cỡ 2×2 nên có 8 chỗ kề cạnh, chạm đủ 8 món là hết sức.

| Cách xếp | Số PowerBloc | Vào pin | Vào máy | Tổng mỗi đêm |
|---|---|---|---|---|
| Khoang 6×8, chỉ pin | 4 | 48 kJ | 0 | 48 kJ |
| Khoang mở rộng 11×14, chỉ pin | 4 | 64 kJ | 0 | 64 kJ |
| Hai khoang có máy, xếp chưa khéo | 2 + 2 | 30 kJ | 24 kJ | 54 kJ |
| Hai khoang có máy, đã đổi chỗ | 2 + 2 | 32 kJ | 32 kJ | **64 kJ** |

**Cách xếp khoang có máy:**

1. Chừa một dải cao 2 ô giữa hai hàng máy.
2. Mỗi hàng xếp máy rộng 4, 4 rồi 3 ô. Máy 3×4 như Hydroponic System thì xoay ngang.
3. Đặt PowerBloc đúng chỗ giáp nhau của hai máy, ở cột 4–5 và 8–9. Mỗi cục chạm 4 máy.
4. Ba khe còn lại, mỗi khe 2 pin nằm ngang. Pin ở khe giữa chạm 2 cục nên được 4 kJ.

**Không muốn tự tính:** bấm "Đặt PowerBloc tối ưu" ở [trang Xếp khoang](#/xep-khoang). Trang tìm chỗ đặt cục sạc trước, máy giữ nguyên. Dời máy mà được thêm điện thì trang đưa ra thành lựa chọn riêng.

**Nên cho kề PowerBloc:** máy chạy hằng đêm, vì điện vào thẳng máy và bạn đỡ phải thay pin. Fridge chỉ tốn 2 kJ, kề 1 cục là đủ dùng mãi `[tự tính]`. Animal Cage không dùng điện nên đặt kề là phí chỗ.

**Khoang 6×8 chỉ có pin:** 16 pin là kín, xem mẫu trong trang Xếp khoang. Đã thử hết mọi cách đặt 4 cục, không cách nào hơn 48 kJ nếu chỉ tính kề cạnh `[tự tính]`. Muốn hơn thì thay bằng 6 Recharger: 24 pin, 72 kJ mỗi đêm, tốn 900 cr. PowerBloc không sạc pin nằm trong Recharger.

**Điều kiện:** trả tiền điện mỗi đêm và không bị mất điện. Nâng cấp mạng Commercial Grade Power Supply Unit làm mọi số trên gấp đôi.

**Chưa rõ:** wiki chỉ ghi "kề", không nói chạm chéo góc có tính không. Wiki cũng không nói máy đang đầy pin hoặc gắn Current Converter thì sao.
