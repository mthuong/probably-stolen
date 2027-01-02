# Tra cứu game Probably Stolen

Project gồm ghi chú tra cứu và một trang wiki tĩnh. Người dùng đang chơi **Probably Stolen** (bản tiếng Việt) và hỏi về vật phẩm, máy, NPC, quest, thường kèm ảnh chụp màn hình. Việc của Agent là tra cứu và trả lời.

## Đọc gì trước

1. [game-notes.md](game-notes.md): những gì đã tra, kèm bảng tên Việt–Anh. Tìm ở đây trước khi lên web.
2. [icons.md](icons.md): danh sách hình đã tải sẵn trong `icons/`.
3. `wiki/qa/*.md`: từng câu hỏi đã trả lời, kèm sơ đồ trong `wiki/diagrams/`. Câu đã có thì trả lời theo đó.

Các file này là ghi chú tra cứu, không phải nguồn gốc. Nếu ảnh trong game khác với ghi chú thì tin game, rồi sửa lại ghi chú.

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

- **Kiểu vẽ mặc định là bảng công thức**, người dùng đã chọn kiểu này. Áp dụng cho pha chế, chế tạo và mọi câu có nguyên liệu ra thành phẩm:
  - Nền kem, tiêu đề to là kết luận, dưới là một dòng quy tắc chung (ví dụ "Luôn dùng nước từ 99%").
  - Mỗi công thức một hàng ngang. Mỗi món một thẻ: hình to ở giữa, tên in đậm bên dưới. Giữa các thẻ là dấu +, trước thành phẩm là mũi tên.
  - Thẻ cuối là thành phẩm, ghi kèm hạng và điểm hoặc giá. Xếp công thức tốt nhất lên đầu, thêm hàng cho trường hợp thiếu nguyên liệu.
  - Ít chữ, không viết đoạn văn trong ảnh.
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

## Trang wiki

`wiki/wine.js` là máy tính pha rượu (`#/pha-ruou`). Phần tính nằm ở đầu file và chạy được bằng node. Tab "Công thức theo hạng" tự sinh từ `recipes()`, không viết tay. Hình quả soi kính ở `icons/nho/`, không nằm trong `icons.md`.

`wiki/tools.js` là form tính theo từng bước, gắn vào bài có cùng tên file (`ca-phe`, `nomore`, `phan-dong-vat`, `thuoc-sung`). Mỗi hàng có số thứ tự trong sơ đồ (`1. Xay`) ứng với một form, đúng thứ tự. Thêm hay bớt hàng có số thì sửa `TOOLS` cho khớp, không thì trang báo lỗi. Bước xay của `thuoc-sung` chọn nguyên liệu bằng hình, số ml mỗi loại nằm ở `FUEL`; đo được số mới trong game thì sửa ở đó. Phần tính ở đầu file, chạy được bằng node.

`wiki/bay.js` là trang xếp thử khoang đặt máy (`#/xep-khoang`): kéo thả PowerBloc, pin, máy và cộng số kJ sạc mỗi đêm. Thêm máy thì thêm vào `TYPES` (cỡ ô, kJ mỗi đêm), cách xếp mẫu nằm ở `PRESETS`. `filler()` thêm PowerBloc, Recharger và pin cho kín chỗ trống, `optimizer()` chỉ xếp lại món đang có, `tile()` xếp pin quanh cục sạc. Phần tính ở đầu file, chạy được bằng node.

`index.html` là trang tra cứu, đọc `wiki/data.js`. **Đừng sửa `data.js` bằng tay**, nó được sinh ra từ `wiki/qa/`, `wiki/items-info.md`, `wiki/items-detail.md`, `game-notes.md` và `icons.md`.

**Món nào nhắc tới trong bài cũng phải có icon ngay trong câu và tooltip khi rê chuột** (công dụng, giá, cỡ, nơi bán). Trang tự làm việc này dựa vào tên, nên:

- Mỗi món trong `icons.md` phải có một dòng trong `wiki/items-info.md`. `build.py` báo lỗi nếu thiếu.
- **Tên hiện trên trang: tiếng Anh ở trên, tiếng Việt nhỏ ở dưới** (người dùng đã chọn, vì trong game có món để nguyên tiếng Anh, có món đã dịch). Tên Việt lấy từ cột "Tên Việt", để `-` nếu chưa biết, đừng tự dịch. Trong câu văn thì viết tên Anh, lần nhắc đầu kèm tên Việt trong ngoặc. Áp dụng cho cả các chất, ví dụ Dream Cap Mush (Bã Nấm Mộng).
- Viết đúng tên tiếng Anh hoặc một tên trong cột "Tên khác". Gọi món bằng tên mới thì thêm tên đó vào cột này.
- Cột "Nhóm" quyết định món nằm ở mục nào trên trang Vật phẩm. Nhóm phải có trong `ITEM_GROUPS` của `tools/build.py`.
- Trang của từng món hiện nội dung trong `wiki/items-detail.md` (cách lấy, dùng để, lưu ý), rồi tự gom các đoạn trong bài và ghi chú có nhắc tới món đó. Thêm món mới thì viết luôn một mục ở đây. `build.py` báo lỗi nếu món không có mục và cũng chưa bài nào nhắc tới.
- Nhắc món chưa có hình thì tải hình và thêm vào cả hai file.

**Viết bài ngắn:** chỉ giữ kết luận, các bước làm và một bảng. Thông tin của từng món để tooltip lo.

Trả lời xong một câu mới thì:

1. Thêm `wiki/qa/<ten-khong-dau>.md` theo mẫu các file có sẵn. Hỏi tiếp cùng chủ đề thì sửa file cũ, không tạo file mới.
   - `hoi`, `nhom`, `ngay`, `src` là bắt buộc. `nhom` phải nằm trong `GROUPS` của `tools/build.py`.
   - `hinh`: tên file trong `icons/items/`, nhân vật thì thêm `npc/` phía trước. Hình đầu tiên là hình đại diện.
   - `sodo`: tên file trong `wiki/diagrams/`, không có đuôi. Có thể là sơ đồ chữ `.md` (ưu tiên) hoặc ảnh `.png` cũ. `ghichu_sodo` để đính chính chỗ sai trong sơ đồ.
   - `src`: ngăn cách bằng dấu phẩy, `w:` thay cho `https://wikily.gg/probably-stolen/`.
2. Viết sơ đồ `wiki/diagrams/<ten>.md`, **không chép PNG vào trang**. Trang tự vẽ bằng icon thật, rê chuột vào là có tooltip. PNG chỉ để hiện trong chat.
   - `# Tiêu đề`: dòng đầu, nên là kết luận.
   - `## màu: Tên hàng`: một hàng ngang. Màu là `xanh` (nên), `vàng` (cẩn thận), `đỏ` (đừng), `lam` (thông tin). Viết `## lam, bước: 1. Xay` thì các bước liền nhau xếp cạnh nhau.
   - `- ten-file-icon | chú thích ngắn | tên thay thế`: một món, hai phần sau bỏ được. Bỏ tên thay thế thì trang tự hiện tên Anh và tên Việt của món. Cần tên khác (chất lấy từ món đó) thì viết `Tên Anh; Tên Việt`, ví dụ `Dream Cap Mush; Bã Nấm Mộng`. Nhân vật thêm `npc/`. Món chưa có hình viết `- ? Tên món | chú thích`.
   - Bảng số có hình (ví dụ `trait-module`): viết các dòng `| ... |` trong một hàng `##`. Dòng đầu là tên cột, các dòng sau bắt đầu bằng tên file icon. Ô viết `số; chú thích nhỏ; hình`, hình là tên file trong `icons/module/` (hình từng dạng module, không nằm trong `icons.md`), nhiều hình thì cách nhau bằng dấu cách. Thêm `*` phía trước để tô nổi, `-` là không có.
   - `->`, `+`, `hoặc`: đặt riêng một dòng giữa hai món. Hàng không có món nào thì chỉ hiện chữ. `> câu`: lời giải thích của hàng, viết được `[tự tính]`, `[đoán]` như trong bài. Chú thích bắt đầu bằng `[tự chế]` thì hiện nhãn xanh "tự chế được"; trong bài viết `` `[tự chế]` ``.
3. Chạy `python3 tools/build.py`. Script báo lỗi nếu thiếu hình, thiếu sơ đồ hoặc `icons.md` lệch với file trên đĩa.

Xem thử: `python3 -m http.server 8765 --bind 127.0.0.1` rồi mở `http://localhost:8765/`.

Đừng đưa ảnh chụp màn hình, đường dẫn trên máy hay thông tin cá nhân của người dùng vào các file này.
