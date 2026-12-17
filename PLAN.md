# Kế hoạch: Phiếu Học Tập Toán 2 – KNTT

Áp dụng skill **ui-ux-pro-max** (accessibility, touch ≥44px, focus ring, cursor-pointer, font pairing, contrast ≥4.5:1)
và **react-best-practices** (import trực tiếp icon, không barrel; `useMemo/useCallback`; state tối thiểu; reducer thuần cho undo/redo; không waterfall; lazy-init localStorage).

## Cấu trúc thư mục
```
src/
  data/curriculum.js     14 chủ đề, 75 bài (tên + dạng bài `kind`)
  data/curated.js        Dữ liệu mẫu SGK cho Bài 7, 13, 37, 46, 59 (3 mục tiêu mỗi bài)
  lib/rng.js             RNG theo seed (đề mới / khôi phục ổn định)
  lib/math.js            evalExpr an toàn, bump số, tính đáp án
  lib/generate.js        Trình tạo 6 dạng bài + tự sinh đề cho cả 75 bài
  lib/themes.js          5 chủ đề trang trí (Khu rừng, Đại dương, Vũ trụ, Nông trại, Trường học)
  hooks/useSheetStore.js reducer undo/redo + autosave + mẫu đã lưu
  components/icons.jsx   25 SVG minh họa
  components/Editable.jsx  sửa tại chỗ (nhấp đúp)
  components/Blocks.jsx  Fill / Vertical / Compare / TrueFalse / Match / Word + BlockShell
  components/SheetPreview.jsx  tờ A4 (WYSIWYG)
  components/ControlPanel.jsx  cột trái
  App.jsx, index.css (@media print)
```

## Mô hình dữ liệu
`sheet = { meta:{lessonNo, goal, theme, orientation, fontPt, margin, school, className, studentName, date, title, praise, stars, deco[], seed}, blocks:[{id,type,prompt,icon,items…}] }`
Block types: `fill` (eq, eq2, cells/tia số, split, count, groups) · `vertical` · `compare` · `truefalse` · `match` · `word`.
Đáp án được **tính tự động** từ đề (sửa số → đáp án đổi theo).

## Dữ liệu mẫu 5 bài
| Bài | Nội dung | Dạng chính |
|---|---|---|
| 7 | Phép cộng (qua 10) trong phạm vi 20 | tách–gộp, Số ?, nối, so sánh |
| 13 | Bài toán nhiều hơn / ít hơn | đếm hình, lời văn |
| 37 | Phép nhân | nhóm hình, Số ?, lời văn |
| 46 | Khối trụ – khối cầu | nối hình, đếm, Đ/S |
| 59 | Phép cộng trong phạm vi 1000 | đặt tính, so sánh, lời văn |
Các bài còn lại được sinh tự động theo `kind`.
