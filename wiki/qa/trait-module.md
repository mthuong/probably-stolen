---
hoi: Trait nào tốt cho module đỏ, xanh, vàng?
nhom: Máy và module
ngay: 2026-12-24
hinh: module-programmer, performance-module, overclock-module, efficiency-module, eco-module, quality-module, refinement-module, node-medium, npc/dr-jackson
sodo: trait-module
src: w:modules/random-effects, w:modules/random-modules, w:module-calculator, w:modules, w:items/module-programmer, w:items/efficiency-module
---
**Premium tốt cho cả ba màu. Vàng còn hợp Negative Feedback và Learning Algorithm.** Wiki chỉ ghi tác dụng, phần xếp hạng là `[tự tính]`.

| Trait | Tác dụng | Đỏ | Xanh | Vàng |
|---|---|---|---|---|
| Premium | chỉ số ×1,2 | rất tốt | rất tốt | rất tốt |
| Learning Algorithm | từ 0, mỗi lần chạy +1, tối đa gấp đôi gốc | tốt | tốt | rất tốt |
| Negative Feedback | ×1,25, nhận 25% chỉ số âm của module kề bên | tốt | tạm | rất tốt |
| Top Mount | +20% khi chạm mép trên khay | tốt | tốt | tốt |
| Side Mount | +20% khi chạm mép trái khay | tốt | tốt | tốt |
| Receiver | +10% mỗi Node kề bên | tạm | tạm | tạm |
| Degrading | ×2, mỗi lần chạy trừ 1 | tạm | tạm | tránh |
| Overcharged | ×2, mỗi lần chạy 10% hỏng | tránh | tránh | tránh |
| Inferior | chỉ số ×0,8 | tránh | tránh | tránh |

- **Đỏ** là Performance Module và Overclock Module, **xanh** là Efficiency Module và Eco Module, **vàng** là Quality Module và Refinement Module.
- **Ghép 2 trait:** đỏ và xanh lấy Premium + Top Mount hoặc Side Mount. Vàng lấy Premium + Negative Feedback; máy chạy mỗi đêm thì Learning Algorithm + Top Mount hoặc Side Mount.

**Learning Algorithm học được tối đa bao nhiêu:** gấp đôi chỉ số gốc của từng cỡ `[tự tính]`. Cỡ nào ứng với hình nào là `[đoán]`.

| Module | 3 ô (×0,75) | 4 ô (×1) | 5 ô (×1,25) | 6 ô (×1,25) |
|---|---|---|---|---|
| Performance Module, tốc độ | +24% | +32% | không có | không có |
| Overclock Module, tốc độ | không có | +72% | +90% | +90% |
| Efficiency Module, tiết kiệm điện | +24% | +32% | không có | không có |
| Eco Module, tiết kiệm điện | không có | +64% | +80% | +80% |
| Quality Module, chất lượng | +12% | +16% | không có | không có |
| Refinement Module, chất lượng | không có | +50% | +62% | +62% |

- **Mấy lần chạy thì đầy:** mỗi lần chạy +1, nên đúng bằng con số trong bảng. Refinement Module 4 ô cần 50 lần. Từ nửa số đó trở đi là hơn module cùng cỡ không có trait.
- **5 ô lợi hơn 6 ô:** chỉ số như nhau mà tốn ít chỗ hơn.
- **Thêm Top Mount hoặc Side Mount** được +20% nữa: Refinement Module 5 ô từ 62% lên khoảng 75% `[tự tính]`.
- **Chỉ chỉ số dương mới học.** Wiki không ghi phần âm của Overclock, Eco, Refinement có đổi theo cỡ không.
- **Số ô là `[đoán]`:** wiki chỉ ghi hệ số theo hình: C ×0,75; chuẩn 2×2, L và T ×1; S và H ×1,25. Mình coi C là 3 ô, S và H là 5 và 6 ô. Module của bạn ghi khác thì lấy chỉ số gốc trên tooltip nhân 2.

**Ghép và tránh**

- **Không đi cùng nhau:** Learning Algorithm với Premium, Inferior, Negative Feedback, Degrading, Overcharged; Premium với Inferior.
- **Vì sao vàng hợp Negative Feedback:** không module nào trừ Quality. Xanh thì ngại đứng cạnh Overclock Module và Neural Core Module vì bị lây chỉ số tốn điện.
- **Ưu tiên đổi trait cho module nâng cao** (Overclock, Eco, Refinement), vì cùng 1 charge mà cộng được nhiều hơn.
- **Đừng dồn quá nhiều xanh:** mức điện thấp nhất là 1, qua 100% Efficiency là thừa.

**Chưa rõ:** Premium, Negative Feedback có nhân luôn chỉ số âm của chính module không (chắc là có `[đoán]`), và Top Mount với Side Mount có nằm chung một module được không. Wiki cũng không ghi "gấp đôi gốc" tính trước hay sau hệ số hình dạng; bảng trên tính sau.
