// Bộ màu pastel, chuyển sắc, 50 họa tiết nền lặp lại và ảnh nền cảnh quan lớp 2 cho tờ A4.
export {
  BG_PATTERNS,
  BG_PATTERN_IDS,
  BG_PATTERN_LIST,
  PATTERN_CATEGORIES,
  PAGE_BORDERS,
  PAGE_BORDER_LIST,
  BORDER_CATEGORIES,
} from '../data/patternsAndBorders'

export const PASTEL_COLORS = [
  { id: 'white', name: 'Trắng tinh', color: '#ffffff' },
  { id: 'cream', name: 'Kem ấm', color: '#fffbeb' },
  { id: 'pink', name: 'Hồng phấn', color: '#fdf2f8' },
  { id: 'mint', name: 'Xanh bạc hà', color: '#ecfdf5' },
  { id: 'sky', name: 'Xanh trời nhạt', color: '#f0f9ff' },
  { id: 'lemon', name: 'Vàng chanh', color: '#fefce8' },
  { id: 'lavender', name: 'Tím lavender', color: '#f5f3ff' },
]

export const GRADIENT_PRESETS = [
  { name: 'Bình minh', c1: '#fffbeb', c2: '#fce7f3' },
  { name: 'Bầu trời', c1: '#e0f2fe', c2: '#ecfdf5' },
  { name: 'Kẹo ngọt', c1: '#fdf2f8', c2: '#ede9fe' },
  { name: 'Nắng sớm', c1: '#fef9c3', c2: '#dcfce7' },
]

export const GRADIENT_DIRS = [
  { id: '180deg', label: 'Dọc ↓' },
  { id: '90deg', label: 'Ngang →' },
  { id: '135deg', label: 'Chéo ↘' },
]

// Thư viện 4 ảnh nền cảnh quan lớp 2 dựng sẵn bằng SVG (nét dịu, không rối mắt)
export const SCENIC_BACKGROUNDS = [
  {
    id: 'meadow',
    name: 'Đồng cỏ xanh',
    src: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 794 1123" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0f2fe"/><stop offset="0.72" stop-color="#f0fdf4"/><stop offset="1" stop-color="#dcfce7"/></linearGradient></defs>
      <rect width="794" height="1123" fill="url(#sky)"/>
      <circle cx="690" cy="110" r="54" fill="#fde047" opacity="0.7"/>
      <path d="M90 130a24 24 0 0 1 0-48 32 32 0 0 1 60-4 22 22 0 0 1 4 52z" fill="#fff" opacity="0.85"/>
      <path d="M460 175a18 18 0 0 1 0-36 26 26 0 0 1 48-3 18 18 0 0 1 3 39z" fill="#fff" opacity="0.75"/>
      <path d="M0 980Q200 905 420 965T794 940V1123H0z" fill="#bbf7d0"/>
      <path d="M0 1030Q260 970 520 1020T794 1005V1123H0z" fill="#86efac" opacity="0.75"/>
    </svg>`)}`,
  },
  {
    id: 'sky',
    name: 'Bầu trời mây',
    src: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 794 1123" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="s2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bae6fd"/><stop offset="0.55" stop-color="#e0f2fe"/><stop offset="1" stop-color="#fffbeb"/></linearGradient></defs>
      <rect width="794" height="1123" fill="url(#s2)"/>
      <path d="M-40 310A420 260 0 0 1 834 310" fill="none" stroke="#fda4af" stroke-width="18" opacity="0.3"/>
      <path d="M-22 310A402 242 0 0 1 816 310" fill="none" stroke="#fde047" stroke-width="18" opacity="0.3"/>
      <path d="M-4 310A384 224 0 0 1 798 310" fill="none" stroke="#86efac" stroke-width="18" opacity="0.3"/>
      <path d="M60 980a36 36 0 0 1 0-72 48 48 0 0 1 92-6 34 34 0 0 1 6 78z" fill="#fff" opacity="0.8"/>
      <path d="M520 1030a32 32 0 0 1 0-64 42 42 0 0 1 82-5 30 30 0 0 1 5 69z" fill="#fff" opacity="0.8"/>
    </svg>`)}`,
  },
  {
    id: 'ocean',
    name: 'Đại dương xanh',
    src: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 794 1123" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="oc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0f2fe"/><stop offset="0.7" stop-color="#bae6fd"/><stop offset="1" stop-color="#7dd3fc"/></linearGradient></defs>
      <rect width="794" height="1123" fill="url(#oc)"/>
      <circle cx="110" cy="240" r="14" fill="#fff" opacity="0.5"/><circle cx="145" cy="195" r="9" fill="#fff" opacity="0.5"/>
      <circle cx="670" cy="340" r="16" fill="#fff" opacity="0.45"/><circle cx="640" cy="295" r="8" fill="#fff" opacity="0.5"/>
      <path d="M0 1005Q190 955 397 1000T794 990V1123H0z" fill="#fef3c7"/>
      <path d="M60 1123c-10-48 16-80 2-120M90 1123c10-42-12-70 4-105M710 1123c-12-52 14-82-2-125" fill="none" stroke="#34d399" stroke-width="14" stroke-linecap="round" opacity="0.55"/>
    </svg>`)}`,
  },
  {
    id: 'chalkboard',
    name: 'Bảng xanh lớp học',
    src: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 794 1123" preserveAspectRatio="xMidYMid slice">
      <rect width="794" height="1123" fill="#ecfdf5"/>
      <rect x="20" y="20" width="754" height="1083" rx="20" fill="none" stroke="#a7f3d0" stroke-width="14"/>
      <path d="M40 1085h714" stroke="#d97706" stroke-width="10" stroke-linecap="round" opacity="0.45"/>
      <rect x="610" y="1068" width="44" height="12" rx="3" fill="#fff" stroke="#94a3b8" stroke-width="1.5"/>
      <rect x="664" y="1068" width="32" height="12" rx="3" fill="#fde047" stroke="#ca8a04" stroke-width="1.5"/>
    </svg>`)}`,
  },
]
