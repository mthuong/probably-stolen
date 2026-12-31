---
hoi: Xếp PowerBloc, pin và máy trong khoang đặt máy thế nào để sạc nhiều và nhanh nhất?
nhom: Máy và module
ngay: 2026-12-31
hinh: powerbloc, energy-cell, energy-cell-mk-ii, recharger, hydroponic-system, 3d-printer, electric-eel, npc/dr-jackson
sodo: xep-sac-pin
src: w:machines/powerbloc, w:machines/recharger, w:energy-cells, w:storage-bays, w:machines, w:aquaculture/sturgeon-and-eels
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

**Không muốn tự tính:** vào [trang Xếp khoang](#/xep-khoang), đặt các máy rồi bấm "Lấp kín tối ưu". Trang tự thêm PowerBloc, Recharger và pin cho kín chỗ trống, máy giữ nguyên. Chưa muốn mua thêm thì bấm "Chỉ xếp lại món đang có".

**Mua thêm PowerBloc tới mấy cục là đủ?** Tổng kJ mỗi đêm khi máy giữ nguyên chỗ và đủ pin để lấp kín `[tự tính]`:

| Số PowerBloc | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| Khoang 6×8, chỉ pin | 16 | 32 | 42 | 48 | 50 | **54** | 52 |
| Khoang mẫu có tủ lạnh | 16 | 30 | 42 | 52 | 56 | **60** | 60 |
| Khoang mẫu có bể cá | 16 | 28 | 32 | **36** | 28 | - | - |

Cục sạc chiếm chỗ của pin nên quá số in đậm là không lợi thêm. Hai cục đầu được 12 tới 16 kJ mỗi cục, mấy cục cuối chỉ thêm 2 tới 4 kJ mà vẫn tốn 200 cr.

**Chèn giữa máy hay gom vào khoang riêng?** Ví dụ có 6 PowerBloc `[tự tính]`:

| Cách đặt | Tổng mỗi đêm | Cần thêm |
|---|---|---|
| Chèn giữa máy ở hai khoang mẫu (4 + 2) | **80 kJ**, trong đó 32 kJ vào thẳng máy | không tốn khoang |
| Khoang riêng 6×8 | 54 kJ | 12 pin, tự thay pin |
| Khoang riêng 11×14 | 96 kJ | 34 pin, 1.200 cr tiền khoang, tự thay pin |

Chỉ nên gom riêng khi phần lớn máy nghỉ nhiều đêm: pin trong máy đầy rồi thì điện sạc vào máy có thể bị phí `[đoán]`.

**Khoang nhiều Máy Lọc Nước, ít chỗ trống:** dùng thêm Recharger. Nó chỉ chiếm 2×4 ô mà cho 12 kJ, trong khi PowerBloc cần chỗ cho pin quanh nó. Khoang mẫu có 8 máy lọc và 2 giàn thủy canh `[tự tính]`:

| Cách xếp, không dời máy | Tổng mỗi đêm |
|---|---|
| 1 Recharger, 2 PowerBloc, có Bottle Printer | 36 kJ |
| Bỏ cả Recharger và Bottle Printer, thành 4 PowerBloc | 40 kJ |
| Bỏ Bottle Printer, đặt Recharger thứ hai vào đó | **48 kJ** |

**Bể cá có lươn điện là nguồn sạc mạnh nhất, hãy đặt nó giữa khoang.** Mỗi Electric Eel trưởng thành sạc 3 kJ mỗi đêm cho bể và mọi pin, máy đặt cạnh bể, mất điện vẫn sạc. Bể 2 con thì mỗi món nhận đủ 6 kJ, không chia ra: thử một đêm, cả 4 pin rời cạnh bể đều tăng đúng 6 `[game]`. Mỗi chỗ chạm gấp 3 PowerBloc, và bể 4×3 có tới 14 chỗ kề, nên tối đa 84 kJ, bằng hơn 5 PowerBloc `[tự tính]`.

Khoang mẫu có bể 2 lươn, 2 PowerBloc, 7 pin `[tự tính]`:

| Cách xếp | Tổng mỗi đêm |
|---|---|
| Bể lươn nằm sát mép, PowerBloc kề luôn bể | 58 kJ |
| Không dời máy: dựng 4 pin dưới bể, PowerBloc dời sang phải | 62 kJ |
| Đưa bể lươn vào giữa, pin và máy vây quanh | **86 kJ** |

- Đừng cho PowerBloc kề bể lươn: bể chỉ dùng 5 kJ, lươn đã đủ, phần của PowerBloc bị phí.
- Lươn bị đói thì không sạc.

**Nên cho kề PowerBloc:** máy chạy hằng đêm, vì điện vào thẳng máy và bạn đỡ phải thay pin. Fridge chỉ tốn 2 kJ, kề 1 cục là đủ dùng mãi `[tự tính]`. Animal Cage không dùng điện nên đặt kề là phí chỗ.

**Khoang 6×8 chỉ có pin:** xem mẫu trong trang Xếp khoang. 4 PowerBloc được tối đa 48 kJ, 6 PowerBloc với 12 pin được 54 kJ `[tự tính]`. Muốn hơn thì thay bằng 6 Recharger: 24 pin, 72 kJ mỗi đêm, tốn 900 cr. PowerBloc không sạc pin nằm trong Recharger.

**Điều kiện:** trả tiền điện mỗi đêm và không bị mất điện. Nâng cấp mạng Commercial Grade Power Supply Unit làm mọi số trên gấp đôi.

**Chưa rõ:** wiki chỉ ghi "kề", không nói chạm chéo góc có tính không. Wiki cũng không nói máy đang đầy pin hoặc gắn Current Converter thì sao.
