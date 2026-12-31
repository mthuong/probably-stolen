---
hoi: Làm sao giảm nhiệt độ cảnh báo của hạt giống?
nhom: Trồng trọt và gen
ngay: 2026-12-31
hinh: hydroreed-seed, dna-manipulator, dna-data-disk, hydroponic-system
sodo: nhiet-do-canh-bao-hat
src: w:plant-traits-and-genetics, w:plant-traits-and-genetics/rules, w:machines/dna-manipulator, w:plants/hydroreed
---
**Trồng hạt đó rồi thu hoạch, hạt mới có nhiệt bằng 0** và giữ nguyên mọi đặc tính. Wiki chỉ ghi đúng một cách này.

1. Lấy hạt ra khỏi DNA Manipulator, đem trồng trong Hydroponic System.
2. Thu hoạch, lấy hạt mới.
3. Muốn cài thêm đặc tính thì cài trên hạt mới.

**Nhiệt (Heat) là gì:** mỗi lần cài gen cộng thêm 2 + độ phức tạp của đặc tính, cài hỏng cũng cộng. Nó chỉ làm lần cài sau khó hơn. Không định cài thêm thì cứ để yên.

Hạt Sậy Nước phức tạp 6, nhiệt +5 `[game]`:

| | Hạt cũ | Hạt mới thu hoạch |
|---|---|---|
| Phức tạp + nhiệt | 6 + 5 = 11 | 6 + 0 = 6 |
| Tỉ lệ cài thành công `[tự tính]` | 40% | **65%** |
| Công máy phải làm `[tự tính]` | 64 | **44** |

Công thức: 95% trừ 5% cho mỗi điểm phức tạp và nhiệt, thấp nhất 5%. Công = 20 + 4 cho mỗi điểm.

**Phức tạp thì không về 0**, vì hạt mới chép lại đặc tính. Con số 6 là do Thanh Lọc Nước tăng từ bậc IV lên VI, mỗi bậc +3 `[tự tính]`.
