# Englink site (web học phát âm)

Web học phát âm, tách thành **một khung + mỗi bài một thư mục hoàn chỉnh**. Khi cập nhật, chỉ thay đúng thư mục của bài đó.

Mỗi bài có thể giữ ở **một trong hai kiểu**, dùng lẫn nhau được, khung không cần biết bài đang ở kiểu nào:

| | Kiểu rời | Kiểu gộp |
|---|---|---|
| Thư mục bài | `index.html` + `unit-N.js` + ảnh + audio | **`index.html` duy nhất** (đã gồm JS, ảnh) + audio |
| Hợp với | Đang viết, hay sửa, xem diff trên GitHub | Chỉ có vài file để upload, ít file hơn |

Chuyển qua lại bằng `tools/doi-cau-truc.py` (xem mục dưới). Audio (`.mp3`) luôn để file rời cạnh `index.html`.

## Cấu trúc

```
englink-site/
├─ index.html        ← khung: trang chủ + Bản đồ sách (50 ô), bấm ô để sang bài
├─ .nojekyll
├─ khung/            ← code dùng chung (giao diện, trình chiếu, trình phát audio, danh sách trang)
│  ├─ app.css  core.js  boot.js  extras.js
│  └─ pages.js       ← danh sách bài (ô nào bấm được)
├─ tools/
│  └─ doi-cau-truc.py   ← đổi bài giữa kiểu rời và kiểu gộp
├─ lesson-e/         ← Bài E (rời: index.html + ảnh; gộp: chỉ index.html)
├─ test-a/           ← Test A: index.html, test-a.js, s1–s3.mp3
├─ unit-1/           ← Bài 1 · /iː/ sheep
├─ unit-2/           ← Bài 2 · /ɪ/ ship
└─ unit-3/           ← Bài 3 · /e/ pen
```

Thư mục `khung/` là code dùng chung nên **không bị gộp** vào từng bài (nếu gộp, mỗi bài sẽ nặng thêm và sửa khung phải sửa mọi bài). Công cụ chỉ gộp file nằm **cùng thư mục** với `index.html` của bài.

## Đổi kiểu rời ↔ gộp

Cần Python 3 (không cài gì thêm). Bản gốc không bị sửa, kết quả ghi ra thư mục mới.

```
python3 tools/doi-cau-truc.py gop  unit-3            # rời -> gộp, ra unit-3-gop/
python3 tools/doi-cau-truc.py tach unit-3            # gộp -> rời, ra unit-3-roi/
python3 tools/doi-cau-truc.py gop  . --tat-ca        # làm cả unit-1, unit-2, ... một lần
```

Kiểm tra bản mới chạy đúng rồi thay thư mục cũ bằng thư mục mới (đổi tên bỏ đuôi `-gop` / `-roi`). Bạn không có Python thì cứ giữ bài ở kiểu đang dùng, cả hai kiểu đều chạy.

## Đưa lên GitHub Pages

1. Tạo repo mới trên GitHub, upload **toàn bộ nội dung** thư mục `englink-site` (giữ nguyên cấu trúc, nhớ cả file `.nojekyll`).
2. **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, thư mục `/ (root)` → Save.
3. Vài phút sau web chạy tại `https://<tên-github>.github.io/<tên-repo>/`.

Upload quá nhiều file không được qua trình duyệt thì dùng GitHub Desktop, hoặc chuyển bài sang **kiểu gộp** để mỗi bài chỉ còn một file (cộng audio).

## Cập nhật một bài

Chỉ thay thư mục của bài đó (kiểu gộp: thay đúng `index.html`; kiểu rời: thay file bị đổi). Các bài khác và khung không bị đụng tới. Nếu trình duyệt vẫn hiện bản cũ, bấm Ctrl/Cmd + Shift + R.

## Thêm bài mới (ví dụ Bài 4)

1. Copy thư mục `unit-3/` → `unit-4/`, xóa audio và ảnh cũ trong đó.
2. Sửa `unit-4/index.html`: `<title>`, `id:"u3"` → `id:"u4"`. Kiểu rời: đổi `unit-3.js` thành `unit-4.js` (và sửa tên trong `index.html`). Kiểu gộp: sửa nội dung ngay trong `index.html`. Audio, ảnh để cùng thư mục, đường dẫn chỉ là tên file, ví dụ `"a26.mp3"`.
3. Trong `khung/pages.js` thêm `u4:"unit-4/index.html"` vào `PAGES` và `"u4"` vào `UNIT_ORDER`.

Ô Bài 4 trên bản đồ sẽ tự bấm được.

## Chạy thử trên máy

Mở `index.html` bằng trình duyệt (cần Internet để tải font Google). Nếu bấm sang bài không chạy, chạy một server nhỏ trong thư mục này: `python3 -m http.server` rồi mở `http://localhost:8000`.
