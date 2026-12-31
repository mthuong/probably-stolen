---
hoi: Khoang 6×8 ô, có 4 cục sạc PowerBloc thì xếp pin thế nào để sạc nhiều và nhanh nhất?
nhom: Máy và module
ngay: 2026-12-31
hinh: powerbloc, energy-cell, energy-cell-mk-ii, recharger, npc/dr-jackson
sodo: xep-sac-pin
src: w:machines/powerbloc, w:items/powerbloc, w:machines/recharger, w:energy-cells
---
**Xếp 4 PowerBloc cách nhau đúng một khe pin: vừa 16 pin, tổng 48 kJ mỗi đêm, kín cả 48 ô** `[tự tính]`. Đã thử hết mọi cách đặt 4 cục trong khoang 6×8, không cách nào hơn 48 kJ nếu chỉ tính kề cạnh.

Mỗi PowerBloc cho **mỗi** pin kề nó 2 kJ, không chia ra, và nhiều cục cộng dồn. Nên pin chạm 2 cục được 4 kJ.

`S` là cục sạc, `4` và `2` là số kJ pin nhận mỗi đêm. Chỉ 4 pin ở cột 1–2 và 4–5 của hàng 1 và 8 nằm ngang, các pin khác dựng đứng.

| Hàng | Cột 1 | Cột 2 | Cột 3 | Cột 4 | Cột 5 | Cột 6 |
|---|---|---|---|---|---|---|
| 1 | 2 | 2 | **4** | 2 | 2 | 2 |
| 2 | S | S | **4** | S | S | 2 |
| 3 | S | S | **4** | S | S | 2 |
| 4 | **4** | **4** | **4** | **4** | **4** | 2 |
| 5 | **4** | **4** | **4** | **4** | **4** | 2 |
| 6 | S | S | **4** | S | S | 2 |
| 7 | S | S | **4** | S | S | 2 |
| 8 | 2 | 2 | **4** | 2 | 2 | 2 |

- **8 chỗ 4 kJ:** để pin cần dùng trước. Energy Cell cạn đầy sau 25 đêm, Energy Cell (Mk. II) sau 63 đêm `[tự tính]`.
- **8 chỗ 2 kJ:** để pin dự trữ. Pin đầy thì đổi ra ngay, đừng để chiếm chỗ.
- **Điều kiện:** trả tiền điện mỗi đêm và không bị mất điện.
- **Tăng gấp đôi:** nâng cấp mạng Commercial Grade Power Supply Unit, cách xếp này thành 96 kJ mỗi đêm.

**Muốn hơn nữa thì dùng Recharger:** 4 pin bên trong, mỗi pin 3 kJ. Khoang này vừa 6 máy, tức 24 pin và 72 kJ mỗi đêm, tốn 900 cr `[tự tính]`. PowerBloc không sạc được pin nằm trong Recharger.

**Chưa rõ:** wiki chỉ ghi "kề", không nói chạm chéo góc có tính không. Cách xếp trên không dựa vào chạm chéo.
