# Englink site

Web học phát âm, tách thành **một khung + mỗi bài một thư mục hoàn chỉnh**. Khi cập nhật, chỉ thay đúng thư mục của bài đó.

## Cấu trúc

```
englink-site/
├─ index.html        ← khung: trang chủ + Bản đồ sách (50 ô), bấm ô để sang bài
├─ .nojekyll
├─ khung/            ← code dùng chung (giao diện, trình chiếu, trình phát audio, danh sách trang)
│  ├─ app.css  core.js  boot.js  extras.js
│  └─ pages.js       ← danh sách bài (ô nào bấm được)
├─ lesson-e/         ← Bài E: các phần mở đầu (index.html + ảnh của Bài E)
├─ test-a/           ← Test A: index.html, test-a.js, s1–s3.mp3
├─ unit-1/           ← Bài 1 · /iː/ sheep: index.html, unit-1.js, audio a5–a11, ảnh
├─ unit-2/           ← Bài 2 · /ɪ/ ship:   index.html, unit-2.js, audio a12–a18, ảnh
└─ unit-3/           ← Bài 3 · /e/ pen:    index.html, unit-3.js, audio a19–a25, ảnh
```

Mỗi thư mục bài chứa **tất cả** của bài đó (HTML, JS, audio, ảnh) để chung một chỗ, không chia thư mục con.

## Đưa lên GitHub Pages

1. Tạo repo mới trên GitHub, upload **toàn bộ nội dung** thư mục `englink-site` (giữ nguyên cấu trúc, nhớ cả file `.nojekyll`).
2. **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, thư mục `/ (root)` → Save.
3. Vài phút sau web chạy tại `https://<tên-github>.github.io/<tên-repo>/`.

## Cập nhật một bài

Chỉ thay thư mục của bài đó, ví dụ Bài 2: upload lại `unit-2/` (hoặc riêng `unit-2/unit-2.js`, audio, ảnh bị đổi). Các bài khác và khung không bị đụng tới. Nếu trình duyệt vẫn hiện bản cũ, bấm Ctrl/Cmd + Shift + R.

## Thêm bài mới (ví dụ Bài 4)

1. Copy thư mục `unit-3/` → `unit-4/`, xóa audio và ảnh cũ trong đó.
2. Trong `unit-4/index.html`: sửa `<title>`, `id:"u3"` → `id:"u4"`, `unit-3.js` → `unit-4.js`. Đổi tên `unit-3.js` thành `unit-4.js` và viết nội dung Bài 4 (audio và ảnh để cùng thư mục, đường dẫn chỉ là tên file, ví dụ `"a26.mp3"`).
3. Trong `khung/pages.js` thêm `u4:"unit-4/index.html"` vào `PAGES` và `"u4"` vào `UNIT_ORDER`.

Ô Bài 4 trên bản đồ sẽ tự bấm được.

## Chạy thử trên máy

Mở `index.html` bằng trình duyệt (cần Internet để tải font Google). Nếu bấm sang bài không chạy, chạy một server nhỏ trong thư mục này: `python3 -m http.server` rồi mở `http://localhost:8000`.
