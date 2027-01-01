---
hoi: Nước tinh khiết còn tạp chất hóa học và kim loại nặng, làm sao loại bỏ hết?
nhom: Nước
ngay: 2027-01-02
hinh: water-purifier, refinement-module, neural-core-module-uncapped, module-bay-expansion-kit, aquascan, water-filter, uv-lamp, water-purification-tablet, gutter-tilapia, overclock-module
sodo: loc-het-tap-chat
src: w:machines/water-purifier, w:machines/water-purifier/quality, w:machines/water-purifier/nights-to-clean, w:water-grades-and-purification, w:water-grades-and-purification/contaminants, w:modules
---
**Muốn hết hẳn thì Máy Lọc Nước phải đủ 200 Quality.** Nhưng nước đã lên hạng Pure thì không cần: giá vẫn 80 cr/L, và cây không bị hại khi mỗi chất từ 0,1% trở xuống.

**Vì sao còn sót:** máy bỏ tạp chất hóa học và kim loại nặng sau cùng, rồi dừng khi chạm giới hạn độ sạch.

| Quality | Dừng ở | Hai chất này còn tối đa |
|---|---|---|
| Không module | 99,01% | 0,99% |
| 50 | 99,65% | 0,35% |
| 100 | 99,91%, Pure | 0,09% |
| 200 | 100% | 0 `[tự tính]` |

**Hiệu năng (Performance) cao không thay được Quality.** Hiệu năng 310% chỉ làm máy lọc nhanh khoảng 4 lần khi nước đã từ 98% `[tự tính]`, vẫn dừng ở mức trong bảng. Muốn biết hết sạch được không thì nhìn dòng Chất lượng của máy.

**Cách đủ 200 Quality** `[tự tính]`:

- 2 Neural Core (Uncapped): 3.000 cr.
- 1 Neural Core (Uncapped), 4 Refinement Module và 1 Module Bay Expansion Kit: 2.050 cr.

Neural Core là hàng cấm. Chỉ dùng Refinement 2×2 thì tối đa 6 cái, được 150, máy vẫn dừng ở 99,91%. Từ 99,91% lên 100% chỉ mất thêm 1 đêm `[tự tính]`.

**Không bỏ hết được:** Water Purification Tablet chỉ đưa tạp chất hóa học xuống 0,7%. Gutter Tilapia đưa hóa chất xuống 0,16%, kim loại nặng xuống 0,25%. UV Lamp chỉ diệt vi sinh. Water Filter không có trong danh sách lọc hai chất này.
