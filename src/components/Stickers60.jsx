import React from 'react'
import { STICKER_40_CATALOG, STICKER_40_DRAW } from './Stickers40Cute'
import { STICKER_G1_CATALOG, STICKER_G1_CATEGORIES, STICKER_G1_DRAW } from './StickersG1'

const S = { strokeLinecap: 'round', strokeLinejoin: 'round' }

export const STICKER_CATEGORIES = STICKER_G1_CATEGORIES

export const STICKER_CATALOG = STICKER_G1_CATALOG

const LEGACY_STICKER_CATALOG = [
  ...STICKER_40_CATALOG,
  // 1. Bạn nhỏ động vật (10)
  { id: 'stk_bee', name: 'Ong chăm chỉ', category: 'animals', keywords: 'ong cham chi con vat' },
  { id: 'stk_cat', name: 'Mèo con', category: 'animals', keywords: 'meo con thu cung' },
  { id: 'stk_rabbit', name: 'Thỏ trắng', category: 'animals', keywords: 'tho trang tai dai' },
  { id: 'stk_panda', name: 'Gấu trúc', category: 'animals', keywords: 'gau truc panda' },
  { id: 'stk_squirrel', name: 'Sóc nâu', category: 'animals', keywords: 'soc nau duoi xu' },
  { id: 'stk_fox', name: 'Cáo con', category: 'animals', keywords: 'cao con cam' },
  { id: 'stk_butterfly', name: 'Bướm xinh', category: 'animals', keywords: 'buom xinh canh hoa' },
  { id: 'stk_frog', name: 'Ếch xanh', category: 'animals', keywords: 'ech xanh ao sen' },
  { id: 'stk_dolphin', name: 'Cá heo', category: 'animals', keywords: 'ca heo bien xanh' },
  { id: 'stk_turtle', name: 'Rùa con', category: 'animals', keywords: 'rua con mai xanh' },

  // 2. Học tập & Trường lớp (10)
  { id: 'stk_pencil', name: 'Bút chì cười', category: 'school', keywords: 'but chi cuoi viet' },
  { id: 'stk_ruler', name: 'Thước kẻ', category: 'school', keywords: 'thuoc ke cm do do dai' },
  { id: 'stk_notebook', name: 'Quyển vở mở', category: 'school', keywords: 'quyen vo mo sach hoc' },
  { id: 'stk_backpack', name: 'Ba lô xinh', category: 'school', keywords: 'ba lo cap sach di hoc' },
  { id: 'stk_chalkboard', name: 'Bảng xanh', category: 'school', keywords: 'bang xanh lop hoc phan' },
  { id: 'stk_flag', name: 'Cờ thi đua', category: 'school', keywords: 'co thi dua do sao' },
  { id: 'stk_globe', name: 'Quả địa cầu', category: 'school', keywords: 'qua dia cau trai dat' },
  { id: 'stk_alarm', name: 'Đồng hồ báo thức', category: 'school', keywords: 'dong ho bao thuc gio' },
  { id: 'stk_magnifier', name: 'Kính lúp', category: 'school', keywords: 'kinh lup tim kiem kham pha' },
  { id: 'stk_crayons', name: 'Hộp bút màu', category: 'school', keywords: 'hop but mau to mau sap' },

  // 3. Thiên nhiên & Bốn mùa (10)
  { id: 'stk_sun', name: 'Mặt trời cười', category: 'nature', keywords: 'mat troi cuoi nang vang' },
  { id: 'stk_pinkcloud', name: 'Đám mây hồng', category: 'nature', keywords: 'dam may hong troi' },
  { id: 'stk_rainbow', name: 'Cầu vồng', category: 'nature', keywords: 'cau vong bay sac' },
  { id: 'stk_sunflower', name: 'Hoa hướng dương', category: 'nature', keywords: 'hoa huong duong vang' },
  { id: 'stk_mushroom', name: 'Cây nấm đỏ', category: 'nature', keywords: 'cay nam do rung' },
  { id: 'stk_clover', name: 'Cỏ bốn lá', category: 'nature', keywords: 'co bon la may man xanh' },
  { id: 'stk_moon', name: 'Trăng lưỡi liềm', category: 'nature', keywords: 'trang luoi liem dem' },
  { id: 'stk_happystar', name: 'Ngôi sao cười', category: 'nature', keywords: 'ngoi sao cuoi vang' },
  { id: 'stk_sprout', name: 'Hạt mầm xanh', category: 'nature', keywords: 'hat mam xanh cay non' },
  { id: 'stk_leaf', name: 'Chiếc lá non', category: 'nature', keywords: 'chiec la non xanh' },

  // 4. Trái cây & Đồ vật đếm số (10)
  { id: 'stk_apple', name: 'Táo đỏ', category: 'counting', keywords: 'tao do qua trai cay dem' },
  { id: 'stk_strawberry', name: 'Dâu tây', category: 'counting', keywords: 'dau tay do trai cay' },
  { id: 'stk_carrot', name: 'Cà rốt', category: 'counting', keywords: 'ca rot cu cam' },
  { id: 'stk_orange', name: 'Quả cam', category: 'counting', keywords: 'qua cam trai cay' },
  { id: 'stk_watermelon', name: 'Miếng dưa hấu', category: 'counting', keywords: 'dua hau do xanh' },
  { id: 'stk_grapes', name: 'Chùm nho', category: 'counting', keywords: 'chum nho tim' },
  { id: 'stk_lollipop', name: 'Kẹo mút', category: 'counting', keywords: 'keo mut ngot' },
  { id: 'stk_cupcake', name: 'Bánh cupcake', category: 'counting', keywords: 'banh cupcake kem' },
  { id: 'stk_balloon', name: 'Bóng bay', category: 'counting', keywords: 'bong bay do hong' },
  { id: 'stk_gift', name: 'Hộp quà', category: 'counting', keywords: 'hop qua no do' },

  // 5. Khen thưởng & Cảm xúc (10)
  { id: 'stk_score10', name: 'Hoa điểm 10', category: 'rewards', keywords: 'hoa diem 10 muoi khen thuong' },
  { id: 'stk_trophy', name: 'Cúp vô địch', category: 'rewards', keywords: 'cup vo dich vang chien thang' },
  { id: 'stk_medal', name: 'Huy chương vàng', category: 'rewards', keywords: 'huy chuong vang nhat' },
  { id: 'stk_sparklestar', name: 'Ngôi sao lấp lánh', category: 'rewards', keywords: 'ngoi sao lap lanh vang' },
  { id: 'stk_stamp_good', name: 'Tem "Giỏi lắm!"', category: 'rewards', keywords: 'tem gioi lam khen' },
  { id: 'stk_stamp_great', name: 'Tem "Tuyệt vời!"', category: 'rewards', keywords: 'tem tuyet voi khen' },
  { id: 'stk_stamp_try', name: 'Tem "Cố lên nhé!"', category: 'rewards', keywords: 'tem co len nhe dong vien' },
  { id: 'stk_face_happy', name: 'Mặt cười rất vui', category: 'rewards', keywords: 'mat cuoi rat vui cam xuc' },
  { id: 'stk_face_ok', name: 'Mặt bình thường', category: 'rewards', keywords: 'mat binh thuong cam xuc' },
  { id: 'stk_like', name: 'Biểu tượng Like', category: 'rewards', keywords: 'like ngon cai tuyet' },

  // 6. Phương tiện & Khám phá (10)
  { id: 'stk_train', name: 'Đầu tàu hỏa', category: 'vehicles', keywords: 'dau tau hoa xe lua' },
  { id: 'stk_car', name: 'Ô tô nhỏ', category: 'vehicles', keywords: 'o to nho xe hoi' },
  { id: 'stk_bike', name: 'Xe đạp', category: 'vehicles', keywords: 'xe dap hai banh' },
  { id: 'stk_sailboat', name: 'Thuyền buồm', category: 'vehicles', keywords: 'thuyen buom bien' },
  { id: 'stk_paperplane', name: 'Máy bay giấy', category: 'vehicles', keywords: 'may bay giay troi' },
  { id: 'stk_hotair', name: 'Khinh khí cầu', category: 'vehicles', keywords: 'khinh khi cau bay' },
  { id: 'stk_rocket', name: 'Tên lửa mini', category: 'vehicles', keywords: 'ten lua vu tru kham pha' },
  { id: 'stk_robot', name: 'Rô-bốt bạn đồng hành', category: 'vehicles', keywords: 'ro bot robot thong minh' },
  { id: 'stk_tent', name: 'Chiếc lều cắm trại', category: 'vehicles', keywords: 'leu cam trai da ngoai' },
  { id: 'stk_umbrella', name: 'Chiếc dù sắc màu', category: 'vehicles', keywords: 'chiec du o mua sac mau' },
]

export const STICKER_DRAW = {
  ...STICKER_G1_DRAW,
  ...STICKER_40_DRAW,
  // === 1. BẠN NHỎ ĐỘNG VẬT ===
  stk_bee: (<g {...S}>
    <ellipse cx="24" cy="18" rx="8" ry="12" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2.2" transform="rotate(-22 24 18)" />
    <ellipse cx="40" cy="18" rx="8" ry="12" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2.2" transform="rotate(22 40 18)" />
    <ellipse cx="32" cy="39" rx="18" ry="14" fill="#fbbf24" stroke="#78350f" strokeWidth="2.4" />
    <path d="M24 27v24M33 25v28" stroke="#78350f" strokeWidth="4.5" />
    <circle cx="43" cy="36" r="2.3" fill="#111" /><path d="M40 43c2 2 5 2 7 0" stroke="#78350f" strokeWidth="1.8" fill="none" />
    <path d="M14 40l-6 2" stroke="#78350f" strokeWidth="2.5" />
  </g>),
  stk_cat: (<g {...S}>
    <path d="M14 28L16 8l14 11zM50 28L48 8 34 19z" fill="#fdba74" stroke="#9a3412" strokeWidth="2.3" />
    <path d="M17 24l1-10 8 6zM47 24l-1-10-8 6z" fill="#fbcfe8" />
    <circle cx="32" cy="39" r="19" fill="#fed7aa" stroke="#9a3412" strokeWidth="2.3" />
    <circle cx="25" cy="36" r="2.6" fill="#111" /><circle cx="39" cy="36" r="2.6" fill="#111" />
    <path d="M30 42l2 2 2-2z" fill="#ec4899" /><path d="M27 47c2 2.5 8 2.5 10 0" stroke="#9a3412" strokeWidth="1.8" fill="none" />
    <path d="M8 40l10 2M8 46l10-1M56 40l-10 2M56 46l-10-1" stroke="#9a3412" strokeWidth="1.6" />
  </g>),
  stk_rabbit: (<g {...S}>
    <ellipse cx="23" cy="16" rx="6" ry="14" fill="#fff" stroke="#475569" strokeWidth="2.2" />
    <ellipse cx="41" cy="16" rx="6" ry="14" fill="#fff" stroke="#475569" strokeWidth="2.2" />
    <ellipse cx="23" cy="17" rx="2.8" ry="9" fill="#fbcfe8" /><ellipse cx="41" cy="17" rx="2.8" ry="9" fill="#fbcfe8" />
    <circle cx="32" cy="42" r="17" fill="#fff" stroke="#475569" strokeWidth="2.2" />
    <circle cx="26" cy="39" r="2.4" fill="#111" /><circle cx="38" cy="39" r="2.4" fill="#111" />
    <circle cx="20" cy="44" r="3" fill="#fbcfe8" opacity=".7" /><circle cx="44" cy="44" r="3" fill="#fbcfe8" opacity=".7" />
    <path d="M30 44l2 2 2-2z" fill="#f472b6" /><path d="M28 49c2 2 6 2 8 0" stroke="#475569" strokeWidth="1.8" fill="none" />
  </g>),
  stk_panda: (<g {...S}>
    <circle cx="15" cy="18" r="8" fill="#1e293b" /><circle cx="49" cy="18" r="8" fill="#1e293b" />
    <circle cx="32" cy="36" r="21" fill="#fff" stroke="#1e293b" strokeWidth="2.4" />
    <ellipse cx="23" cy="34" rx="6" ry="8" fill="#1e293b" transform="rotate(-15 23 34)" />
    <ellipse cx="41" cy="34" rx="6" ry="8" fill="#1e293b" transform="rotate(15 41 34)" />
    <circle cx="24" cy="33" r="2.2" fill="#fff" /><circle cx="40" cy="33" r="2.2" fill="#fff" />
    <ellipse cx="32" cy="42" rx="3.5" ry="2.2" fill="#1e293b" />
    <path d="M27 47c2.5 3 7.5 3 10 0" stroke="#1e293b" strokeWidth="2" fill="none" />
  </g>),
  stk_squirrel: (<g {...S}>
    <path d="M40 48c14-2 20-16 14-28-4-8-14-6-14 4 0 6 6 6 6 10 0 6-6 8-10 8" fill="#d97706" stroke="#78350f" strokeWidth="2.3" />
    <circle cx="24" cy="30" r="12" fill="#f59e0b" stroke="#78350f" strokeWidth="2.3" />
    <ellipse cx="20" cy="16" rx="4" ry="7" fill="#d97706" stroke="#78350f" strokeWidth="2" />
    <ellipse cx="28" cy="46" rx="12" ry="11" fill="#f59e0b" stroke="#78350f" strokeWidth="2.3" />
    <circle cx="21" cy="28" r="2.2" fill="#111" /><circle cx="14" cy="32" r="2" fill="#78350f" />
    <ellipse cx="16" cy="45" rx="4.5" ry="5.5" fill="#92400e" stroke="#451a03" strokeWidth="1.8" />
  </g>),
  stk_fox: (<g {...S}>
    <path d="M12 28L14 7l15 12zM52 28L50 7 35 19z" fill="#f97316" stroke="#9a3412" strokeWidth="2.3" />
    <path d="M12 32c0-10 9-16 20-16s20 6 20 16c0 12-12 22-20 24-8-2-20-12-20-24z" fill="#fb923c" stroke="#9a3412" strokeWidth="2.3" />
    <path d="M13 36c6 0 11 5 19 19-9-3-17-10-19-19zM51 36c-6 0-11 5-19 19 9-3 17-10 19-19z" fill="#fff7ed" />
    <circle cx="24" cy="34" r="2.5" fill="#111" /><circle cx="40" cy="34" r="2.5" fill="#111" />
    <circle cx="32" cy="48" r="3.2" fill="#1e293b" />
  </g>),
  stk_butterfly: (<g {...S}>
    <ellipse cx="19" cy="24" rx="13" ry="11" fill="#f472b6" stroke="#9d174d" strokeWidth="2.2" transform="rotate(-20 19 24)" />
    <ellipse cx="45" cy="24" rx="13" ry="11" fill="#f472b6" stroke="#9d174d" strokeWidth="2.2" transform="rotate(20 45 24)" />
    <ellipse cx="22" cy="42" rx="10" ry="8" fill="#fde047" stroke="#a16207" strokeWidth="2.2" transform="rotate(20 22 42)" />
    <ellipse cx="42" cy="42" rx="10" ry="8" fill="#fde047" stroke="#a16207" strokeWidth="2.2" transform="rotate(-20 42 42)" />
    <rect x="29" y="18" width="6" height="30" rx="3" fill="#475569" stroke="#1e293b" strokeWidth="2" />
    <path d="M30 18c-3-6-7-8-9-7M34 18c3-6 7-8 9-7" stroke="#1e293b" strokeWidth="2" fill="none" />
  </g>),
  stk_frog: (<g {...S}>
    <circle cx="20" cy="20" r="8" fill="#4ade80" stroke="#166534" strokeWidth="2.2" />
    <circle cx="44" cy="20" r="8" fill="#4ade80" stroke="#166534" strokeWidth="2.2" />
    <circle cx="20" cy="20" r="3.4" fill="#fff" /><circle cx="44" cy="20" r="3.4" fill="#fff" />
    <circle cx="20" cy="20" r="1.8" fill="#111" /><circle cx="44" cy="20" r="1.8" fill="#111" />
    <ellipse cx="32" cy="39" rx="21" ry="15" fill="#4ade80" stroke="#166534" strokeWidth="2.4" />
    <ellipse cx="32" cy="45" rx="13" ry="7" fill="#dcfce7" />
    <path d="M21 40c5 6 17 6 22 0" stroke="#166534" strokeWidth="2.2" fill="none" />
  </g>),
  stk_dolphin: (<g {...S}>
    <path d="M12 42c4-18 18-28 34-24 6 2 10 6 12 10-4 2-8 2-10 4 4 4 4 10-2 14-8 6-22 4-30-2l-8 6 4-8z" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.3" />
    <path d="M26 19l4-9 8 8" fill="#0ea5e9" stroke="#0369a1" strokeWidth="2.2" />
    <circle cx="45" cy="27" r="2.3" fill="#111" /><path d="M22 40c8 4 18 4 24 0" stroke="#e0f2fe" strokeWidth="2.5" fill="none" />
  </g>),
  stk_turtle: (<g {...S}>
    <circle cx="52" cy="35" r="7" fill="#86efac" stroke="#166534" strokeWidth="2.2" />
    <circle cx="54" cy="33" r="1.8" fill="#111" />
    <rect x="16" y="44" width="7" height="9" rx="3" fill="#86efac" stroke="#166534" strokeWidth="2" />
    <rect x="37" y="44" width="7" height="9" rx="3" fill="#86efac" stroke="#166534" strokeWidth="2" />
    <path d="M10 44c0-15 10-25 22-25s18 10 18 25z" fill="#22c55e" stroke="#14532d" strokeWidth="2.4" />
    <path d="M18 32h24M24 21l-4 23M36 21l4 23" stroke="#14532d" strokeWidth="1.8" fill="none" />
  </g>),

  // === 2. HỌC TẬP & TRƯỜNG LỚP ===
  stk_pencil: (<g {...S}>
    <polygon points="10,54 15,39 45,9 55,19 25,49" fill="#fbbf24" stroke="#92400e" strokeWidth="2.3" />
    <polygon points="10,54 15,39 25,49" fill="#fef3c7" stroke="#92400e" strokeWidth="2.2" />
    <polygon points="10,54 13,47 17,51" fill="#1e293b" />
    <polygon points="45,9 50,4 60,14 55,19" fill="#f472b6" stroke="#9d174d" strokeWidth="2.2" />
    <circle cx="32" cy="30" r="1.8" fill="#111" /><circle cx="38" cy="34" r="1.8" fill="#111" />
    <path d="M31 35c2 2 5 2 6 0" stroke="#78350f" strokeWidth="1.6" fill="none" />
  </g>),
  stk_ruler: (<g {...S}>
    <rect x="6" y="20" width="52" height="24" rx="4" fill="#fde047" stroke="#a16207" strokeWidth="2.4" />
    {[14, 22, 30, 38, 46, 54].map((x, i) => (
      <line key={x} x1={x} y1="20" x2={x} y2={i % 2 === 0 ? 32 : 28} stroke="#a16207" strokeWidth="2.2" />
    ))}
  </g>),
  stk_notebook: (<g {...S}>
    <path d="M32 16C24 10 14 10 8 13v38c6-3 16-3 24 3 8-6 18-6 24-3V13c-6-3-16-3-24 3z" fill="#fffbeb" stroke="#b45309" strokeWidth="2.4" />
    <path d="M32 16v38M14 23h12M14 31h12M14 39h10M38 23h12M38 31h12M38 39h10" stroke="#0284c7" strokeWidth="2" />
  </g>),
  stk_backpack: (<g {...S}>
    <path d="M23 16a9 9 0 0 1 18 0" fill="none" stroke="#1d4ed8" strokeWidth="3" />
    <rect x="13" y="16" width="38" height="40" rx="12" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="2.4" />
    <rect x="20" y="34" width="24" height="16" rx="5" fill="#93c5fd" stroke="#1e3a8a" strokeWidth="2" />
    <path d="M20 40h24" stroke="#1e3a8a" strokeWidth="2" /><circle cx="32" cy="40" r="2.2" fill="#fde047" />
  </g>),
  stk_chalkboard: (<g {...S}>
    <rect x="8" y="12" width="48" height="36" rx="4" fill="#15803d" stroke="#92400e" strokeWidth="4" />
    <text x="32" y="35" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">2+3=5</text>
    <rect x="20" y="48" width="24" height="4" rx="2" fill="#d97706" />
  </g>),
  stk_flag: (<g {...S}>
    <line x1="16" y1="8" x2="16" y2="58" stroke="#78350f" strokeWidth="3.5" />
    <path d="M16 10h36l-8 12 8 12H16z" fill="#ef4444" stroke="#991b1b" strokeWidth="2.2" />
    <polygon points="31,15 33,20 38,20 34,23 35,28 31,25 27,28 28,23 24,20 29,20" fill="#fde047" />
  </g>),
  stk_globe: (<g {...S}>
    <circle cx="32" cy="27" r="17" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.4" />
    <path d="M23 16c4 4 2 10 8 12s6 8 2 13M38 14c-2 5 4 7 6 12" fill="none" stroke="#4ade80" strokeWidth="5" />
    <path d="M18 44c8 6 20 6 28 0M32 48v8M22 56h20" stroke="#78350f" strokeWidth="2.8" fill="none" />
  </g>),
  stk_alarm: (<g {...S}>
    <circle cx="16" cy="16" r="7" fill="#fbbf24" stroke="#92400e" strokeWidth="2.2" />
    <circle cx="48" cy="16" r="7" fill="#fbbf24" stroke="#92400e" strokeWidth="2.2" />
    <circle cx="32" cy="35" r="20" fill="#ef4444" stroke="#991b1b" strokeWidth="2.4" />
    <circle cx="32" cy="35" r="15" fill="#fff" />
    <path d="M32 35V25M32 35l8 4M18 52l-4 5M46 52l4 5" stroke="#1e293b" strokeWidth="2.6" />
  </g>),
  stk_magnifier: (<g {...S}>
    <circle cx="27" cy="27" r="16" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3.2" />
    <path d="M20 21a9 9 0 0 1 11-2" fill="none" stroke="#fff" strokeWidth="3" />
    <path d="M39 39l15 15" stroke="#92400e" strokeWidth="6" />
  </g>),
  stk_crayons: (<g {...S}>
    {[['#ef4444', 16], ['#facc15', 26], ['#22c55e', 36], ['#3b82f6', 46]].map(([c, x]) => (
      <g key={x}>
        <polygon points={`${x - 4},24 ${x},12 ${x + 4},24`} fill={c} stroke="#1e293b" strokeWidth="1.6" />
        <rect x={x - 4} y="24" width="8" height="28" rx="1.5" fill={c} stroke="#1e293b" strokeWidth="1.6" />
      </g>
    ))}
    <rect x="10" y="34" width="44" height="22" rx="4" fill="#fde68a" stroke="#b45309" strokeWidth="2.2" />
  </g>),

  // === 3. THIÊN NHIÊN & BỐN MÙA ===
  stk_sun: (<g {...S}>
    {Array.from({ length: 8 }).map((_, i) => {
      const a = (i * Math.PI) / 4
      return <line key={i} x1={32 + 19 * Math.cos(a)} y1={32 + 19 * Math.sin(a)} x2={32 + 28 * Math.cos(a)} y2={32 + 28 * Math.sin(a)} stroke="#f59e0b" strokeWidth="3.5" />
    })}
    <circle cx="32" cy="32" r="15" fill="#fde047" stroke="#b45309" strokeWidth="2.4" />
    <circle cx="27" cy="29" r="2" fill="#78350f" /><circle cx="37" cy="29" r="2" fill="#78350f" />
    <path d="M26 36c3 4 9 4 12 0" stroke="#78350f" strokeWidth="2" fill="none" />
  </g>),
  stk_pinkcloud: (<g {...S}>
    <path d="M18 46a11 11 0 0 1-1-22 14 14 0 0 1 28-2 10 10 0 0 1 1 24z" fill="#fce7f3" stroke="#db2777" strokeWidth="2.4" />
    <circle cx="26" cy="34" r="2" fill="#831843" /><circle cx="38" cy="34" r="2" fill="#831843" />
    <path d="M29 39c2 2 4 2 6 0" stroke="#831843" strokeWidth="1.8" fill="none" />
  </g>),
  stk_rainbow: (<g {...S}>
    <path d="M8 48a24 24 0 0 1 48 0" fill="none" stroke="#ef4444" strokeWidth="5" />
    <path d="M13 48a19 19 0 0 1 38 0" fill="none" stroke="#facc15" strokeWidth="5" />
    <path d="M18 48a14 14 0 0 1 28 0" fill="none" stroke="#22c55e" strokeWidth="5" />
    <path d="M23 48a9 9 0 0 1 18 0" fill="none" stroke="#38bdf8" strokeWidth="5" />
  </g>),
  stk_sunflower: (<g {...S}>
    <line x1="32" y1="36" x2="32" y2="59" stroke="#15803d" strokeWidth="3.5" />
    {Array.from({ length: 10 }).map((_, i) => {
      const a = (i * 36 * Math.PI) / 180
      return <ellipse key={i} cx={32 + 14 * Math.cos(a)} cy={26 + 14 * Math.sin(a)} rx="5.5" ry="9" fill="#facc15" stroke="#a16207" strokeWidth="1.6" transform={`rotate(${i * 36 + 90} ${32 + 14 * Math.cos(a)} ${26 + 14 * Math.sin(a)})`} />
    })}
    <circle cx="32" cy="26" r="10" fill="#78350f" stroke="#451a03" strokeWidth="2" />
  </g>),
  stk_mushroom: (<g {...S}>
    <rect x="24" y="34" width="16" height="22" rx="6" fill="#fef3c7" stroke="#92400e" strokeWidth="2.2" />
    <path d="M10 36C10 17 20 9 32 9s22 8 22 27z" fill="#ef4444" stroke="#991b1b" strokeWidth="2.4" />
    <circle cx="22" cy="23" r="3.5" fill="#fff" /><circle cx="36" cy="18" r="4" fill="#fff" /><circle cx="43" cy="29" r="3" fill="#fff" />
  </g>),
  stk_clover: (<g {...S}>
    <path d="M32 34c0 12 4 20 8 24" fill="none" stroke="#15803d" strokeWidth="3.2" />
    <circle cx="23" cy="23" r="10" fill="#4ade80" stroke="#166534" strokeWidth="2.2" />
    <circle cx="41" cy="23" r="10" fill="#4ade80" stroke="#166534" strokeWidth="2.2" />
    <circle cx="23" cy="39" r="10" fill="#22c55e" stroke="#166534" strokeWidth="2.2" />
    <circle cx="41" cy="39" r="10" fill="#22c55e" stroke="#166534" strokeWidth="2.2" />
  </g>),
  stk_moon: (<g {...S}>
    <path d="M44 14a22 22 0 1 0 6 34 17 17 0 1 1-6-34z" fill="#fde047" stroke="#a16207" strokeWidth="2.4" />
    <circle cx="48" cy="20" r="2.5" fill="#facc15" /><circle cx="52" cy="32" r="2" fill="#facc15" />
  </g>),
  stk_happystar: (<g {...S}>
    <path d="M32 5l8 18 19 2-14 13 4 19-17-10-17 10 4-19L5 25l19-2z" fill="#fde047" stroke="#b45309" strokeWidth="2.4" />
    <circle cx="27" cy="31" r="2" fill="#78350f" /><circle cx="37" cy="31" r="2" fill="#78350f" />
    <path d="M27 37c2.5 3 7.5 3 10 0" stroke="#78350f" strokeWidth="2" fill="none" />
  </g>),
  stk_sprout: (<g {...S}>
    <path d="M32 56V28" stroke="#15803d" strokeWidth="3.5" />
    <path d="M32 30C20 28 12 20 14 12c10 0 18 8 18 18z" fill="#4ade80" stroke="#166534" strokeWidth="2.2" />
    <path d="M32 34C44 32 52 24 50 16c-10 0-18 8-18 18z" fill="#86efac" stroke="#166534" strokeWidth="2.2" />
    <ellipse cx="32" cy="56" rx="14" ry="4" fill="#a16207" />
  </g>),
  stk_leaf: (<g {...S}>
    <path d="M12 52C12 24 28 10 54 10c0 26-14 42-42 42z" fill="#4ade80" stroke="#166534" strokeWidth="2.4" />
    <path d="M12 52L46 18M24 40l-2-10M34 30l-2-10M28 36l10 2" stroke="#166534" strokeWidth="2" />
  </g>),

  // === 4. TRÁI CÂY & ĐỒ VẬT ĐẾM SỐ ===
  stk_apple: (<g {...S}>
    <path d="M32 18c-8-6-22-2-22 14 0 14 10 26 22 22 12 4 22-8 22-22 0-16-14-20-22-14z" fill="#ef4444" stroke="#991b1b" strokeWidth="2.4" />
    <path d="M32 18c0-5 1-9 4-12" stroke="#78350f" strokeWidth="3" />
    <path d="M34 12c6-6 14-4 14-4-1 6-8 9-14 4z" fill="#4ade80" stroke="#166534" strokeWidth="2" />
  </g>),
  stk_strawberry: (<g {...S}>
    <path d="M16 24c0-7 8-10 16-10s16 3 16 10c0 14-9 32-16 32S16 38 16 24z" fill="#f43f5e" stroke="#9f1239" strokeWidth="2.4" />
    <path d="M22 14l10 6 10-6-4-6-6 4-6-4z" fill="#22c55e" stroke="#166534" strokeWidth="2" />
    {[[24, 28], [32, 26], [40, 28], [28, 38], [36, 38], [32, 47]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.5" fill="#fef08a" />)}
  </g>),
  stk_carrot: (<g {...S}>
    <path d="M32 60L19 25c0-4 26-4 26 0z" fill="#fb923c" stroke="#9a3412" strokeWidth="2.4" />
    <path d="M24 34h8M30 43h8M27 51h6" stroke="#9a3412" strokeWidth="2" />
    <path d="M32 23c-6-6-8-12-6-16 6 2 8 8 6 16zM32 23c2-8 8-12 12-12-1 6-5 11-12 12z" fill="#4ade80" stroke="#166534" strokeWidth="2" />
  </g>),
  stk_orange: (<g {...S}>
    <circle cx="32" cy="36" r="20" fill="#fb923c" stroke="#c2410c" strokeWidth="2.4" />
    <path d="M32 16c0-4 2-7 5-9" stroke="#78350f" strokeWidth="2.8" />
    <path d="M34 12c6-5 13-3 13-3-1 6-7 8-13 3z" fill="#4ade80" stroke="#166534" strokeWidth="2" />
    <circle cx="25" cy="29" r="3" fill="#fed7aa" opacity=".7" />
  </g>),
  stk_watermelon: (<g {...S}>
    <path d="M8 26a24 24 0 0 0 48 0z" fill="#22c55e" stroke="#166534" strokeWidth="2.4" />
    <path d="M13 26a19 19 0 0 0 38 0z" fill="#f43f5e" />
    {[[24, 33], [32, 37], [40, 33], [28, 29], [36, 29]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.8" fill="#1e293b" />)}
  </g>),
  stk_grapes: (<g {...S}>
    <path d="M32 8v10M32 12c6-5 12-3 12-3-1 5-6 7-12 3z" fill="#4ade80" stroke="#166534" strokeWidth="2" />
    {[[24, 24], [32, 24], [40, 24], [28, 34], [36, 34], [32, 44]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="7" fill="#a855f7" stroke="#6b21a8" strokeWidth="2" />
    ))}
  </g>),
  stk_lollipop: (<g {...S}>
    <line x1="32" y1="38" x2="32" y2="59" stroke="#94a3b8" strokeWidth="3.5" />
    <circle cx="32" cy="24" r="16" fill="#f472b6" stroke="#9d174d" strokeWidth="2.4" />
    <path d="M32 24a4 4 0 0 1 8 0 8 8 0 0 1-16 0 12 12 0 0 1 24 0" fill="none" stroke="#fff" strokeWidth="2.6" />
  </g>),
  stk_cupcake: (<g {...S}>
    <polygon points="16,34 48,34 43,56 21,56" fill="#fbbf24" stroke="#92400e" strokeWidth="2.3" />
    <path d="M14 34c0-10 8-16 18-16s18 6 18 16z" fill="#fbcfe8" stroke="#be185d" strokeWidth="2.3" />
    <circle cx="32" cy="14" r="5" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
  </g>),
  stk_balloon: (<g {...S}>
    <ellipse cx="32" cy="24" rx="16" ry="19" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.4" />
    <ellipse cx="25" cy="18" rx="4" ry="7" fill="#fff" opacity=".55" transform="rotate(-18 25 18)" />
    <path d="M32 43l-3 5h6z" fill="#0369a1" /><path d="M32 48c-4 4 4 8 0 13" stroke="#475569" strokeWidth="2" fill="none" />
  </g>),
  stk_gift: (<g {...S}>
    <rect x="12" y="24" width="40" height="32" rx="4" fill="#fb7185" stroke="#9f1239" strokeWidth="2.4" />
    <rect x="10" y="18" width="44" height="9" rx="3" fill="#f43f5e" stroke="#9f1239" strokeWidth="2.2" />
    <rect x="28" y="18" width="8" height="38" fill="#fde047" stroke="#a16207" strokeWidth="1.8" />
    <path d="M32 18c-8-10-16-4-10 0M32 18c8-10 16-4 10 0" fill="#fde047" stroke="#a16207" strokeWidth="2" />
  </g>),

  // === 5. KHEN THƯỞNG & CẢM XÚC ===
  stk_score10: (<g {...S}>
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
      <circle key={a} cx={32 + 16 * Math.cos((a * Math.PI) / 180)} cy={32 + 16 * Math.sin((a * Math.PI) / 180)} r="9" fill="#fb7185" stroke="#be123c" strokeWidth="1.8" />
    ))}
    <circle cx="32" cy="32" r="14" fill="#fef08a" stroke="#b45309" strokeWidth="2.2" />
    <text x="32" y="38" textAnchor="middle" fontSize="16" fontWeight="900" fill="#dc2626">10</text>
  </g>),
  stk_trophy: (<g {...S}>
    <path d="M18 12h28v16c0 9-6 15-14 15s-14-6-14-15z" fill="#facc15" stroke="#a16207" strokeWidth="2.4" />
    <path d="M18 16H9c0 9 4 13 9 13M46 16h9c0 9-4 13-9 13" fill="none" stroke="#a16207" strokeWidth="2.6" />
    <rect x="28" y="43" width="8" height="8" fill="#eab308" stroke="#a16207" strokeWidth="2" />
    <rect x="19" y="51" width="26" height="6" rx="2" fill="#92400e" />
  </g>),
  stk_medal: (<g {...S}>
    <polygon points="20,8 28,8 32,26 24,26" fill="#ef4444" stroke="#991b1b" strokeWidth="1.8" />
    <polygon points="44,8 36,8 32,26 40,26" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="1.8" />
    <circle cx="32" cy="40" r="16" fill="#facc15" stroke="#a16207" strokeWidth="2.6" />
    <path d="M32 30l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#fffbeb" stroke="#b45309" strokeWidth="1.4" />
  </g>),
  stk_sparklestar: (<g {...S}>
    <path d="M32 6l7 16 17 2-13 12 4 17-15-9-15 9 4-17L8 24l17-2z" fill="#facc15" stroke="#a16207" strokeWidth="2.4" />
    <path d="M52 8v8M48 12h8M10 48v6M7 51h6" stroke="#f59e0b" strokeWidth="2.4" />
  </g>),
  stk_stamp_good: (<g {...S}>
    <rect x="5" y="16" width="54" height="32" rx="10" fill="#fef08a" stroke="#d97706" strokeWidth="2.6" strokeDasharray="4 2" />
    <text x="32" y="36" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#b45309">Giỏi lắm!</text>
  </g>),
  stk_stamp_great: (<g {...S}>
    <rect x="4" y="16" width="56" height="32" rx="16" fill="#dcfce7" stroke="#15803d" strokeWidth="2.6" />
    <text x="32" y="36" textAnchor="middle" fontSize="11" fontWeight="900" fill="#166534">Tuyệt vời!</text>
  </g>),
  stk_stamp_try: (<g {...S}>
    <rect x="4" y="16" width="56" height="32" rx="10" fill="#fce7f3" stroke="#db2777" strokeWidth="2.6" />
    <text x="32" y="36" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#be185d">Cố lên nhé!</text>
  </g>),
  stk_face_happy: (<g {...S}>
    <circle cx="32" cy="32" r="24" fill="#fde047" stroke="#a16207" strokeWidth="2.6" />
    <circle cx="23" cy="27" r="3" fill="#1e293b" /><circle cx="41" cy="27" r="3" fill="#1e293b" />
    <path d="M20 37c4 8 20 8 24 0" stroke="#1e293b" strokeWidth="3" fill="none" />
  </g>),
  stk_face_ok: (<g {...S}>
    <circle cx="32" cy="32" r="24" fill="#fed7aa" stroke="#c2410c" strokeWidth="2.6" />
    <circle cx="23" cy="27" r="3" fill="#1e293b" /><circle cx="41" cy="27" r="3" fill="#1e293b" />
    <line x1="22" y1="41" x2="42" y2="41" stroke="#1e293b" strokeWidth="3" />
  </g>),
  stk_like: (<g {...S}>
    <rect x="8" y="28" width="12" height="26" rx="3" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="2.2" />
    <path d="M20 30l9-18c3 0 6 3 5 9l-1 7h17c4 0 6 4 5 8l-3 13c-1 3-3 5-7 5H20z" fill="#fde047" stroke="#a16207" strokeWidth="2.4" />
  </g>),

  // === 6. PHƯƠNG TIỆN & KHÁM PHÁ ===
  stk_train: (<g {...S}>
    <rect x="12" y="10" width="9" height="12" rx="2" fill="#475569" stroke="#1e293b" strokeWidth="2" />
    <rect x="6" y="22" width="38" height="25" rx="4" fill="#ef4444" stroke="#991b1b" strokeWidth="2.3" />
    <rect x="44" y="14" width="14" height="33" rx="3" fill="#f97316" stroke="#9a3412" strokeWidth="2.3" />
    <rect x="47" y="19" width="8" height="9" rx="2" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.6" />
    {[16, 32, 51].map((x) => <circle key={x} cx={x} cy="51" r="5.5" fill="#334155" stroke="#0f172a" strokeWidth="2" />)}
  </g>),
  stk_car: (<g {...S}>
    <path d="M14 32l6-12h24l6 12z" fill="#bae6fd" stroke="#0369a1" strokeWidth="2.2" />
    <rect x="6" y="32" width="52" height="16" rx="6" fill="#f43f5e" stroke="#9f1239" strokeWidth="2.3" />
    <circle cx="18" cy="49" r="6" fill="#334155" stroke="#0f172a" strokeWidth="2" />
    <circle cx="46" cy="49" r="6" fill="#334155" stroke="#0f172a" strokeWidth="2" />
  </g>),
  stk_bike: (<g {...S}>
    <circle cx="16" cy="44" r="10" fill="none" stroke="#1e293b" strokeWidth="3" />
    <circle cx="48" cy="44" r="10" fill="none" stroke="#1e293b" strokeWidth="3" />
    <path d="M16 44l14-16h14l4 16M30 28l4 16H16M26 24h8M42 20h6" fill="none" stroke="#0ea5e9" strokeWidth="2.8" />
  </g>),
  stk_sailboat: (<g {...S}>
    <path d="M10 43h44l-7 11H17z" fill="#f97316" stroke="#9a3412" strokeWidth="2.3" />
    <line x1="32" y1="10" x2="32" y2="43" stroke="#78350f" strokeWidth="2.8" />
    <polygon points="32,11 50,38 32,38" fill="#fef08a" stroke="#a16207" strokeWidth="2" />
    <polygon points="30,17 15,38 30,38" fill="#bae6fd" stroke="#0369a1" strokeWidth="2" />
  </g>),
  stk_paperplane: (<g {...S}>
    <polygon points="6,30 58,10 42,54 28,38" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.4" />
    <path d="M58 10L28 38v12l7-8" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
  </g>),
  stk_hotair: (<g {...S}>
    <path d="M32 6c-14 0-22 10-22 22 0 11 10 18 14 20h16c4-2 14-9 14-20 0-12-8-22-22-22z" fill="#fb7185" stroke="#9f1239" strokeWidth="2.3" />
    <path d="M32 6c-7 8-7 34 0 42M32 6c7 8 7 34 0 42" fill="none" stroke="#fde047" strokeWidth="2.4" />
    <rect x="25" y="51" width="14" height="8" rx="2" fill="#d97706" stroke="#78350f" strokeWidth="2" />
  </g>),
  stk_rocket: (<g {...S}>
    <path d="M32 6c9 8 12 20 12 34H20c0-14 3-26 12-34z" fill="#f8fafc" stroke="#334155" strokeWidth="2.4" />
    <path d="M20 32l-9 10h9M44 32l9 10h-9" fill="#ef4444" stroke="#991b1b" strokeWidth="2.2" />
    <circle cx="32" cy="24" r="5.5" fill="#38bdf8" stroke="#0369a1" strokeWidth="2" />
    <path d="M26 42c2 9 6 14 6 14s4-5 6-14z" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
  </g>),
  stk_robot: (<g {...S}>
    <line x1="32" y1="6" x2="32" y2="16" stroke="#475569" strokeWidth="2.5" />
    <circle cx="32" cy="6" r="3.5" fill="#f43f5e" />
    <rect x="13" y="16" width="38" height="28" rx="8" fill="#cbd5e1" stroke="#334155" strokeWidth="2.4" />
    <circle cx="24" cy="29" r="5" fill="#fff" stroke="#334155" strokeWidth="2" /><circle cx="40" cy="29" r="5" fill="#fff" stroke="#334155" strokeWidth="2" />
    <circle cx="24" cy="29" r="2.2" fill="#0ea5e9" /><circle cx="40" cy="29" r="2.2" fill="#0ea5e9" />
    <path d="M25 38h14" stroke="#334155" strokeWidth="2.4" />
    <rect x="20" y="46" width="24" height="12" rx="4" fill="#94a3b8" stroke="#334155" strokeWidth="2.2" />
  </g>),
  stk_tent: (<g {...S}>
    <polygon points="32,12 56,52 8,52" fill="#4ade80" stroke="#166534" strokeWidth="2.4" />
    <polygon points="32,28 42,52 22,52" fill="#fef08a" stroke="#166534" strokeWidth="2" />
    <path d="M32 12V6l8 3-8 3" fill="#ef4444" stroke="#991b1b" strokeWidth="1.6" />
  </g>),
  stk_umbrella: (<g {...S}>
    <path d="M8 34a24 24 0 0 1 48 0z" fill="#a855f7" stroke="#6b21a8" strokeWidth="2.4" />
    <path d="M20 34a12 24 0 0 1 24 0z" fill="#fde047" stroke="#a16207" strokeWidth="1.8" />
    <path d="M32 10v40a5 5 0 0 1-10 0" fill="none" stroke="#78350f" strokeWidth="3" />
  </g>),
}

export const STICKER_MAP = Object.fromEntries([...LEGACY_STICKER_CATALOG, ...STICKER_G1_CATALOG].map((s) => [s.id, s]))

export function Sticker60Svg({ id, size = '100%', lineArt = false, className = '' }) {
  const draw = STICKER_DRAW[id]
  if (!draw) return null
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={`${lineArt ? 'svg-lineart' : ''} ${className}`}
      style={{ background: 'transparent' }}
      role="img"
      aria-label={STICKER_MAP[id]?.name || id}
    >
      {draw}
    </svg>
  )
}
