/* Danh sách trang của web (đường dẫn tính từ thư mục gốc). Thêm unit mới: copy thư mục unit-3 thành unit-4, rồi thêm 1 dòng vào PAGES (và UNIT_ORDER). */
var BASE=(window.EL_PAGE&&window.EL_PAGE.base)||"";   /* "" ở trang chủ, "../" ở trang trong thư mục bài */
var PAGES={
  lesson:"lesson-e/index.html",
  dtest:"test-a/index.html",
  u1:"unit-1/index.html",
  u2:"unit-2/index.html",
  u3:"unit-3/index.html"
};
var UNIT_ORDER=["u1","u2","u3"];   /* thứ tự nút Trước / Tiếp giữa các unit */
