// Kho 100 Họa tiết nền & Khung viền trang A4 (50 Họa tiết nền lặp lại + 50 Kiểu Khung viền A4)
// Toàn bộ sinh bằng SVG Data-URI siêu nhẹ, sắc nét tuyệt đối khi in PDF/PNG và tương thích Photocopy Đen Trắng.
import { normalizeVi } from './themes'

const svgData = (w, h, body) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>${body}</svg>`)}")`

const patCss = (w, h, body) => ({
  backgroundImage: svgData(w, h, body),
  backgroundSize: `${w}px ${h}px`,
  backgroundRepeat: 'repeat',
})

// ============================================================================
// A. 50 HỌA TIẾT NỀN LẶP LẠI (5 NHÓM × 10 MẪU) + 'none'
// ============================================================================
export const PATTERN_CATEGORIES = [
  { id: 'all', label: 'Tất cả (60)' },
  { id: 'grade1_cute', label: 'Chuẩn Lớp 1 (10)' },
  { id: 'study', label: 'Giấy vở' },
  { id: 'geo', label: 'Hình học' },
  { id: 'nature', label: 'Thiên nhiên' },
  { id: 'math', label: 'Toán lớp 1' },
  { id: 'decor', label: 'Động vật & Trang trí' },
]

// [id, cat, name, w, h, svgBody]
const RAW_PATTERNS = [
  // 0. 10 Kiểu Nền phiếu chuẩn Lớp 1 (độ mờ siêu nhẹ, in sắc nét không che chữ)
  ['g1_white', 'grade1_cute', 'Giấy trắng tinh (Mặc định)', 32, 32, ''],
  ['g1_oly4', 'grade1_cute', 'Ô ly 4 ô tiểu học (chuẩn vở lớp 1)', 48, 48, "<path d='M12 0v48M24 0v48M36 0v48M0 12h48M0 24h48M0 36h48' stroke='#93c5fd' stroke-width='0.5' opacity='0.34'/><path d='M48 0v48M0 48h48' stroke='#60a5fa' stroke-width='0.9' opacity='0.44'/>"],
  ['g1_pastel_dots', 'grade1_cute', 'Chấm bi Pastel to dịu', 40, 40, "<circle cx='10' cy='10' r='3.6' fill='#fdba74' opacity='0.26'/><circle cx='30' cy='30' r='3.6' fill='#f9a8d4' opacity='0.26'/><circle cx='30' cy='10' r='2.6' fill='#93c5fd' opacity='0.26'/>"],
  ['g1_wide_lined', 'grade1_cute', 'Đường kẻ ngang rộng (chữ to lớp 1)', 40, 36, "<path d='M0 35h40' stroke='#94a3b8' stroke-width='0.85' opacity='0.36'/>"],
  ['g1_stars_smiles', 'grade1_cute', 'Ngôi sao & Mặt cười li ti mờ', 72, 72, "<path d='M16 10l1.8 4 4.2.5-3.1 2.8.9 4.2L16 19.2l-3.8 2.3.9-4.2L10 14.5l4.2-.5z' fill='#fbbf24' opacity='0.26'/><g opacity='0.24' stroke='#fb923c' stroke-width='1.2' fill='none'><circle cx='52' cy='50' r='7' fill='#fef3c7'/><circle cx='49.5' cy='48.5' r='0.9' fill='#fb923c'/><circle cx='54.5' cy='48.5' r='0.9' fill='#fb923c'/><path d='M49 52.5c1.5 1.8 4.5 1.8 6 0'/></g>"],
  ['g1_clouds_rainbow', 'grade1_cute', 'Đám mây & Cầu vồng nhỏ mờ', 100, 76, "<path d='M18 32a7 7 0 0 1 0-14 9 9 0 0 1 18-1 6.5 6.5 0 0 1 1 15z' fill='#bae6fd' opacity='0.3'/><path d='M62 56a12 12 0 0 1 24 0' fill='none' stroke='#fda4af' stroke-width='2.4' opacity='0.28'/><path d='M65 56a9 9 0 0 1 18 0' fill='none' stroke='#fde047' stroke-width='2.4' opacity='0.28'/><path d='M68 56a6 6 0 0 1 12 0' fill='none' stroke='#93c5fd' stroke-width='2.4' opacity='0.28'/>"],
  ['g1_pawprints', 'grade1_cute', 'Dấu chân cún con / thỏ con mờ', 64, 64, "<g fill='#fb923c' opacity='0.24'><ellipse cx='20' cy='28' rx='4.8' ry='3.6'/><circle cx='14.5' cy='20.5' r='2'/><circle cx='20' cy='18.5' r='2'/><circle cx='25.5' cy='20.5' r='2'/><ellipse cx='48' cy='52' rx='4' ry='3'/><circle cx='44' cy='46' r='1.7'/><circle cx='48' cy='44.5' r='1.7'/><circle cx='52' cy='46' r='1.7'/></g>"],
  ['g1_daisy_leaf', 'grade1_cute', 'Hoa cúc & Lá non mảnh', 72, 72, "<g opacity='0.28'><circle cx='18' cy='13' r='3' fill='#fde047'/><circle cx='22' cy='17' r='3' fill='#fde047'/><circle cx='18' cy='21' r='3' fill='#fde047'/><circle cx='14' cy='17' r='3' fill='#fde047'/><circle cx='18' cy='17' r='2.4' fill='#fb923c'/><path d='M46 54c0-8 6-12 12-12 0 8-5 12-12 12z' fill='#86efac'/></g>"],
  ['g1_geo_blocks', 'grade1_cute', 'Khối xếp hình (Tròn, Vuông, Tam giác)', 76, 76, "<g opacity='0.24' stroke-width='1.3' fill='none'><circle cx='16' cy='16' r='6.5' stroke='#f59e0b' fill='#fef3c7'/><rect x='46' y='12' width='12' height='12' rx='2' stroke='#fb7185' fill='#ffe4e6'/><polygon points='36,46 44,60 28,60' stroke='#38bdf8' fill='#e0f2fe'/></g>"],
  ['g1_eco_minimal', 'grade1_cute', 'Tối giản in photocopy tiết kiệm mực', 40, 40, "<circle cx='20' cy='20' r='0.9' fill='#cbd5e1' opacity='0.35'/>"],

  // 1. Giấy vở & Học tập (10)
  ['oly', 'study', 'Ô ly 4×4 chuẩn tiểu học', 48, 48, "<path d='M12 0v48M24 0v48M36 0v48M0 12h48M0 24h48M0 36h48' stroke='#93c5fd' stroke-width='0.6' opacity='0.65'/><path d='M48 0v48M0 48h48' stroke='#3b82f6' stroke-width='1.2' opacity='0.8'/>"],
  ['oly5', 'study', 'Ô ly 5×5 kẻ vuông', 50, 50, "<path d='M10 0v50M20 0v50M30 0v50M40 0v50M0 10h50M0 20h50M0 30h50M0 40h50' stroke='#a5b4fc' stroke-width='0.55' opacity='0.6'/><path d='M50 0v50M0 50h50' stroke='#6366f1' stroke-width='1.1' opacity='0.75'/>"],
  ['lined', 'study', 'Giấy kẻ ngang', 40, 28, "<path d='M0 27.5h40' stroke='#94a3b8' stroke-width='1' opacity='0.7'/>"],
  ['lined_margin', 'study', 'Giấy kẻ ngang có lề đỏ', 120, 28, "<path d='M0 27.5h120' stroke='#94a3b8' stroke-width='0.9' opacity='0.65'/><path d='M22 0v28' stroke='#f87171' stroke-width='1.2' opacity='0.7'/>"],
  ['grid', 'study', 'Lưới caro nhạt', 24, 24, "<path d='M24 0H0v24' fill='none' stroke='#94a3b8' stroke-width='0.9' opacity='0.5'/>"],
  ['dot_grid', 'study', 'Lưới chấm Dot-grid', 20, 20, "<circle cx='10' cy='10' r='1.3' fill='#64748b' opacity='0.55'/>"],
  ['diag_fine', 'study', 'Đường kẻ chéo mảnh', 18, 18, "<path d='M-4 14l18-18M4 22l18-18' stroke='#cbd5e1' stroke-width='1' opacity='0.75'/>"],
  ['scratch_pad', 'study', 'Khung giấy nháp', 36, 36, "<path d='M36 0H0v36' fill='none' stroke='#cbd5e1' stroke-width='0.8' stroke-dasharray='3 3' opacity='0.8'/>"],
  ['math_board', 'study', 'Nền bảng toán học', 40, 40, "<path d='M40 0H0v40' fill='none' stroke='#86efac' stroke-width='0.8' opacity='0.7'/><circle cx='20' cy='20' r='1.2' fill='#16a34a' opacity='0.45'/>"],
  ['music_staff', 'study', 'Giấy kẻ nhạc', 40, 42, "<path d='M0 8h40M0 13h40M0 18h40M0 23h40M0 28h40' stroke='#94a3b8' stroke-width='0.7' opacity='0.55'/>"],

  // 2. Hình học cơ bản (10)
  ['dots_even', 'geo', 'Chấm bi đều', 22, 22, "<circle cx='11' cy='11' r='2.4' fill='#f59e0b' opacity='0.45'/>"],
  ['dots', 'geo', 'Chấm bi so le', 24, 24, "<circle cx='6' cy='6' r='2.2' fill='#f59e0b' opacity='0.45'/><circle cx='18' cy='18' r='2.2' fill='#38bdf8' opacity='0.45'/>"],
  ['tri_pastel', 'geo', 'Tam giác pastel', 34, 34, "<polygon points='9,5 15,15 3,15' fill='#f9a8d4' opacity='0.5'/><polygon points='26,20 32,30 20,30' fill='#93c5fd' opacity='0.5'/>"],
  ['diamond', 'geo', 'Hình thoi', 30, 30, "<polygon points='15,3 27,15 15,27 3,15' fill='none' stroke='#c084fc' stroke-width='1.1' opacity='0.55'/>"],
  ['hex_honey', 'geo', 'Lục giác tổ ong', 36, 32, "<polygon points='18,2 32,10 32,22 18,30 4,22 4,10' fill='none' stroke='#f59e0b' stroke-width='1.1' opacity='0.5'/>"],
  ['wave_soft', 'geo', 'Sóng nước lượn', 44, 24, "<path d='M0 12q11-8 22 0t22 0' fill='none' stroke='#38bdf8' stroke-width='1.4' opacity='0.55'/>"],
  ['zigzag_soft', 'geo', 'Đường zíc-zắc', 32, 22, "<path d='M0 14l8-8 8 8 8-8 8 8' fill='none' stroke='#fb923c' stroke-width='1.3' opacity='0.5'/>"],
  ['concentric', 'geo', 'Vòng tròn đồng tâm', 40, 40, "<circle cx='20' cy='20' r='6' fill='none' stroke='#60a5fa' stroke-width='1' opacity='0.45'/><circle cx='20' cy='20' r='13' fill='none' stroke='#a78bfa' stroke-width='1' opacity='0.35'/>"],
  ['tiny_plus', 'geo', 'Dấu cộng nhỏ (+)', 28, 28, "<path d='M14 9v10M9 14h10' stroke='#34d399' stroke-width='1.5' stroke-linecap='round' opacity='0.55'/>"],
  ['crosshatch', 'geo', 'Gạch chéo đan lưới', 24, 24, "<path d='M0 24L24 0M0 0l24 24' stroke='#cbd5e1' stroke-width='0.8' opacity='0.6'/>"],

  // 3. Thiên nhiên & Thời tiết (10)
  ['clouds', 'nature', 'Đám mây nhỏ', 84, 64, "<path d='M18 30a7 7 0 0 1 0-14 9 9 0 0 1 17-1 6.5 6.5 0 0 1 1 15z' fill='#bae6fd' opacity='0.6'/><path d='M54 54a6 6 0 0 1 0-12 8 8 0 0 1 15-1 5.5 5.5 0 0 1 1 13z' fill='#bae6fd' opacity='0.5'/>"],
  ['stars', 'nature', 'Ngôi sao 5 cánh', 52, 52, "<path d='M14 6l1.8 4 4.2.5-3.1 2.8.9 4.2L14 15.2l-3.8 2.3.9-4.2L8 10.5l4.2-.5z' fill='#fbbf24' opacity='0.55'/><path d='M39 30l1.4 3.1 3.3.4-2.5 2.2.7 3.3-2.9-1.8-2.9 1.8.7-3.3-2.5-2.2 3.3-.4z' fill='#a78bfa' opacity='0.5'/>"],
  ['sparkles', 'nature', 'Ngôi sao lấp lánh', 44, 44, "<path d='M14 6l1.5 5.5L21 13l-5.5 1.5L14 20l-1.5-5.5L7 13l5.5-1.5z' fill='#f59e0b' opacity='0.5'/><path d='M34 26l1 3.5 3.5 1-3.5 1-1 3.5-1-3.5-3.5-1 3.5-1z' fill='#38bdf8' opacity='0.5'/>"],
  ['raindrops', 'nature', 'Giọt mưa', 36, 40, "<path d='M12 10c0 4-3 6-3 8a3 3 0 0 0 6 0c0-2-3-4-3-8zM28 24c0 4-3 6-3 8a3 3 0 0 0 6 0c0-2-3-4-3-8z' fill='#60a5fa' opacity='0.45'/>"],
  ['snowflakes', 'nature', 'Bông tuyết', 46, 46, "<g stroke='#38bdf8' stroke-width='1.3' stroke-linecap='round' opacity='0.5'><path d='M14 7v14M7 14h14M9 9l10 10M19 9L9 19'/><path d='M34 27v10M29 32h10M30.5 28.5l7 7M37.5 28.5l-7 7'/></g>"],
  ['autumn_leaf', 'nature', 'Lá cây mùa thu', 52, 52, "<path d='M12 22c0-8 6-13 13-13 0 8-5 13-13 13z' fill='#fb923c' opacity='0.45'/><path d='M34 42c0-7 5-11 11-11 0 7-4 11-11 11z' fill='#facc15' opacity='0.5'/>"],
  ['daisy', 'nature', 'Hoa cúc nhỏ', 48, 48, "<g opacity='0.5'><circle cx='14' cy='10' r='3' fill='#f9a8d4'/><circle cx='18' cy='14' r='3' fill='#f9a8d4'/><circle cx='14' cy='18' r='3' fill='#f9a8d4'/><circle cx='10' cy='14' r='3' fill='#f9a8d4'/><circle cx='14' cy='14' r='2.5' fill='#facc15'/><circle cx='36' cy='34' r='2.5' fill='#facc15'/></g>"],
  ['hearts', 'nature', 'Trái tim nhỏ', 44, 44, "<path d='M14 19s-6-4-6-8a3.5 3.5 0 0 1 6-2.2A3.5 3.5 0 0 1 20 11c0 4-6 8-6 8z' fill='#fb7185' opacity='0.45'/><path d='M34 37s-4.5-3-4.5-6a2.6 2.6 0 0 1 4.5-1.6A2.6 2.6 0 0 1 38.5 31c0 3-4.5 6-4.5 6z' fill='#f472b6' opacity='0.45'/>"],
  ['mini_sun', 'nature', 'Mặt trời tí hon', 52, 52, "<circle cx='16' cy='16' r='4.5' fill='#fde047' opacity='0.65'/><path d='M16 8v2M16 22v2M8 16h2M22 16h2M10.5 10.5l1.5 1.5M20 20l1.5 1.5M21.5 10.5L20 12M12 20l-1.5 1.5' stroke='#f59e0b' stroke-width='1.3' opacity='0.55'/>"],
  ['mini_rainbow', 'nature', 'Cầu vồng mini', 58, 46, "<path d='M10 26a12 12 0 0 1 24 0' fill='none' stroke='#fda4af' stroke-width='2.5' opacity='0.55'/><path d='M13 26a9 9 0 0 1 18 0' fill='none' stroke='#fde047' stroke-width='2.5' opacity='0.55'/><path d='M16 26a6 6 0 0 1 12 0' fill='none' stroke='#93c5fd' stroke-width='2.5' opacity='0.55'/>"],

  // 4. Toán học & Lớp 1 (10)
  ['math_ops', 'math', 'Dấu + − = > < mờ', 64, 64, "<g font-family='sans-serif' font-size='14' font-weight='700' opacity='0.32'><text x='10' y='20' fill='#ea580c'>+</text><text x='40' y='22' fill='#e11d48'>−</text><text x='14' y='50' fill='#16a34a'>=</text><text x='42' y='50' fill='#d97706'>&gt;</text></g>"],
  ['math_digits', 'math', 'Chữ số 0–9 vui nhộn', 72, 64, "<g font-family='sans-serif' font-size='12' font-weight='800' opacity='0.32'><text x='8' y='18' fill='#0284c7'>1</text><text x='32' y='16' fill='#db2777'>2</text><text x='54' y='20' fill='#16a34a'>5</text><text x='18' y='48' fill='#d97706'>8</text><text x='46' y='50' fill='#7c3aed'>10</text></g>"],
  ['math_solids', 'math', 'Hình khối (trụ, cầu, lập phương)', 64, 56, "<g fill='none' stroke='#64748b' stroke-width='1.2' opacity='0.4'><rect x='8' y='12' width='12' height='12'/><path d='M8 12l4-4h12v12l-4 4'/><circle cx='46' cy='18' r='7'/><ellipse cx='26' cy='42' rx='8' ry='3'/><path d='M18 42v8a8 3 0 0 0 16 0v-8'/></g>"],
  ['math_pencil', 'math', 'Bút chì nhỏ', 54, 54, "<g transform='rotate(-30 22 22)' opacity='0.45'><rect x='14' y='18' width='18' height='5' rx='1' fill='#fbbf24' stroke='#b45309' stroke-width='1'/><polygon points='32,18 37,20.5 32,23' fill='#fde68a'/></g>"],
  ['math_ruler', 'math', 'Thước kẻ mini', 60, 48, "<g opacity='0.45'><rect x='10' y='16' width='34' height='10' rx='1.5' fill='#fef08a' stroke='#ca8a04' stroke-width='1'/><path d='M16 16v4M22 16v3M28 16v4M34 16v3M40 16v4' stroke='#ca8a04' stroke-width='1'/></g>"],
  ['math_clock', 'math', 'Đồng hồ nhỏ', 56, 56, "<g opacity='0.45'><circle cx='20' cy='20' r='9' fill='#e0f2fe' stroke='#0284c7' stroke-width='1.3'/><path d='M20 20v-5M20 20l4 2' stroke='#0284c7' stroke-width='1.4' stroke-linecap='round'/></g>"],
  ['math_sticks', 'math', 'Que tính', 50, 50, "<g stroke-width='2.2' stroke-linecap='round' opacity='0.45'><path d='M10 12l8 16' stroke='#ef4444'/><path d='M16 12l8 16' stroke='#3b82f6'/><path d='M22 12l8 16' stroke='#22c55e'/><path d='M8 21h24' stroke='#f59e0b' stroke-width='1.4'/></g>"],
  ['math_ten', 'math', 'Ngôi sao điểm 10', 60, 56, "<g opacity='0.45'><circle cx='22' cy='22' r='11' fill='#fef3c7' stroke='#f59e0b' stroke-width='1.2'/><text x='22' y='26' text-anchor='middle' font-family='sans-serif' font-size='10' font-weight='800' fill='#dc2626'>10</text></g>"],
  ['math_notes', 'math', 'Nốt nhạc', 50, 50, "<g fill='#8b5cf6' stroke='#8b5cf6' stroke-width='1.4' opacity='0.4'><circle cx='14' cy='26' r='3'/><path d='M17 26V13l10-3v13' fill='none'/><circle cx='24' cy='23' r='3'/></g>"],
  ['math_books', 'math', 'Sách mở', 58, 52, "<g fill='none' stroke='#0ea5e9' stroke-width='1.3' opacity='0.45'><path d='M12 18q9-4 16 0q7-4 16 0v14q-9-4-16 0q-7-4-16 0z'/><path d='M28 18v14'/></g>"],

  // 5. Động vật & Trang trí (10)
  ['dec_paw', 'decor', 'Dấu chân mèo', 48, 48, "<g fill='#fb923c' opacity='0.4'><ellipse cx='16' cy='22' rx='4.5' ry='3.5'/><circle cx='11' cy='15' r='2'/><circle cx='16' cy='13' r='2'/><circle cx='21' cy='15' r='2'/></g>"],
  ['dec_butterfly', 'decor', 'Cánh bướm', 54, 54, "<g opacity='0.45'><ellipse cx='16' cy='18' rx='5' ry='7' fill='#f472b6' transform='rotate(-25 16 18)'/><ellipse cx='26' cy='18' rx='5' ry='7' fill='#f472b6' transform='rotate(25 26 18)'/><path d='M21 14v10' stroke='#9d174d' stroke-width='1.5'/></g>"],
  ['dec_bee', 'decor', 'Ong chăm chỉ', 56, 52, "<g opacity='0.45'><ellipse cx='22' cy='22' rx='7' ry='5' fill='#fbbf24' stroke='#78350f' stroke-width='1.2'/><path d='M20 17v10M24 17v10' stroke='#78350f' stroke-width='1.5'/><circle cx='20' cy='14' r='3' fill='#bae6fd'/></g>"],
  ['dec_apple', 'decor', 'Quả táo', 50, 50, "<g opacity='0.45'><circle cx='20' cy='24' r='7' fill='#f87171'/><path d='M20 17c1-4 4-5 6-4-1 3-3 4-6 4z' fill='#4ade80'/></g>"],
  ['dec_carrot', 'decor', 'Cà rốt', 50, 50, "<g opacity='0.45'><polygon points='18,16 26,16 22,32' fill='#fb923c'/><path d='M22 16c-3-4-4-6-2-7 2 1 3 4 2 7zm0 0c2-4 5-5 6-4-1 3-3 4-6 4z' fill='#22c55e'/></g>"],
  ['dec_bubbles', 'decor', 'Bong bóng nước', 48, 48, "<g fill='none' stroke='#38bdf8' stroke-width='1.3' opacity='0.5'><circle cx='14' cy='16' r='6'/><circle cx='34' cy='32' r='4.5'/><circle cx='32' cy='12' r='2.5'/></g>"],
  ['dec_candy', 'decor', 'Kẹo ngọt', 54, 48, "<g opacity='0.45'><polygon points='10,18 16,22 10,26' fill='#f472b6'/><polygon points='36,18 30,22 36,26' fill='#f472b6'/><ellipse cx='23' cy='22' rx='8' ry='5' fill='#fbcfe8' stroke='#db2777' stroke-width='1.2'/></g>"],
  ['dec_lantern', 'decor', 'Đèn lồng nhỏ', 54, 54, "<g opacity='0.45'><rect x='16' y='14' width='12' height='12' rx='5' fill='#ef4444' stroke='#991b1b' stroke-width='1'/><path d='M22 10v4M22 26v5' stroke='#f59e0b' stroke-width='1.5'/></g>"],
  ['dec_crown', 'decor', 'Vương miện nhỏ', 54, 48, "<path d='M12 28l3-11 7 6 7-6 3 11z' fill='#fde047' stroke='#ca8a04' stroke-width='1.2' opacity='0.5'/>"],
  ['dec_ribbon', 'decor', 'Ruy-băng', 54, 48, "<g fill='#f9a8d4' stroke='#db2777' stroke-width='1' opacity='0.5'><polygon points='12,16 22,22 12,28'/><polygon points='34,16 24,22 34,28'/><circle cx='23' cy='22' r='3'/></g>"],
]

export const BG_PATTERNS = {
  none: { id: 'none', cat: 'all', name: 'Không họa tiết', css: {}, searchKey: 'khong hoa tiet none' },
  ...Object.fromEntries(
    RAW_PATTERNS.map(([id, cat, name, w, h, body]) => [
      id,
      {
        id,
        cat,
        name,
        css: patCss(w, h, body),
        searchKey: normalizeVi(`${name} ${cat} ${id}`),
      },
    ]),
  ),
}

export const BG_PATTERN_IDS = Object.keys(BG_PATTERNS)
export const BG_PATTERN_LIST = RAW_PATTERNS.map(([id]) => BG_PATTERNS[id])

// ============================================================================
// B. 50 KIỂU KHUNG VIỀN TRANG A4 (5 NHÓM × 10 MẪU)
// ============================================================================
export const BORDER_CATEGORIES = [
  { id: 'all', label: 'Tất cả (50)' },
  { id: 'basic', label: 'Cơ bản' },
  { id: 'creative', label: 'Sáng tạo' },
  { id: 'corner', label: 'Góc 4 phương' },
  { id: 'themed', label: 'Thiên nhiên & Lễ hội' },
  { id: 'bw', label: 'Nét mảnh Đen Trắng' },
]

const cornerSvg = (body) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='36' height='36' viewBox='0 0 36 36'>${body}</svg>`)}`

const RAW_BORDERS = [
  // 1. Cơ bản & Thanh lịch (10)
  { id: 'none', cat: 'basic', name: 'Không viền', kind: 'css', cssStyle: 'none', widthMul: 0 },
  { id: 'solid', cat: 'basic', name: 'Nét liền mảnh', kind: 'css', cssStyle: 'solid', widthMul: 0.7 },
  { id: 'solid_bold', cat: 'basic', name: 'Nét liền đậm', kind: 'css', cssStyle: 'solid', widthMul: 1.6 },
  { id: 'double', cat: 'basic', name: 'Viền đôi (Double)', kind: 'css', cssStyle: 'double', widthMul: 2 },
  { id: 'dashed', cat: 'basic', name: 'Nét đứt (Dashed)', kind: 'css', cssStyle: 'dashed', widthMul: 1 },
  { id: 'dotted', cat: 'basic', name: 'Nét chấm (Dotted)', kind: 'css', cssStyle: 'dotted', widthMul: 1.2 },
  { id: 'soft_round', cat: 'basic', name: 'Bo góc mềm', kind: 'css', cssStyle: 'solid', radius: '26px', widthMul: 1.1 },
  { id: 'soft_shadow', cat: 'basic', name: 'Viền đổ bóng nhẹ', kind: 'css', cssStyle: 'solid', shadow: '0 6px 20px rgba(15,23,42,0.12)', widthMul: 1 },
  { id: 'double_offset', cat: 'basic', name: 'Viền 2 lớp lệch màu', kind: 'css', cssStyle: 'solid', outlineOffset: true, widthMul: 1 },
  { id: 'classic_notebook', cat: 'basic', name: 'Khung vở cổ điển', kind: 'css', cssStyle: 'double', radius: '6px', innerLine: true, widthMul: 1.8 },

  // 2. Sáng tạo & Đường lượn (10)
  { id: 'wave', cat: 'creative', name: 'Viền gợn sóng', kind: 'tile', cssStyle: 'solid', w: 44, h: 16, body: "<path d='M0 9q11-10 22 0t22 0' fill='none' stroke='#38bdf8' stroke-width='2.8'/><circle cx='11' cy='12' r='2.2' fill='#fb923c'/><circle cx='33' cy='12' r='2.2' fill='#fb923c'/>" },
  { id: 'zigzag', cat: 'creative', name: 'Viền răng cưa', kind: 'tile', cssStyle: 'solid', w: 28, h: 14, body: "<path d='M0 11L7 3l7 8 7-8 7 8' fill='none' stroke='#f97316' stroke-width='2.4' stroke-linejoin='round'/>" },
  { id: 'scallop', cat: 'creative', name: 'Viền vỏ sò (Scallop)', kind: 'tile', cssStyle: 'solid', w: 32, h: 14, body: "<path d='M0 12a8 8 0 0 1 16 0a8 8 0 0 1 16 0' fill='#fce7f3' stroke='#db2777' stroke-width='2'/>" },
  { id: 'cloud_puff', cat: 'creative', name: 'Viền mây bồng bềnh', kind: 'tile', cssStyle: 'solid', w: 48, h: 16, body: "<path d='M2 14a7 7 0 0 1 12-5 9 9 0 0 1 18-1 7 7 0 0 1 14 6z' fill='#e0f2fe' stroke='#0284c7' stroke-width='1.6'/>" },
  { id: 'chain_link', cat: 'creative', name: 'Viền mắt xích', kind: 'tile', cssStyle: 'solid', w: 36, h: 14, body: "<rect x='2' y='3' width='16' height='8' rx='4' fill='none' stroke='#2563eb' stroke-width='2'/><rect x='14' y='3' width='16' height='8' rx='4' fill='none' stroke='#f59e0b' stroke-width='2'/>" },
  { id: 'stitch', cat: 'creative', name: 'Viền khâu chỉ (Stitch)', kind: 'css', cssStyle: 'dashed', radius: '18px', stitch: true, widthMul: 1.1 },
  { id: 'dash_dot', cat: 'creative', name: 'Viền gạch nối dài-ngắn', kind: 'tile', cssStyle: 'dashed', w: 36, h: 10, body: "<path d='M2 5h16' stroke='#4f46e5' stroke-width='2.8' stroke-linecap='round'/><circle cx='27' cy='5' r='2.4' fill='#ec4899'/>" },
  { id: 'polaroid', cat: 'creative', name: 'Viền khung ảnh Polaroid', kind: 'css', cssStyle: 'solid', polaroid: true, widthMul: 1 },
  { id: 'chamfer', cat: 'creative', name: 'Viền góc cắt vát', kind: 'css', cssStyle: 'solid', chamfer: true, widthMul: 1.2 },
  { id: 'sketch_hand', cat: 'creative', name: 'Viền nét vẽ tay (Sketch)', kind: 'tile', cssStyle: 'dashed', w: 60, h: 10, body: "<path d='M0 5q15-3 30 0t30 0M2 7q15 2 30-1t28 1' fill='none' stroke='#475569' stroke-width='1.5' stroke-linecap='round'/>" },

  // 3. Trang trí 4 góc (10)
  { id: 'corner_star', cat: 'corner', name: 'Góc ngôi sao', kind: 'corner', cssStyle: 'solid', cBody: "<path d='M18 3l4 9 9.5 1-7.2 6.4 2.1 9.6-8.4-5-8.4 5 2.1-9.6L4.5 13 14 12z' fill='#fde047' stroke='#b45309' stroke-width='2'/>" },
  { id: 'corner_flower', cat: 'corner', name: 'Góc hoa cúc', kind: 'corner', cssStyle: 'solid', cBody: "<g stroke='#be185d' stroke-width='1.6'><circle cx='18' cy='9' r='5.5' fill='#fbcfe8'/><circle cx='27' cy='18' r='5.5' fill='#fbcfe8'/><circle cx='18' cy='27' r='5.5' fill='#fbcfe8'/><circle cx='9' cy='18' r='5.5' fill='#fbcfe8'/><circle cx='18' cy='18' r='5' fill='#fde047'/></g>" },
  { id: 'corner_leaf', cat: 'corner', name: 'Góc lá xanh', kind: 'corner', cssStyle: 'solid', cBody: "<path d='M6 30C6 14 14 6 30 6c0 16-8 24-24 24z' fill='#86efac' stroke='#15803d' stroke-width='2.2'/><path d='M6 30L24 12' stroke='#15803d' stroke-width='2'/>" },
  { id: 'corner_pencil', cat: 'corner', name: 'Góc bút chì', kind: 'corner', cssStyle: 'dashed', cBody: "<g transform='rotate(-45 18 18)'><rect x='6' y='13' width='18' height='10' rx='2' fill='#fbbf24' stroke='#92400e' stroke-width='1.8'/><polygon points='24,13 32,18 24,23' fill='#fde68a' stroke='#92400e' stroke-width='1.6'/></g>" },
  { id: 'corner_ribbon', cat: 'corner', name: 'Góc nơ ruy-băng', kind: 'corner', cssStyle: 'solid', cBody: "<polygon points='4,10 18,18 4,26' fill='#f9a8d4' stroke='#be185d' stroke-width='1.8'/><polygon points='32,10 18,18 32,26' fill='#f9a8d4' stroke='#be185d' stroke-width='1.8'/><circle cx='18' cy='18' r='4.5' fill='#ec4899' stroke='#be185d' stroke-width='1.5'/>" },
  { id: 'corner_heart', cat: 'corner', name: 'Góc trái tim', kind: 'corner', cssStyle: 'solid', cBody: "<path d='M18 30S5 21 5 13a7 7 0 0 1 13-3.6A7 7 0 0 1 31 13c0 8-13 17-13 17z' fill='#fda4af' stroke='#e11d48' stroke-width='2'/>" },
  { id: 'corner_cloud', cat: 'corner', name: 'Góc đám mây', kind: 'corner', cssStyle: 'dashed', cBody: "<path d='M8 26a6 6 0 0 1 0-12 8 8 0 0 1 15-1 6 6 0 0 1 2 13z' fill='#bae6fd' stroke='#0284c7' stroke-width='2'/>" },
  { id: 'corner_bee', cat: 'corner', name: 'Góc ong vàng', kind: 'corner', cssStyle: 'solid', cBody: "<ellipse cx='14' cy='12' rx='4' ry='6' fill='#e0f2fe' stroke='#0284c7' stroke-width='1.4'/><ellipse cx='22' cy='12' rx='4' ry='6' fill='#e0f2fe' stroke='#0284c7' stroke-width='1.4'/><ellipse cx='18' cy='22' rx='10' ry='7' fill='#fbbf24' stroke='#78350f' stroke-width='2'/><path d='M15 16v12M20 15v14' stroke='#78350f' stroke-width='2.4'/>" },
  { id: 'corner_robot', cat: 'corner', name: 'Góc rô-bốt', kind: 'corner', cssStyle: 'solid', cBody: "<path d='M18 4v6' stroke='#334155' stroke-width='2'/><circle cx='18' cy='4' r='2.5' fill='#f43f5e'/><rect x='7' y='10' width='22' height='19' rx='5' fill='#cbd5e1' stroke='#334155' stroke-width='2'/><circle cx='14' cy='18' r='2.3' fill='#0284c7'/><circle cx='22' cy='18' r='2.3' fill='#0284c7'/><path d='M13 24h10' stroke='#334155' stroke-width='2' stroke-linecap='round'/>" },
  { id: 'corner_lantern', cat: 'corner', name: 'Góc đèn lồng', kind: 'corner', cssStyle: 'solid', cBody: "<path d='M18 3v4' stroke='#7f1d1d' stroke-width='2'/><rect x='9' y='7' width='18' height='18' rx='7' fill='#ef4444' stroke='#991b1b' stroke-width='2'/><path d='M18 25v8' stroke='#facc15' stroke-width='3'/>" },

  // 4. Chủ đề thiên nhiên & lễ hội (10)
  { id: 'vines', cat: 'themed', name: 'Dây leo lá xanh', kind: 'tile', cssStyle: 'solid', w: 48, h: 16, body: "<path d='M0 8q12-7 24 0t24 0' fill='none' stroke='#78350f' stroke-width='2'/><ellipse cx='12' cy='4' rx='5.5' ry='2.8' fill='#a3e635' stroke='#3f6212' stroke-width='1.1' transform='rotate(-22 12 4)'/><ellipse cx='36' cy='12' rx='5.5' ry='2.8' fill='#84cc16' stroke='#3f6212' stroke-width='1.1' transform='rotate(22 36 12)'/>" },
  { id: 'fence', cat: 'themed', name: 'Hàng rào gỗ nông trại', kind: 'tile', cssStyle: 'solid', w: 28, h: 20, body: "<path d='M3 20V7l5-5 5 5v13zM17 20V7l5-5 5 5v13z' fill='#fde68a' stroke='#92400e' stroke-width='1.5'/><path d='M0 10h28M0 16h28' stroke='#92400e' stroke-width='1.5'/>" },
  { id: 'sea_wave', cat: 'themed', name: 'Sóng biển xanh', kind: 'tile', cssStyle: 'solid', w: 40, h: 16, body: "<path d='M0 10q10-9 20 0t20 0M0 14q10-6 20 0t20 0' fill='none' stroke='#0284c7' stroke-width='2'/>" },
  { id: 'bunting_flags', cat: 'themed', name: 'Dải cờ tam giác lễ hội', kind: 'tile', cssStyle: 'solid', w: 48, h: 18, body: "<path d='M0 3h48' stroke='#475569' stroke-width='1.5'/><polygon points='3,3 15,3 9,15' fill='#ef4444'/><polygon points='18,3 30,3 24,15' fill='#facc15'/><polygon points='33,3 45,3 39,15' fill='#38bdf8'/>" },
  { id: 'balloon_chain', cat: 'themed', name: 'Chuỗi bóng bay', kind: 'tile', cssStyle: 'solid', w: 44, h: 20, body: "<ellipse cx='10' cy='9' rx='6' ry='7.5' fill='#fb7185' stroke='#be123c' stroke-width='1.1'/><ellipse cx='22' cy='9' rx='6' ry='7.5' fill='#fde047' stroke='#a16207' stroke-width='1.1'/><ellipse cx='34' cy='9' rx='6' ry='7.5' fill='#38bdf8' stroke='#0369a1' stroke-width='1.1'/>" },
  { id: 'tet_apricot', cat: 'themed', name: 'Hoa mai ngày Tết', kind: 'tile', cssStyle: 'solid', w: 48, h: 20, body: "<path d='M0 10q12-4 24 0t24 0' fill='none' stroke='#78350f' stroke-width='1.6'/><g fill='#fde047' stroke='#b45309' stroke-width='0.9'><circle cx='12' cy='6' r='3'/><circle cx='16' cy='10' r='3'/><circle cx='12' cy='14' r='3'/><circle cx='8' cy='10' r='3'/><circle cx='12' cy='10' r='2' fill='#ea580c'/></g><g fill='#fde047' stroke='#b45309' stroke-width='0.9'><circle cx='36' cy='6' r='2.6'/><circle cx='39.5' cy='10' r='2.6'/><circle cx='36' cy='14' r='2.6'/><circle cx='32.5' cy='10' r='2.6'/><circle cx='36' cy='10' r='1.8' fill='#ea580c'/></g>" },
  { id: 'midautumn_star', cat: 'themed', name: 'Đèn ông sao Trung thu', kind: 'tile', cssStyle: 'solid', w: 44, h: 20, body: "<path d='M12 2l2.6 5.5 6 .7-4.5 4 1.3 5.8L12 15l-5.4 3 1.3-5.8-4.5-4 6-.7z' fill='#ef4444' stroke='#facc15' stroke-width='1.4'/><circle cx='34' cy='10' r='5.5' fill='#fde047' stroke='#d97706' stroke-width='1.2'/>" },
  { id: 'noel_snow', cat: 'themed', name: 'Bông tuyết Noel', kind: 'tile', cssStyle: 'solid', w: 44, h: 18, body: "<g stroke='#0284c7' stroke-width='1.6' stroke-linecap='round'><path d='M11 3v12M5 9h12M7 5l8 8M15 5l-8 8'/></g><polygon points='33,3 39,14 27,14' fill='#16a34a' stroke='#14532d' stroke-width='1.1'/>" },
  { id: 'galaxy_band', cat: 'themed', name: 'Dải ngân hà', kind: 'tile', cssStyle: 'solid', w: 48, h: 16, body: "<path d='M0 8q12-5 24 0t24 0' fill='none' stroke='#a855f7' stroke-width='2' opacity='0.7'/><circle cx='12' cy='6' r='2.5' fill='#fde047'/><circle cx='26' cy='10' r='2' fill='#38bdf8'/><circle cx='39' cy='6' r='2.5' fill='#f472b6'/>" },
  { id: 'spring_wreath', cat: 'themed', name: 'Vòng hoa mùa xuân', kind: 'tile', cssStyle: 'solid', w: 48, h: 18, body: "<path d='M0 9q12-4 24 0t24 0' fill='none' stroke='#16a34a' stroke-width='1.6'/><circle cx='12' cy='9' r='4.2' fill='#f9a8d4' stroke='#db2777' stroke-width='1'/><circle cx='12' cy='9' r='1.8' fill='#fde047'/><circle cx='36' cy='9' r='4.2' fill='#fef08a' stroke='#ca8a04' stroke-width='1'/><circle cx='36' cy='9' r='1.8' fill='#fb923c'/>" },

  // 5. Nét mảnh Đen Trắng — Tối ưu In Photocopy (10)
  { id: 'bw_simple', cat: 'bw', name: 'Photocopy nét đứt sạch', kind: 'lineart', cssStyle: 'dashed', widthMul: 0.9 },
  { id: 'bw_classic', cat: 'bw', name: 'Photocopy nét liền chuẩn', kind: 'lineart', cssStyle: 'solid', widthMul: 0.9 },
  { id: 'bw_notebook', cat: 'bw', name: 'Photocopy vở sạch chữ đẹp', kind: 'lineart', cssStyle: 'double', widthMul: 1.6 },
  { id: 'bw_floral', cat: 'bw', name: 'Viền hoa tô màu (Đen trắng)', kind: 'lineart', cssStyle: 'solid', w: 42, h: 16, body: "<g fill='none' stroke='#000000' stroke-width='1.2'><circle cx='10' cy='8' r='4'/><circle cx='10' cy='8' r='1.5'/><path d='M16 8h10'/><circle cx='32' cy='8' r='4'/><circle cx='32' cy='8' r='1.5'/></g>" },
  { id: 'bw_stars', cat: 'bw', name: 'Viền sao tô màu (Đen trắng)', kind: 'lineart', cssStyle: 'solid', w: 38, h: 16, body: "<path d='M10 2l2.1 4.4 4.8.6-3.5 3.1.9 4.7-4.3-2.4-4.3 2.4.9-4.7-3.5-3.1 4.8-.6z' fill='none' stroke='#000000' stroke-width='1.2'/><circle cx='28' cy='8' r='3.5' fill='none' stroke='#000000' stroke-width='1.2'/>" },
  { id: 'bw_pencil', cat: 'bw', name: 'Viền bút chì (Đen trắng)', kind: 'lineart', cssStyle: 'solid', w: 44, h: 14, body: "<rect x='4' y='4' width='26' height='6' rx='1' fill='none' stroke='#000000' stroke-width='1.2'/><polygon points='30,4 38,7 30,10' fill='none' stroke='#000000' stroke-width='1.2'/>" },
  { id: 'bw_geo', cat: 'bw', name: 'Viền hình học (Đen trắng)', kind: 'lineart', cssStyle: 'solid', w: 36, h: 14, body: "<polygon points='9,2 16,7 9,12 2,7' fill='none' stroke='#000000' stroke-width='1.2'/><rect x='22' y='3' width='8' height='8' fill='none' stroke='#000000' stroke-width='1.2'/>" },
  { id: 'bw_dots', cat: 'bw', name: 'Viền chấm tròn (Đen trắng)', kind: 'lineart', cssStyle: 'solid', w: 24, h: 12, body: "<circle cx='6' cy='6' r='3' fill='none' stroke='#000000' stroke-width='1.3'/><circle cx='18' cy='6' r='1.6' fill='#000000'/>" },
  { id: 'bw_exam', cat: 'bw', name: 'Viền giấy kiểm tra chuẩn', kind: 'lineart', cssStyle: 'solid', radius: '4px', innerLine: true, widthMul: 1 },
  { id: 'bw_cutout', cat: 'bw', name: 'Viền nét đứt cắt dán', kind: 'lineart', cssStyle: 'dashed', w: 28, h: 10, body: "<path d='M2 5h12M18 5h8' stroke='#000000' stroke-width='1.5' stroke-dasharray='4 3'/>" },
]

export const PAGE_BORDERS = {
  ...Object.fromEntries(
    RAW_BORDERS.map((b) => [
      b.id,
      {
        ...b,
        img: b.body ? svgData(b.w, b.h, b.body) : null,
        cornerImg: b.cBody ? cornerSvg(b.cBody) : null,
        searchKey: normalizeVi(`${b.name} ${b.cat} ${b.id}`),
      },
    ]),
  ),
}
// Giữ alias tương thích ngược cho 2 ID cũ
PAGE_BORDERS.lanterns = PAGE_BORDERS.tet_apricot
PAGE_BORDERS.stars = PAGE_BORDERS.galaxy_band

export const PAGE_BORDER_LIST = RAW_BORDERS.map((b) => PAGE_BORDERS[b.id])
export const PAGE_BORDER_IDS = RAW_BORDERS.map((b) => b.id)

// Tương thích ngược cho code cũ dùng BORDER_TILES
export const BORDER_TILES = {
  ...Object.fromEntries(
    PAGE_BORDER_LIST.filter((b) => b.img).map((b) => [b.id, { w: b.w, h: b.h, img: b.img, lineArt: b.kind === 'lineart' }]),
  ),
}
BORDER_TILES.lanterns = BORDER_TILES.tet_apricot
BORDER_TILES.stars = BORDER_TILES.galaxy_band
