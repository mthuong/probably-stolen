# Tra cứu game Probably Stolen

Project này không có code. Người dùng đang chơi **Probably Stolen** (bản tiếng Việt) và hỏi về vật phẩm, máy, NPC, quest, thường kèm ảnh chụp màn hình. Việc của Agent là tra cứu và trả lời.

## Đọc gì trước

1. [game-notes.md](game-notes.md): những gì đã tra, kèm bảng tên Việt–Anh. Tìm ở đây trước khi lên web.
2. [icons.md](icons.md): danh sách hình đã tải sẵn trong `icons/`.

Hai file này là ghi chú tra cứu, không phải nguồn gốc. Nếu ảnh trong game khác với ghi chú thì tin game, rồi sửa lại ghi chú.

## Cách trả lời

- Trả lời bằng tiếng Việt, ngay trong chat. **Không tạo Artifact.**
- Câu đầu tiên là kết luận (được / không, chọn cái nào), sau đó mới tới lý do và số liệu.
- **Nhắc tới món nào thì phải có hình món đó**: vật phẩm, máy, module, nguyên liệu, NPC. Không chỉ món được hỏi. Món không có hình thì để ô "chưa có hình" và nói rõ.
- Ghi tên Việt kèm tên Anh ở lần nhắc đầu, vì wiki chỉ có tên Anh.
- Tách rõ ba loại: nguồn ghi, tự tính, và đoán. Nguồn mâu thuẫn thì nói ra.
- Cuối câu trả lời có link nguồn.
- Người dùng gửi ảnh thì đọc kỹ tooltip trước: số lần dùng còn lại, chữ "(Chưa sở hữu)", ô nào đang chứa gì. Phóng to ảnh nếu cần. Đừng đoán món chỉ qua icon, vì nhiều icon rất giống nhau (từng nhầm hạt nấm mộng ảo với hạt Nutrifruit, và bộ chuyển đổi điện với pin).

## Cách hiện hình

Vẽ một ảnh PNG bằng PIL vào thư mục scratchpad, rồi mở ảnh bằng tool Read. Dev Hub (extension VS Code) sẽ hiện ảnh trong chat. Ảnh markdown trỏ tới link https không hiện được.

- Font có dấu tiếng Việt: `/System/Library/Fonts/Supplemental/Arial.ttf` và `Arial Bold.ttf`.
- Font này thiếu ký tự ✓ ✗ ★ và số trong vòng tròn. Hãy vẽ bằng hình hoặc viết chữ.
- **Lấy hình trong `icons/items/` và `icons/npc/` trước.** Thiếu mới lên wiki tải, tải xong thì lưu vào đó và thêm vào `icons.md`.
- Icon nhỏ (16–64 px), phóng to bằng `Image.NEAREST`. Chân dung có viền trống rộng, cắt bằng `getbbox()` trước khi phóng to.
- Xem lại ảnh trước khi trả lời: chữ có bị đè, bị cắt hay ra ô vuông không.

## Nguồn tra cứu

| Nguồn | Dùng cho |
|---|---|
| `wikily.gg/probably-stolen/...` | Nguồn chính. Các mục: `items/`, `machines/`, `plants/`, `modules`, `storylines/`, `customers/`, `manuals-and-guides/`, `water-grades-and-purification`, `wine`, `chemistry`, `gun-mods`, `dumping-ground`, `nightly-services/`, `energy-cells` |
| `gamewith.ai/probably-stolen/en/...` | Nguồn phụ: `items/`, `customers/`, `perks/`, `network/`. Thiếu một số món |
| noobfeed.com, gameshorizon.com, allthings.how, whisperofthehouse.com, destructoid.com | Hướng dẫn quest và bài thử. Một số trang chặn đọc tự động |

- `curl` không đọc được trang HTML của wikily (Cloudflare chặn). Dùng tool WebFetch hoặc agent `web-fetch`, và xin luôn URL icon trong cùng lượt.
- Tải icon bằng `curl` với User-Agent trình duyệt, rồi chạy `file` để chắc đó là ảnh WebP chứ không phải trang HTML báo chặn.
  - `https://wikily.gg/api/media/...` và `https://media.wikily.gg/...` thường tải được.
  - `https://img.wikily.gg/unsafe/...` bị chặn.
  - `https://assets.gamewith.ai/probably-stolen/<build>/icons/items/image-NNNNN.webp`: lấy URL trên trang món đồ ở gamewith.
- Bị chặn thì dừng, đừng lặp lại hay tìm cách vượt Cloudflare. Dùng nguồn khác hoặc để ô trống.

## Cập nhật ghi chú

Tra được điều mới, hoặc người dùng xác nhận trong game, thì sửa thẳng vào `game-notes.md`. Ghi ngắn, đánh dấu `[đoán]` hoặc `[tự tính]` khi không phải nguồn ghi, và `[game]` khi đã thấy trong game.
