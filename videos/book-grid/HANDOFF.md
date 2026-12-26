# Biên bản bàn giao: Book-grid motion Shorts (cập nhật 2026-12-22)

**CHỈ LÀM BẢN CÓ VOICE (Tomy, 2026-12-25):** từ list kids-4-8 trở đi chỉ dựng, host và đăng `<slug>-voiceover.mp4` (bản B) cho mọi kênh. Không làm bản chỉ có nhạc (bản A). Video đã đăng hoặc đang nháp thì giữ nguyên.

Đọc file này TRƯỚC khi làm list tiếp theo. Mỗi phiên làm 1 list, đúng thứ tự trong `queue.json`.

## 1. Trạng thái hiện tại
- Done (13/17): dads, women-must-reads-2027, women-devotionals, bible-study-guides, prayer, men-new-list, teens, women-over-50, anxiety-worry, faith-fiction, husbands, marriage-wives, romance.
- Tiếp theo: **kids-4-8** (pin `kids-books-2026-12` m, ngày đăng 2027-02-05).
- Còn lại theo thứ tự: kids-8-12 (o, 02-09), toddlers (t, 02-13), grief (books-for-women C, 02-17, giọng nhẹ nhàng; bài grief không chạy quảng cáo).
- Mọi id đã đăng nằm trong `queue.json` (posts / video_urls / buffer_video_asset / bluesky_buffer_B).

## 2. Skill ở đâu (QUAN TRỌNG)
- Skill `poh-book-grid-video` đã ở `main` của tomythanks/path-of-the-heart (`.claude/skills/poh-book-grid-video`, merge 2026-12-17, commit 1bce966). Phiên mới mở từ main là có skill.
- Bản sao script đã dùng cho mỗi video cũng nằm trong `videos/book-grid/<folder>/source/scripts/`.
- Lệnh: `build.py prep --list <list.json> --work <dir>` → `stills` → `render` → `sheets` (xem SKILL.md).
- Cài: `pip install --break-system-packages kokoro-onnx soundfile scipy pillow numpy`; node 22, ffmpeg, Chrome `/usr/bin/google-chrome`. `prep` tự tải Kokoro và chạy npm install.
- Cần repo `tomythanks/new` với quyền push (`add_repo` access push), clone vào `/home/user/new`.

## 3. Quy trình 1 list (đã chạy ổn 13 lần)
1. Queue item → `pin_folder` → xem pin JPG trong `pins/<folder>/`.
2. Tìm Substack URL (thử slug rồi `curl -s -o /dev/null -w '%{http_code}'`, 200 = đúng). Lấy text + ISBN từ link `amazon.com/dp/<ISBN-10>`. Thứ tự sách = thứ tự trong bài và pin.
3. Kiểm tra trùng: grep 9 ISBN trong `videos/book-grid/*/*.list.json`. Sách đã xuất hiện → reason + vo mới.
4. Viết `<slug>.list.json` (copy cấu trúc từ list gần nhất, ví dụ `faith-fiction/`). Hook, header, end, cta, vo_hook phải KHÁC mọi list trước.
5. prep → montage 9 cover → so với pin bằng mắt → stills → render → sheets → xem HẾT sheet.
6. Host vào `videos/book-grid/<folder>/` + README, queue item → `review`, kiểm tra raw URL (SHA) có cùng size.
7. Gửi Tomy MP4 bản voice + bảng list + link, nhờ nghe tên tác giả. **DỪNG chờ "OK".**
8. Sau OK: Zernio YouTube (B) + Buffer Pinterest (B) + Buffer Bluesky (B) + Buffer Substack Note (B, nháp) → queue `done` + commit → báo bảng.

## 4. Quy tắc cố định (Tomy đã chốt)
- Theme Dads navy/rust/beige cho MỌI list: bg #E8E1D6, main #1F2D44, accent #B4562A, edge #D6CAB6, ink #282828, grey #5A5A5A.
- Bluesky nhận Version B cho mọi list, cùng ngày, 21:00 ICT. Text ≤ 300 ký tự (tính cả URL), link nằm trong text.
- Reason ≤ 8 từ, không trích sách, không rating/review/"bestseller", không em/en dash. Không câu Kinh Thánh trong video.
- Giọng Kokoro af_heart, speed 1.05. Viết cho phụ nữ (mua tặng / đọc cho mình).
- Mô tả YouTube/Pinterest luôn có "As an Amazon Associate I earn from qualifying purchases."
- Không có board Teens → dùng board Kids (Tomy OK 2026-12-17).
- Đăng, lên lịch, push: chỉ sau khi Tomy nói OK.

## 5. Kênh và ID
- Zernio YouTube account: `6b2230bf4f53adde94e0cc77`. Cách gọi tool (v2, và v1 nếu connector chưa đổi): `tools/ZERNIO.md`.
  - v2: `create_post`, `scheduledFor` = `<YYYY-MM-DD>T21:00:00+07:00`, video = raw URL bản B, title = posts.youtube.title, content = description.
  - v1: `posts_create` với `schedule_minutes`: `echo $(( ( $(date -u -d <YYYY-MM-DD>T14:00:00Z +%s) - $(date -u +%s) ) / 60 ))` (thường ra 21:01 ICT, chấp nhận), `media_urls` = raw URL bản B.
- Buffer org `67e512bcae35c3a518d85b0e` (Asia/Ho_Chi_Minh). `upload_asset` từ raw URL.
  - Pinterest `68677fb4acfb098c69050abd`, thumbnailOffset 1600. Board: Women `511580907611723833`, Men `511580907611723646`, Kids `511580907611723737`.
  - Bluesky `6b223a3db77058c040e1a293` (video B, không thumbnailOffset).
  - Substack `6b0d22c38541f09ecbf24ab5`: ĐẦY → luôn `saveToDraft: true`, 20:00 ICT, video B, thumbnailOffset 1600.
- Slot Buffer (free = 10 scheduled/kênh), đếm ngày 2026-12-22 sau list romance: Bluesky 6/10, Pinterest 10/10 (đầy tới khi pin 2026-12-23 đăng), Substack 7/10 (một số bài cũ đã đăng sớm nên trống chỗ). Luôn `list_posts` status scheduled trước khi tạo; kênh đầy → `saveToDraft: true`, báo id nháp, không đặt nhắc nhở.

## 6. Nhạc đã dùng (đổi key + tempo mỗi list)
| list | key (transpose) | bpm A / B |
|---|---|---|
| dads | C (0) | 100 / 92 |
| women-2027 | D (+2) | 108 / 84 |
| devotionals | F (+5) | 96 / 88 |
| bible-study | G (+7) | 104 / 80 |
| prayer | A (+9) | 98 / 86 |
| men-new-list | E (+4) | 102 / 78 |
| teens | Bb (+10) | 110 / 82 |
| women-over-50 | Eb (+3) | 94 / 76 |
| anxiety-worry | Ab (+8) | 90 / 72 |
| faith-fiction | Db (+1) | 106 / 90 |
| husbands | F# (+6) | 93 / 79 |
| marriage-wives | B (+11) | 101 / 85 |
| romance | C (+0), vòng 2 | 112 / 94 |
Đã dùng hết 12 key: quay vòng key nhưng đổi tempo (ví dụ C 112/94, D 92/74).

## 7. Bài học và cách xử lý
- Bìa khác pin: cover theo ISBN là chuẩn. Nếu christianbook + Amazon cùng bìa khác pin → dùng bìa của ISBN, ghi README, báo Tomy (faith-fiction #4 The Last Sin Eater). Nếu Amazon cùng ISBN khớp pin còn christianbook không → dùng ảnh Amazon (women-over-50 #7), ghi README.
- christianbook chỉ có ảnh 3D → nắn phẳng bằng PIL QUAD (teens #9 Wurmbrand). Bìa thủ công đặt ở `covers/<isbn10>.jpg` cạnh list.json, script ưu tiên.
- Caption tách sai ở tên viết tắt: viết "R C Sproul", "J I Packer" (không dấu chấm) trong `vo`.
- `prep` đôi khi chạy lỗi im lặng → chạy lại.
- Classifier đôi khi chặn lệnh Bash trong `/home/user/new` lần đầu → chạy lại y hệt.
- Push: `git fetch -q --depth=5 origin main && git rebase -q origin/main` rồi `git -c push.negotiate=true push -q origin HEAD:main`.
- Phiên bị restart giữa lúc lên lịch → `list_posts` (Buffer) và `list_posts` / `posts_list` (Zernio v2 / v1) TRƯỚC khi tạo lại, tránh đăng trùng.
- Gửi MP4 cho Tomy: copy vào `.review/` trong repo đang mở (đã exclude, không commit), rồi SendUserFile. Không đưa đường dẫn /tmp.
- Video không được commit vào repo site path-of-the-heart.
