import React from 'react'

const S = { strokeLinecap: 'round', strokeLinejoin: 'round' }

export const STICKER_40_CATEGORIES = [
  { id: 'chibi_pets', label: 'Thú cưng Chibi' },
  { id: 'smiling_food', label: 'Trái cây & Bánh cười' },
  { id: 'cute_weather', label: 'Thiên nhiên ngộ nghĩnh' },
  { id: 'grade2_stamps', label: 'Nhãn dán Động viên' },
]

export const STICKER_40_CATALOG = [
  // 1. Thú cưng Chibi ngây thơ (10)
  { id: 'c40_puppy', name: 'Cún con tai cụp', category: 'chibi_pets', keywords: 'cun con cho tai cup chibi' },
  { id: 'c40_sleepycat', name: 'Mèo tam thể ngủ', category: 'chibi_pets', keywords: 'meo tam the nam ngu chibi' },
  { id: 'c40_teddy', name: 'Gấu bông ôm tim', category: 'chibi_pets', keywords: 'gau bong om trai tim chibi' },
  { id: 'c40_duckhat', name: 'Vịt vàng đội mũ', category: 'chibi_pets', keywords: 'vit vang doi mu chibi' },
  { id: 'c40_pinkbunny', name: 'Thỏ hồng cà rốt', category: 'chibi_pets', keywords: 'tho hong cam ca rot chibi' },
  { id: 'c40_sheep', name: 'Cừu trắng bông xù', category: 'chibi_pets', keywords: 'cuu trang bong xu chibi' },
  { id: 'c40_chickegg', name: 'Gà con mới nở', category: 'chibi_pets', keywords: 'ga con moi no vo trung' },
  { id: 'c40_hedgehog', name: 'Nhím nhỏ đeo nơ', category: 'chibi_pets', keywords: 'nhim nho deo no chibi' },
  { id: 'c40_goldfish', name: 'Cá vàng bong bóng', category: 'chibi_pets', keywords: 'ca vang bong bong chibi' },
  { id: 'c40_snail', name: 'Ốc sên cười tươi', category: 'chibi_pets', keywords: 'oc sen cuoi tuoi chibi' },

  // 2. Trái cây & Bánh kẹo có mặt cười (10)
  { id: 'c40_straw_smile', name: 'Dâu tây cười', category: 'smiling_food', keywords: 'dau tay cuoi mat cuoi' },
  { id: 'c40_peach', name: 'Quả đào má hồng', category: 'smiling_food', keywords: 'qua dao ma hong trai cay' },
  { id: 'c40_banana', name: 'Quả chuối vui vẻ', category: 'smiling_food', keywords: 'qua chuoi vui ve vang' },
  { id: 'c40_melon_smile', name: 'Dưa hấu cười', category: 'smiling_food', keywords: 'mieng dua hau cuoi' },
  { id: 'c40_greenapple', name: 'Quả táo xanh', category: 'smiling_food', keywords: 'qua tao xanh cuoi' },
  { id: 'c40_icecream', name: 'Kem ốc quế 2 viên', category: 'smiling_food', keywords: 'kem oc que 2 vien ngot' },
  { id: 'c40_donut', name: 'Bánh Donut cốm', category: 'smiling_food', keywords: 'banh donut rac com hong' },
  { id: 'c40_swirlpop', name: 'Kẹo mút xoắn', category: 'smiling_food', keywords: 'keo mut xoan cau vong' },
  { id: 'c40_milkbox', name: 'Hộp sữa nhỏ', category: 'smiling_food', keywords: 'hop sua nho uong' },
  { id: 'c40_bearcookie', name: 'Bánh quy hình gấu', category: 'smiling_food', keywords: 'banh quy hinh gau bo' },

  // 3. Thiên nhiên & Thời tiết ngộ nghĩnh (10)
  { id: 'c40_blushsun', name: 'Mặt trời má hồng', category: 'cute_weather', keywords: 'ong mat troi ma hong' },
  { id: 'c40_sleepcloud', name: 'Đám mây ngủ gật', category: 'cute_weather', keywords: 'dam may ngu gat de thuong' },
  { id: 'c40_rainbowclouds', name: 'Cầu vồng 2 mây cười', category: 'cute_weather', keywords: 'cau vong 2 dam may cuoi' },
  { id: 'c40_raindrop', name: 'Giọt mưa vui vẻ', category: 'cute_weather', keywords: 'giot mua nho vui ve' },
  { id: 'c40_tulip', name: 'Bông hoa tulip', category: 'cute_weather', keywords: 'bong hoa tulip hong' },
  { id: 'c40_daisy', name: 'Bông hoa cúc trắng', category: 'cute_weather', keywords: 'bong hoa cuc trang' },
  { id: 'c40_dotshroom', name: 'Cây nấm chấm bi', category: 'cute_weather', keywords: 'cay nam cham bi do' },
  { id: 'c40_pastelbug', name: 'Chú bướm pastel', category: 'cute_weather', keywords: 'chu buom pastel hong tim' },
  { id: 'c40_starheart', name: 'Ngôi sao bắn tim', category: 'cute_weather', keywords: 'ngoi sao ban tim lap lanh' },
  { id: 'c40_cactus', name: 'Chậu xương rồng nhỏ', category: 'cute_weather', keywords: 'chau cay xuong rong nho' },

  // 4. Nhãn dán Động viên & Cảm xúc lớp 2 (10)
  { id: 'c40_tem_gioi', name: 'Tem "Bé giỏi quá!"', category: 'grade2_stamps', keywords: 'tem be gioi qua khen' },
  { id: 'c40_tem_ngoan', name: 'Tem "Chăm ngoan!"', category: 'grade2_stamps', keywords: 'tem cham ngoan khen' },
  { id: 'c40_tem_10', name: 'Tem "10 điểm luôn!"', category: 'grade2_stamps', keywords: 'tem 10 diem luon khen' },
  { id: 'c40_tem_colen', name: 'Tem "Cố lên bé ơi!"', category: 'grade2_stamps', keywords: 'tem co len be oi dong vien' },
  { id: 'c40_banner_hoanho', name: 'Băng rôn "Hoan hô!"', category: 'grade2_stamps', keywords: 'dai bang ron hoan ho' },
  { id: 'c40_pink10', name: 'Hoa điểm 10 hồng', category: 'grade2_stamps', keywords: 'bong hoa diem 10 hong' },
  { id: 'c40_doubleheart', name: 'Trái tim đôi lấp lánh', category: 'grade2_stamps', keywords: 'trai tim doi lap lanh' },
  { id: 'c40_wings', name: 'Đôi cánh thiên thần', category: 'grade2_stamps', keywords: 'doi canh thien than nho' },
  { id: 'c40_crown', name: 'Vương miện mini', category: 'grade2_stamps', keywords: 'chiec vuong mien mini vang' },
  { id: 'c40_checkstar', name: 'Dấu tích xanh & sao', category: 'grade2_stamps', keywords: 'dau tich xanh ngoi sao dung' },
]

export const STICKER_40_DRAW = {
  // === 1. THÚ CƯNG CHIBI NGÂY THƠ ===
  c40_puppy: (<g {...S}>
    <ellipse cx="14" cy="34" rx="7" ry="14" fill="#d97706" stroke="#78350f" strokeWidth="2.2" transform="rotate(14 14 34)" />
    <ellipse cx="50" cy="34" rx="7" ry="14" fill="#d97706" stroke="#78350f" strokeWidth="2.2" transform="rotate(-14 50 34)" />
    <circle cx="32" cy="34" r="18" fill="#fde68a" stroke="#78350f" strokeWidth="2.3" />
    <circle cx="25" cy="32" r="2.5" fill="#1e293b" /><circle cx="39" cy="32" r="2.5" fill="#1e293b" />
    <circle cx="20" cy="37" r="2.8" fill="#fbcfe8" /><circle cx="44" cy="37" r="2.8" fill="#fbcfe8" />
    <ellipse cx="32" cy="37" rx="3.2" ry="2.2" fill="#78350f" />
    <path d="M27 42c2.5 3 7.5 3 10 0" stroke="#78350f" strokeWidth="1.9" fill="none" />
  </g>),
  c40_sleepycat: (<g {...S}>
    <path d="M13 38c0-13 9-20 19-20s19 7 19 20c0 9-8 14-19 14s-19-5-19-14z" fill="#fff7ed" stroke="#9a3412" strokeWidth="2.3" />
    <path d="M16 25l3-11 9 7zM48 25l-3-11-9 7z" fill="#fb923c" stroke="#9a3412" strokeWidth="2" />
    <ellipse cx="42" cy="30" rx="7" ry="5" fill="#fdba74" />
    <path d="M22 36c2 2 4 2 6 0M36 36c2 2 4 2 6 0" stroke="#1e293b" strokeWidth="2" fill="none" />
    <path d="M29 41c1.5 2 4.5 2 6 0" stroke="#9a3412" strokeWidth="1.8" fill="none" />
    <text x="48" y="18" fontSize="9" fontWeight="800" fill="#0284c7">zZ</text>
  </g>),
  c40_teddy: (<g {...S}>
    <circle cx="17" cy="18" r="7" fill="#d97706" stroke="#78350f" strokeWidth="2.2" />
    <circle cx="47" cy="18" r="7" fill="#d97706" stroke="#78350f" strokeWidth="2.2" />
    <circle cx="32" cy="32" r="17" fill="#f59e0b" stroke="#78350f" strokeWidth="2.3" />
    <ellipse cx="32" cy="37" rx="7" ry="5.5" fill="#fef3c7" />
    <circle cx="25" cy="29" r="2.2" fill="#1e293b" /><circle cx="39" cy="29" r="2.2" fill="#1e293b" />
    <ellipse cx="32" cy="35" rx="2.6" ry="1.8" fill="#78350f" />
    <path d="M32 58c-9-6-12-12-9-16 2-3 6-2 9 2 3-4 7-5 9-2 3 4 0 10-9 16z" fill="#fb7185" stroke="#9f1239" strokeWidth="2" />
  </g>),
  c40_duckhat: (<g {...S}>
    <path d="M20 18h24l-3-9H23z" fill="#38bdf8" stroke="#0369a1" strokeWidth="2" />
    <line x1="16" y1="18" x2="48" y2="18" stroke="#0369a1" strokeWidth="2.6" />
    <circle cx="32" cy="37" r="18" fill="#fde047" stroke="#a16207" strokeWidth="2.3" />
    <circle cx="25" cy="34" r="2.4" fill="#1e293b" /><circle cx="39" cy="34" r="2.4" fill="#1e293b" />
    <ellipse cx="32" cy="41" rx="6" ry="3.5" fill="#fb923c" stroke="#c2410c" strokeWidth="1.8" />
  </g>),
  c40_pinkbunny: (<g {...S}>
    <ellipse cx="23" cy="15" rx="5.5" ry="13" fill="#fbcfe8" stroke="#be185d" strokeWidth="2.1" />
    <ellipse cx="41" cy="15" rx="5.5" ry="13" fill="#fbcfe8" stroke="#be185d" strokeWidth="2.1" />
    <circle cx="32" cy="38" r="16" fill="#fce7f3" stroke="#be185d" strokeWidth="2.2" />
    <circle cx="26" cy="35" r="2.2" fill="#1e293b" /><circle cx="38" cy="35" r="2.2" fill="#1e293b" />
    <path d="M29 41c1.5 2 4.5 2 6 0" stroke="#be185d" strokeWidth="1.8" fill="none" />
    <polygon points="46,42 56,56 42,54" fill="#fb923c" stroke="#9a3412" strokeWidth="1.8" />
  </g>),
  c40_sheep: (<g {...S}>
    <circle cx="22" cy="24" r="10" fill="#fff" stroke="#64748b" strokeWidth="2.2" />
    <circle cx="42" cy="24" r="10" fill="#fff" stroke="#64748b" strokeWidth="2.2" />
    <circle cx="18" cy="38" r="10" fill="#fff" stroke="#64748b" strokeWidth="2.2" />
    <circle cx="46" cy="38" r="10" fill="#fff" stroke="#64748b" strokeWidth="2.2" />
    <circle cx="32" cy="19" r="10" fill="#fff" stroke="#64748b" strokeWidth="2.2" />
    <circle cx="32" cy="43" r="12" fill="#fff" stroke="#64748b" strokeWidth="2.2" />
    <ellipse cx="32" cy="36" rx="12" ry="11" fill="#fef3c7" stroke="#78350f" strokeWidth="2" />
    <circle cx="27" cy="35" r="2" fill="#1e293b" /><circle cx="37" cy="35" r="2" fill="#1e293b" />
    <path d="M29 40c1.5 2 4.5 2 6 0" stroke="#78350f" strokeWidth="1.8" fill="none" />
  </g>),
  c40_chickegg: (<g {...S}>
    <circle cx="32" cy="26" r="14" fill="#fde047" stroke="#a16207" strokeWidth="2.2" />
    <circle cx="27" cy="24" r="2.1" fill="#1e293b" /><circle cx="37" cy="24" r="2.1" fill="#1e293b" />
    <polygon points="30,28 34,28 32,32" fill="#fb923c" stroke="#c2410c" strokeWidth="1.4" />
    <path d="M14 36l7 5 6-6 5 6 6-6 5 6 7-5c0 12-8 20-18 20S14 48 14 36z" fill="#fff" stroke="#475569" strokeWidth="2.3" />
  </g>),
  c40_hedgehog: (<g {...S}>
    <path d="M10 42c0-16 10-26 22-26s22 10 22 26z" fill="#92400e" stroke="#451a03" strokeWidth="2.3" />
    <ellipse cx="32" cy="42" rx="16" ry="11" fill="#fef3c7" stroke="#78350f" strokeWidth="2.2" />
    <circle cx="26" cy="39" r="2.1" fill="#1e293b" /><circle cx="38" cy="39" r="2.1" fill="#1e293b" />
    <circle cx="32" cy="44" r="2.5" fill="#451a03" />
    <path d="M26 16l6 4 6-4-2 7h-8z" fill="#f472b6" stroke="#9d174d" strokeWidth="1.6" />
  </g>),
  c40_goldfish: (<g {...S}>
    <path d="M44 34l14-12v24z" fill="#fb923c" stroke="#c2410c" strokeWidth="2.2" />
    <ellipse cx="29" cy="34" rx="19" ry="14" fill="#fdba74" stroke="#c2410c" strokeWidth="2.3" />
    <circle cx="19" cy="31" r="2.8" fill="#1e293b" /><circle cx="18.2" cy="30.2" r="1" fill="#fff" />
    <circle cx="10" cy="18" r="4" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.6" />
    <circle cx="15" cy="10" r="2.5" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.4" />
  </g>),
  c40_snail: (<g {...S}>
    <circle cx="25" cy="32" r="15" fill="#fbcfe8" stroke="#be185d" strokeWidth="2.3" />
    <path d="M25 32a4 4 0 0 1 8 0 8 8 0 0 1-16 0" fill="none" stroke="#be185d" strokeWidth="2" />
    <path d="M12 48h36c6 0 9-4 9-9s-3-8-7-8c-4 0-6 4-8 8H12z" fill="#fef08a" stroke="#a16207" strokeWidth="2.2" />
    <line x1="48" y1="31" x2="46" y2="21" stroke="#a16207" strokeWidth="2" /><circle cx="46" cy="20" r="2.2" fill="#1e293b" />
    <line x1="53" y1="32" x2="55" y2="22" stroke="#a16207" strokeWidth="2" /><circle cx="55" cy="21" r="2.2" fill="#1e293b" />
  </g>),

  // === 2. TRÁI CÂY & BÁNH KẸO CÓ MẶT CƯỜI ===
  c40_straw_smile: (<g {...S}>
    <path d="M15 24c0-7 8-10 17-10s17 3 17 10c0 15-9 32-17 32S15 39 15 24z" fill="#fb7185" stroke="#be123c" strokeWidth="2.3" />
    <path d="M22 14l10 6 10-6-4-6-6 4-6-4z" fill="#4ade80" stroke="#166534" strokeWidth="2" />
    <circle cx="26" cy="32" r="2.2" fill="#1e293b" /><circle cx="38" cy="32" r="2.2" fill="#1e293b" />
    <path d="M28 38c2 3 6 3 8 0" stroke="#1e293b" strokeWidth="2" fill="none" />
  </g>),
  c40_peach: (<g {...S}>
    <path d="M32 16c-12-4-22 6-22 18 0 14 12 22 22 24 10-2 22-10 22-24 0-12-10-22-22-18z" fill="#fda4af" stroke="#be123c" strokeWidth="2.3" />
    <path d="M32 16c6-7 14-5 14-5-2 6-8 9-14 5z" fill="#4ade80" stroke="#166534" strokeWidth="2" />
    <circle cx="25" cy="34" r="2.2" fill="#1e293b" /><circle cx="39" cy="34" r="2.2" fill="#1e293b" />
    <circle cx="20" cy="39" r="3" fill="#f43f5e" opacity=".45" /><circle cx="44" cy="39" r="3" fill="#f43f5e" opacity=".45" />
    <path d="M28 40c2 2.5 6 2.5 8 0" stroke="#1e293b" strokeWidth="1.9" fill="none" />
  </g>),
  c40_banana: (<g {...S}>
    <path d="M16 46c14 8 34-4 38-28l-6-4c-4 18-18 26-30 22z" fill="#fde047" stroke="#a16207" strokeWidth="2.4" />
    <circle cx="33" cy="37" r="2" fill="#1e293b" /><circle cx="41" cy="32" r="2" fill="#1e293b" />
    <path d="M36 40c2 2 5 1 6-1" stroke="#1e293b" strokeWidth="1.8" fill="none" />
  </g>),
  c40_melon_smile: (<g {...S}>
    <path d="M8 24a24 24 0 0 0 48 0z" fill="#22c55e" stroke="#166534" strokeWidth="2.4" />
    <path d="M13 24a19 19 0 0 0 38 0z" fill="#fb7185" />
    <circle cx="26" cy="32" r="2.2" fill="#1e293b" /><circle cx="38" cy="32" r="2.2" fill="#1e293b" />
    <path d="M29 37c1.5 2.5 4.5 2.5 6 0" stroke="#1e293b" strokeWidth="1.9" fill="none" />
  </g>),
  c40_greenapple: (<g {...S}>
    <path d="M32 18c-8-6-22-2-22 14 0 14 10 26 22 22 12 4 22-8 22-22 0-16-14-20-22-14z" fill="#86efac" stroke="#15803d" strokeWidth="2.4" />
    <path d="M32 18c0-5 1-9 4-12" stroke="#78350f" strokeWidth="2.8" />
    <circle cx="25" cy="34" r="2.2" fill="#1e293b" /><circle cx="39" cy="34" r="2.2" fill="#1e293b" />
    <path d="M28 40c2 2.5 6 2.5 8 0" stroke="#1e293b" strokeWidth="1.9" fill="none" />
  </g>),
  c40_icecream: (<g {...S}>
    <polygon points="20,34 44,34 32,60" fill="#fde68a" stroke="#b45309" strokeWidth="2.3" />
    <circle cx="32" cy="27" r="13" fill="#fbcfe8" stroke="#be185d" strokeWidth="2.2" />
    <circle cx="32" cy="15" r="10" fill="#bae6fd" stroke="#0369a1" strokeWidth="2.2" />
    <circle cx="28" cy="26" r="1.8" fill="#1e293b" /><circle cx="36" cy="26" r="1.8" fill="#1e293b" />
    <path d="M29 30c1.5 2 4.5 2 6 0" stroke="#1e293b" strokeWidth="1.6" fill="none" />
  </g>),
  c40_donut: (<g {...S}>
    <circle cx="32" cy="32" r="22" fill="#fde68a" stroke="#b45309" strokeWidth="2.4" />
    <path d="M12 28c4-12 16-18 28-14 8 2 14 8 14 16-4 4-8 2-12 5s-8 2-12 0-12 2-18-7z" fill="#f472b6" stroke="#be185d" strokeWidth="2" />
    <circle cx="32" cy="32" r="7" fill="none" stroke="#b45309" strokeWidth="2.2" />
    <line x1="22" y1="18" x2="25" y2="21" stroke="#fde047" strokeWidth="2.5" />
    <line x1="40" y1="18" x2="43" y2="21" stroke="#38bdf8" strokeWidth="2.5" />
  </g>),
  c40_swirlpop: (<g {...S}>
    <line x1="32" y1="40" x2="32" y2="59" stroke="#64748b" strokeWidth="3.5" />
    <circle cx="32" cy="24" r="17" fill="#fef08a" stroke="#d97706" strokeWidth="2.3" />
    <path d="M32 24a4 4 0 0 1 8 0 8 8 0 0 1-16 0 12 12 0 0 1 24 0" fill="none" stroke="#ec4899" strokeWidth="2.8" />
  </g>),
  c40_milkbox: (<g {...S}>
    <polygon points="18,18 32,8 46,18" fill="#bae6fd" stroke="#0369a1" strokeWidth="2.2" />
    <rect x="18" y="18" width="28" height="38" rx="4" fill="#fff" stroke="#0369a1" strokeWidth="2.3" />
    <rect x="18" y="30" width="28" height="14" fill="#e0f2fe" />
    <circle cx="27" cy="36" r="1.9" fill="#1e293b" /><circle cx="37" cy="36" r="1.9" fill="#1e293b" />
    <path d="M29 40c1.5 2 4.5 2 6 0" stroke="#1e293b" strokeWidth="1.6" fill="none" />
  </g>),
  c40_bearcookie: (<g {...S}>
    <circle cx="18" cy="18" r="7" fill="#d97706" stroke="#78350f" strokeWidth="2.2" />
    <circle cx="46" cy="18" r="7" fill="#d97706" stroke="#78350f" strokeWidth="2.2" />
    <circle cx="32" cy="35" r="19" fill="#f59e0b" stroke="#78350f" strokeWidth="2.4" />
    <circle cx="25" cy="32" r="2.3" fill="#451a03" /><circle cx="39" cy="32" r="2.3" fill="#451a03" />
    <path d="M27 40c2.5 3 7.5 3 10 0" stroke="#451a03" strokeWidth="2" fill="none" />
  </g>),

  // === 3. THIÊN NHIÊN & THỜI TIẾT NGỘ NGHĨNH ===
  c40_blushsun: (<g {...S}>
    {Array.from({ length: 10 }).map((_, i) => {
      const a = (i * 36 * Math.PI) / 180
      return <line key={i} x1={32 + 19 * Math.cos(a)} y1={32 + 19 * Math.sin(a)} x2={32 + 27 * Math.cos(a)} y2={32 + 27 * Math.sin(a)} stroke="#f59e0b" strokeWidth="3.2" />
    })}
    <circle cx="32" cy="32" r="16" fill="#fef08a" stroke="#d97706" strokeWidth="2.4" />
    <circle cx="26" cy="30" r="2" fill="#1e293b" /><circle cx="38" cy="30" r="2" fill="#1e293b" />
    <circle cx="22" cy="34" r="2.6" fill="#fda4af" /><circle cx="42" cy="34" r="2.6" fill="#fda4af" />
    <path d="M27 36c2.5 3 7.5 3 10 0" stroke="#78350f" strokeWidth="2" fill="none" />
  </g>),
  c40_sleepcloud: (<g {...S}>
    <path d="M16 46a11 11 0 0 1-1-22 14 14 0 0 1 28-2 10 10 0 0 1 1 24z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.4" />
    <path d="M23 34c2 2 4 2 6 0M36 34c2 2 4 2 6 0" stroke="#0369a1" strokeWidth="2" fill="none" />
    <circle cx="32" cy="40" r="2.2" fill="#f472b6" />
  </g>),
  c40_rainbowclouds: (<g {...S}>
    <path d="M12 42a20 20 0 0 1 40 0" fill="none" stroke="#fb7185" strokeWidth="4.5" />
    <path d="M16 42a16 16 0 0 1 32 0" fill="none" stroke="#fde047" strokeWidth="4.5" />
    <path d="M20 42a12 12 0 0 1 24 0" fill="none" stroke="#38bdf8" strokeWidth="4.5" />
    <circle cx="14" cy="44" r="7" fill="#fff" stroke="#0284c7" strokeWidth="2" />
    <circle cx="50" cy="44" r="7" fill="#fff" stroke="#0284c7" strokeWidth="2" />
  </g>),
  c40_raindrop: (<g {...S}>
    <path d="M32 8C20 24 14 34 14 42a18 18 0 0 0 36 0c0-8-6-18-18-34z" fill="#7dd3fc" stroke="#0284c7" strokeWidth="2.4" />
    <circle cx="26" cy="40" r="2.2" fill="#1e293b" /><circle cx="38" cy="40" r="2.2" fill="#1e293b" />
    <path d="M28 46c2 2.5 6 2.5 8 0" stroke="#1e293b" strokeWidth="1.9" fill="none" />
  </g>),
  c40_tulip: (<g {...S}>
    <line x1="32" y1="36" x2="32" y2="58" stroke="#16a34a" strokeWidth="3.2" />
    <path d="M32 50c-10-1-13-8-13-8s10-2 13 8z" fill="#4ade80" stroke="#15803d" strokeWidth="1.8" />
    <path d="M18 14c0 16 6 24 14 24s14-8 14-24l-7 8-7-10-7 10z" fill="#f472b6" stroke="#be185d" strokeWidth="2.3" />
  </g>),
  c40_daisy: (<g {...S}>
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
      <ellipse key={a} cx={32 + 15 * Math.cos((a * Math.PI) / 180)} cy={32 + 15 * Math.sin((a * Math.PI) / 180)} rx="6" ry="9" fill="#fff" stroke="#64748b" strokeWidth="1.8" transform={`rotate(${a + 90} ${32 + 15 * Math.cos((a * Math.PI) / 180)} ${32 + 15 * Math.sin((a * Math.PI) / 180)})`} />
    ))}
    <circle cx="32" cy="32" r="10" fill="#fde047" stroke="#ca8a04" strokeWidth="2.2" />
  </g>),
  c40_dotshroom: (<g {...S}>
    <rect x="23" y="34" width="18" height="22" rx="6" fill="#fef3c7" stroke="#92400e" strokeWidth="2.2" />
    <path d="M10 36C10 16 20 8 32 8s22 8 22 28z" fill="#f43f5e" stroke="#9f1239" strokeWidth="2.4" />
    <circle cx="22" cy="22" r="4" fill="#fff" /><circle cx="38" cy="18" r="4.5" fill="#fff" /><circle cx="43" cy="29" r="3" fill="#fff" />
  </g>),
  c40_pastelbug: (<g {...S}>
    <ellipse cx="19" cy="25" rx="13" ry="11" fill="#c4b5fd" stroke="#6d28d9" strokeWidth="2.2" transform="rotate(-18 19 25)" />
    <ellipse cx="45" cy="25" rx="13" ry="11" fill="#c4b5fd" stroke="#6d28d9" strokeWidth="2.2" transform="rotate(18 45 25)" />
    <ellipse cx="22" cy="42" rx="10" ry="8" fill="#fbcfe8" stroke="#be185d" strokeWidth="2.2" />
    <ellipse cx="42" cy="42" rx="10" ry="8" fill="#fbcfe8" stroke="#be185d" strokeWidth="2.2" />
    <rect x="29" y="18" width="6" height="30" rx="3" fill="#475569" />
  </g>),
  c40_starheart: (<g {...S}>
    <path d="M26 10l6 14 15 2-11 10 3 15-13-8-13 8 3-15L5 26l15-2z" fill="#fde047" stroke="#b45309" strokeWidth="2.2" />
    <path d="M51 28c-5-4-7-8-5-11 2-2 5-1 5 2 0-3 3-4 5-2 2 3 0 7-5 11z" fill="#fb7185" stroke="#be123c" strokeWidth="1.6" />
  </g>),
  c40_cactus: (<g {...S}>
    <polygon points="18,40 46,40 42,58 22,58" fill="#fb923c" stroke="#9a3412" strokeWidth="2.2" />
    <rect x="24" y="12" width="16" height="28" rx="8" fill="#4ade80" stroke="#166534" strokeWidth="2.2" />
    <path d="M24 28h-6v-8M40 25h6v-8" fill="none" stroke="#166534" strokeWidth="4.5" />
    <circle cx="32" cy="11" r="4" fill="#f472b6" stroke="#be185d" strokeWidth="1.5" />
  </g>),

  // === 4. NHÃN DÁN ĐỘNG VIÊN & CẢM XÚC LỚP 2 ===
  c40_tem_gioi: (<g {...S}>
    <rect x="4" y="15" width="56" height="34" rx="12" fill="#fef08a" stroke="#d97706" strokeWidth="2.6" strokeDasharray="4 2" />
    <text x="32" y="36" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#b45309">Bé giỏi quá!</text>
  </g>),
  c40_tem_ngoan: (<g {...S}>
    <rect x="4" y="15" width="56" height="34" rx="16" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.6" />
    <text x="32" y="36" textAnchor="middle" fontSize="10" fontWeight="900" fill="#166534">Chăm ngoan!</text>
  </g>),
  c40_tem_10: (<g {...S}>
    <rect x="4" y="15" width="56" height="34" rx="10" fill="#ffe4e6" stroke="#e11d48" strokeWidth="2.6" />
    <text x="32" y="36" textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#be123c">10 điểm luôn!</text>
  </g>),
  c40_tem_colen: (<g {...S}>
    <rect x="4" y="15" width="56" height="34" rx="14" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.6" />
    <text x="32" y="36" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#0369a1">Cố lên bé ơi!</text>
  </g>),
  c40_banner_hoanho: (<g {...S}>
    <path d="M4 18h56l-6 14 6 14H4l6-14z" fill="#fbcfe8" stroke="#db2777" strokeWidth="2.4" />
    <text x="32" y="36" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#9d174d">Hoan hô!</text>
  </g>),
  c40_pink10: (<g {...S}>
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <circle key={a} cx={32 + 16 * Math.cos((a * Math.PI) / 180)} cy={32 + 16 * Math.sin((a * Math.PI) / 180)} r="10" fill="#f9a8d4" stroke="#be185d" strokeWidth="2" />
    ))}
    <circle cx="32" cy="32" r="14" fill="#fff" stroke="#be185d" strokeWidth="2.2" />
    <text x="32" y="38" textAnchor="middle" fontSize="16" fontWeight="900" fill="#db2777">10</text>
  </g>),
  c40_doubleheart: (<g {...S}>
    <path d="M24 48C10 38 7 28 11 22c3-4 9-3 13 2 4-5 10-6 13-2 4 6 1 16-13 26z" fill="#fb7185" stroke="#be123c" strokeWidth="2.2" />
    <path d="M42 54C31 46 29 38 32 33c2-3 7-2 10 2 3-4 8-5 10-2 3 5 1 13-10 21z" fill="#f472b6" stroke="#9d174d" strokeWidth="2" />
  </g>),
  c40_wings: (<g {...S}>
    <path d="M30 38C16 36 6 24 8 14c8 4 16 8 22 16zM34 38c14-2 24-14 22-24-8 4-16 8-22 16z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.3" />
    <path d="M30 44c-10 0-18-6-18-12M34 44c10 0 18-6 18-12" fill="none" stroke="#0284c7" strokeWidth="2.2" />
  </g>),
  c40_crown: (<g {...S}>
    <path d="M10 46L14 18l12 12 6-14 6 14 12-12 4 28z" fill="#fde047" stroke="#b45309" strokeWidth="2.5" />
    <circle cx="32" cy="36" r="3" fill="#f43f5e" />
  </g>),
  c40_checkstar: (<g {...S}>
    <circle cx="28" cy="34" r="19" fill="#4ade80" stroke="#15803d" strokeWidth="2.5" />
    <path d="M19 34l6 7 13-14" fill="none" stroke="#fff" strokeWidth="4" />
    <path d="M50 10l2.5 5.5 6 .6-4.5 4 1.2 5.9-5.2-3.1-5.2 3.1 1.2-5.9-4.5-4 6-.6z" fill="#fde047" stroke="#b45309" strokeWidth="1.6" />
  </g>),
}
