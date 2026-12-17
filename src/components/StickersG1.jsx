import React from 'react'

const S = { strokeLinecap: 'round', strokeLinejoin: 'round' }

export const STICKER_G1_CATEGORIES = [
  { id: 'all', label: 'Tất cả (60)' },
  { id: 'g1_animals', label: 'Con vật (10)' },
  { id: 'g1_fruits', label: 'Trái cây & Kẹo (10)' },
  { id: 'g1_school', label: 'Đồ dùng Lớp 1 (10)' },
  { id: 'g1_toys', label: 'Đồ chơi & Xe (10)' },
  { id: 'g1_nature', label: 'Thiên nhiên (10)' },
  { id: 'g1_rewards', label: 'Bé Ngoan (10)' },
]

export const STICKER_G1_CATALOG = [
  // 1. Con vật ngộ nghĩnh dùng để đếm (10)
  { id: 'g1_chick', name: 'Gà con', category: 'g1_animals', keywords: 'ga con vang con vat dem' },
  { id: 'g1_duck', name: 'Vịt vàng', category: 'g1_animals', keywords: 'vit vang boi con vat dem' },
  { id: 'g1_rabbit', name: 'Thỏ trắng', category: 'g1_animals', keywords: 'tho trang tai dai con vat dem' },
  { id: 'g1_cat', name: 'Mèo con', category: 'g1_animals', keywords: 'meo con thu cung con vat dem' },
  { id: 'g1_puppy', name: 'Cún con', category: 'g1_animals', keywords: 'cun con cho con vat dem' },
  { id: 'g1_frog', name: 'Ếch xanh', category: 'g1_animals', keywords: 'ech xanh ao sen con vat dem' },
  { id: 'g1_bee', name: 'Ong vàng', category: 'g1_animals', keywords: 'ong vang cham chi con vat dem' },
  { id: 'g1_butterfly', name: 'Bướm hồng', category: 'g1_animals', keywords: 'buom hong canh hoa con vat dem' },
  { id: 'g1_penguin', name: 'Chim cánh cụt', category: 'g1_animals', keywords: 'chim canh cut tuyet con vat dem' },
  { id: 'g1_goldfish', name: 'Cá vàng', category: 'g1_animals', keywords: 'ca vang boi nuoc con vat dem' },

  // 2. Trái cây & Bánh kẹo dùng để đếm (10)
  { id: 'g1_tomato', name: 'Quả cà chua', category: 'g1_fruits', keywords: 'ca chua do trai cay dem' },
  { id: 'g1_apple', name: 'Quả táo đỏ', category: 'g1_fruits', keywords: 'tao do trai cay dem' },
  { id: 'g1_carrot', name: 'Củ cà rốt', category: 'g1_fruits', keywords: 'ca rot cu cam dem' },
  { id: 'g1_strawberry', name: 'Quả dâu tây', category: 'g1_fruits', keywords: 'dau tay do trai cay dem' },
  { id: 'g1_mango', name: 'Quả xoài', category: 'g1_fruits', keywords: 'xoai vang trai cay dem' },
  { id: 'g1_pomelo', name: 'Quả bưởi', category: 'g1_fruits', keywords: 'buoi xanh vang trai cay dem' },
  { id: 'g1_cookie', name: 'Bánh quy tròn', category: 'g1_fruits', keywords: 'banh quy tron socola banh keo dem' },
  { id: 'g1_lollipop', name: 'Kẹo mút', category: 'g1_fruits', keywords: 'keo mut ngot banh keo dem' },
  { id: 'g1_balloon', name: 'Quả bóng bay', category: 'g1_fruits', keywords: 'bong bay do hong dem' },
  { id: 'g1_sunflower', name: 'Hoa hướng dương', category: 'g1_fruits', keywords: 'hoa huong duong vang dem' },

  // 3. Đồ dùng học tập Lớp 1 (10)
  { id: 'g1_pencil', name: 'Bút chì cười', category: 'g1_school', keywords: 'but chi cuoi do dung hoc tap' },
  { id: 'g1_eraser', name: 'Cục tẩy', category: 'g1_school', keywords: 'cuc tay gom do dung hoc tap' },
  { id: 'g1_ruler', name: 'Thước kẻ cm', category: 'g1_school', keywords: 'thuoc ke cm do do dai hoc tap' },
  { id: 'g1_sticks', name: 'Bó que tính', category: 'g1_school', keywords: 'bo que tinh chuc toan 1 hoc tap' },
  { id: 'g1_cube', name: 'Khối lập phương', category: 'g1_school', keywords: 'khoi lap phuong mau toan 1 hoc tap' },
  { id: 'g1_slate', name: 'Bảng con', category: 'g1_school', keywords: 'bang con xanh phan lop 1 hoc tap' },
  { id: 'g1_notebook', name: 'Quyển vở ô ly', category: 'g1_school', keywords: 'quyen vo o ly tap viet hoc tap' },
  { id: 'g1_crayons', name: 'Hộp bút sáp', category: 'g1_school', keywords: 'hop but sap mau to mau hoc tap' },
  { id: 'g1_backpack', name: 'Ba lô', category: 'g1_school', keywords: 'ba lo cap sach di hoc' },
  { id: 'g1_alarm', name: 'Đồng hồ báo thức', category: 'g1_school', keywords: 'dong ho bao thuc gio hoc tap' },

  // 4. Đồ chơi & Phương tiện (10)
  { id: 'g1_train', name: 'Đầu tàu hỏa', category: 'g1_toys', keywords: 'dau tau hoa xe lua do choi' },
  { id: 'g1_car', name: 'Ô tô đồ chơi', category: 'g1_toys', keywords: 'o to do choi xe hoi' },
  { id: 'g1_plane', name: 'Máy bay giấy', category: 'g1_toys', keywords: 'may bay giay troi do choi' },
  { id: 'g1_boat', name: 'Thuyền buồm', category: 'g1_toys', keywords: 'thuyen buom bien do choi' },
  { id: 'g1_teddy', name: 'Gấu bông', category: 'g1_toys', keywords: 'gau bong thu bong do choi' },
  { id: 'g1_blocks', name: 'Khối xếp hình', category: 'g1_toys', keywords: 'khoi xep hinh lego go do choi' },
  { id: 'g1_kite', name: 'Con diều', category: 'g1_toys', keywords: 'con dieu gio bay do choi' },
  { id: 'g1_dice', name: 'Xúc xắc 6 chấm', category: 'g1_toys', keywords: 'xuc xac 6 cham lap phuong do choi' },
  { id: 'g1_drum', name: 'Trống trường', category: 'g1_toys', keywords: 'trong truong khai giang do choi' },
  { id: 'g1_house', name: 'Ngôi nhà nhỏ', category: 'g1_toys', keywords: 'ngoi nha nho mai do do choi' },

  // 5. Thiên nhiên & Thời tiết (10)
  { id: 'g1_sun', name: 'Ông mặt trời cười', category: 'g1_nature', keywords: 'ong mat troi cuoi nang vang' },
  { id: 'g1_cloud', name: 'Đám mây hồng', category: 'g1_nature', keywords: 'dam may hong troi thien nhien' },
  { id: 'g1_rainbow', name: 'Cầu vồng', category: 'g1_nature', keywords: 'cau vong bay sac thien nhien' },
  { id: 'g1_moon', name: 'Trăng lưỡi liềm', category: 'g1_nature', keywords: 'trang luoi liem dem thien nhien' },
  { id: 'g1_star', name: 'Ngôi sao cười', category: 'g1_nature', keywords: 'ngoi sao cuoi vang thien nhien' },
  { id: 'g1_mushroom', name: 'Cây nấm đỏ', category: 'g1_nature', keywords: 'cay nam do cham bi thien nhien' },
  { id: 'g1_leaf', name: 'Chiếc lá xanh', category: 'g1_nature', keywords: 'chiec la xanh non thien nhien' },
  { id: 'g1_drop', name: 'Giọt nước', category: 'g1_nature', keywords: 'giot nuoc mua xanh thien nhien' },
  { id: 'g1_daisy', name: 'Bông hoa cúc', category: 'g1_nature', keywords: 'bong hoa cuc vang trang thien nhien' },
  { id: 'g1_grass', name: 'Bụi cỏ hoa', category: 'g1_nature', keywords: 'bui co hoa xanh thien nhien' },

  // 6. Khen thưởng & Phiếu Bé Ngoan (10)
  { id: 'g1_score10', name: 'Hoa điểm 10', category: 'g1_rewards', keywords: 'hoa diem 10 muoi khen thuong' },
  { id: 'g1_stamp_ngoan', name: 'Tem "Bé ngoan!"', category: 'g1_rewards', keywords: 'tem be ngoan phieu be ngoan khen' },
  { id: 'g1_stamp_gioi', name: 'Tem "Giỏi quá!"', category: 'g1_rewards', keywords: 'tem gioi qua khen thuong' },
  { id: 'g1_stamp_cham', name: 'Tem "Chăm chỉ!"', category: 'g1_rewards', keywords: 'tem cham chi khen thuong' },
  { id: 'g1_stamp_colen', name: 'Tem "Cố lên bé ơi!"', category: 'g1_rewards', keywords: 'tem co len be oi dong vien' },
  { id: 'g1_trophy', name: 'Cúp vàng nhỏ', category: 'g1_rewards', keywords: 'cup vang nho chien thang khen' },
  { id: 'g1_crown', name: 'Vương miện', category: 'g1_rewards', keywords: 'vuong mien cong chua hoang tu khen' },
  { id: 'g1_heart', name: 'Trái tim lấp lánh', category: 'g1_rewards', keywords: 'trai tim lap lanh yeu thuong khen' },
  { id: 'g1_smile', name: 'Mặt cười rạng rỡ', category: 'g1_rewards', keywords: 'mat cuoi rang ro vui ve khen' },
  { id: 'g1_like', name: 'Ngón tay Like', category: 'g1_rewards', keywords: 'ngon tay like tuyet voi khen' },
]

export const STICKER_G1_DRAW = {
  // === 1. CON VẬT NGỘ NGHĨNH (10) ===
  g1_chick: (<g {...S}>
    <path d="M29 13c1-4 4-5 5-1 2-3 5-2 4 2" fill="#f97316" stroke="#9a3412" strokeWidth="2" />
    <circle cx="32" cy="36" r="19" fill="#fde047" stroke="#a16207" strokeWidth="2.4" />
    <ellipse cx="14" cy="38" rx="5" ry="9" fill="#facc15" stroke="#a16207" strokeWidth="2" transform="rotate(-18 14 38)" />
    <ellipse cx="50" cy="38" rx="5" ry="9" fill="#facc15" stroke="#a16207" strokeWidth="2" transform="rotate(18 50 38)" />
    <circle cx="25" cy="32" r="2.6" fill="#111" /><circle cx="39" cy="32" r="2.6" fill="#111" />
    <circle cx="20" cy="37" r="3" fill="#fda4af" opacity=".7" /><circle cx="44" cy="37" r="3" fill="#fda4af" opacity=".7" />
    <polygon points="28,37 36,37 32,43" fill="#f97316" stroke="#9a3412" strokeWidth="1.8" />
    <path d="M26 54v5M38 54v5" stroke="#ea580c" strokeWidth="2.4" />
  </g>),
  g1_duck: (<g {...S}>
    <ellipse cx="34" cy="44" rx="20" ry="13" fill="#fde047" stroke="#a16207" strokeWidth="2.4" />
    <circle cx="24" cy="24" r="13" fill="#fef08a" stroke="#a16207" strokeWidth="2.4" />
    <ellipse cx="11" cy="26" rx="6" ry="3.5" fill="#fb923c" stroke="#9a3412" strokeWidth="2" />
    <circle cx="22" cy="21" r="2.3" fill="#111" />
    <path d="M29 42c6 4 14 2 18-3" fill="none" stroke="#ca8a04" strokeWidth="2.2" />
  </g>),
  g1_rabbit: (<g {...S}>
    <ellipse cx="23" cy="16" rx="6" ry="14" fill="#fff" stroke="#475569" strokeWidth="2.3" />
    <ellipse cx="41" cy="16" rx="6" ry="14" fill="#fff" stroke="#475569" strokeWidth="2.3" />
    <ellipse cx="23" cy="17" rx="2.8" ry="9" fill="#fbcfe8" /><ellipse cx="41" cy="17" rx="2.8" ry="9" fill="#fbcfe8" />
    <circle cx="32" cy="42" r="17" fill="#fff" stroke="#475569" strokeWidth="2.3" />
    <circle cx="26" cy="39" r="2.5" fill="#111" /><circle cx="38" cy="39" r="2.5" fill="#111" />
    <circle cx="20" cy="44" r="3" fill="#fbcfe8" /><circle cx="44" cy="44" r="3" fill="#fbcfe8" />
    <path d="M30 44l2 2 2-2z" fill="#f472b6" /><path d="M28 49c2 2 6 2 8 0" stroke="#475569" strokeWidth="1.8" fill="none" />
  </g>),
  g1_cat: (<g {...S}>
    <path d="M14 28L16 8l14 11zM50 28L48 8 34 19z" fill="#fdba74" stroke="#9a3412" strokeWidth="2.3" />
    <path d="M17 24l1-10 8 6zM47 24l-1-10-8 6z" fill="#fbcfe8" />
    <circle cx="32" cy="39" r="19" fill="#fed7aa" stroke="#9a3412" strokeWidth="2.3" />
    <circle cx="25" cy="36" r="2.6" fill="#111" /><circle cx="39" cy="36" r="2.6" fill="#111" />
    <path d="M30 42l2 2 2-2z" fill="#ec4899" /><path d="M27 47c2 2.5 8 2.5 10 0" stroke="#9a3412" strokeWidth="1.8" fill="none" />
    <path d="M8 40l10 2M8 46l10-1M56 40l-10 2M56 46l-10-1" stroke="#9a3412" strokeWidth="1.6" />
  </g>),
  g1_puppy: (<g {...S}>
    <ellipse cx="14" cy="33" rx="7" ry="14" fill="#d97706" stroke="#78350f" strokeWidth="2.2" transform="rotate(14 14 33)" />
    <ellipse cx="50" cy="33" rx="7" ry="14" fill="#d97706" stroke="#78350f" strokeWidth="2.2" transform="rotate(-14 50 33)" />
    <circle cx="32" cy="36" r="18" fill="#fde68a" stroke="#78350f" strokeWidth="2.4" />
    <ellipse cx="25" cy="34" rx="5.5" ry="6.5" fill="#d97706" opacity=".45" />
    <circle cx="25" cy="34" r="2.5" fill="#111" /><circle cx="39" cy="34" r="2.5" fill="#111" />
    <ellipse cx="32" cy="41" rx="4" ry="2.8" fill="#451a03" />
    <path d="M28 46c2 3 6 3 8 0" stroke="#78350f" strokeWidth="2" fill="none" />
  </g>),
  g1_frog: (<g {...S}>
    <circle cx="20" cy="20" r="9" fill="#86efac" stroke="#166534" strokeWidth="2.3" />
    <circle cx="44" cy="20" r="9" fill="#86efac" stroke="#166534" strokeWidth="2.3" />
    <circle cx="20" cy="20" r="4.5" fill="#fff" /><circle cx="44" cy="20" r="4.5" fill="#fff" />
    <circle cx="20" cy="20" r="2.2" fill="#111" /><circle cx="44" cy="20" r="2.2" fill="#111" />
    <ellipse cx="32" cy="40" rx="22" ry="16" fill="#4ade80" stroke="#166534" strokeWidth="2.4" />
    <circle cx="17" cy="40" r="3.2" fill="#fbcfe8" /><circle cx="47" cy="40" r="3.2" fill="#fbcfe8" />
    <path d="M22 44c5 5 15 5 20 0" stroke="#166534" strokeWidth="2.2" fill="none" />
  </g>),
  g1_bee: (<g {...S}>
    <ellipse cx="24" cy="18" rx="8" ry="12" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2.2" transform="rotate(-22 24 18)" />
    <ellipse cx="40" cy="18" rx="8" ry="12" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2.2" transform="rotate(22 40 18)" />
    <ellipse cx="32" cy="39" rx="18" ry="14" fill="#fbbf24" stroke="#78350f" strokeWidth="2.4" />
    <path d="M24 27v24M33 25v28" stroke="#78350f" strokeWidth="4.2" />
    <circle cx="43" cy="36" r="2.3" fill="#111" /><path d="M40 43c2 2 5 2 7 0" stroke="#78350f" strokeWidth="1.8" fill="none" />
  </g>),
  g1_butterfly: (<g {...S}>
    <ellipse cx="19" cy="25" rx="13" ry="11" fill="#f472b6" stroke="#9d174d" strokeWidth="2.2" transform="rotate(-20 19 25)" />
    <ellipse cx="45" cy="25" rx="13" ry="11" fill="#f472b6" stroke="#9d174d" strokeWidth="2.2" transform="rotate(20 45 25)" />
    <ellipse cx="21" cy="43" rx="10" ry="9" fill="#fbcfe8" stroke="#9d174d" strokeWidth="2.2" />
    <ellipse cx="43" cy="43" rx="10" ry="9" fill="#fbcfe8" stroke="#9d174d" strokeWidth="2.2" />
    <rect x="29" y="18" width="6" height="32" rx="3" fill="#7c2d12" />
    <path d="M30 18c-3-6-7-7-9-5M34 18c3-6 7-7 9-5" fill="none" stroke="#7c2d12" strokeWidth="2" />
  </g>),
  g1_penguin: (<g {...S}>
    <ellipse cx="32" cy="36" rx="18" ry="22" fill="#1e293b" stroke="#0f172a" strokeWidth="2.4" />
    <ellipse cx="32" cy="41" rx="12" ry="15" fill="#ffffff" />
    <circle cx="25" cy="28" r="2.4" fill="#fff" /><circle cx="39" cy="28" r="2.4" fill="#fff" />
    <circle cx="25" cy="28" r="1.2" fill="#111" /><circle cx="39" cy="28" r="1.2" fill="#111" />
    <polygon points="28,33 36,33 32,39" fill="#fb923c" stroke="#9a3412" strokeWidth="1.6" />
    <ellipse cx="23" cy="57" rx="5" ry="2.6" fill="#fb923c" /><ellipse cx="41" cy="57" rx="5" ry="2.6" fill="#fb923c" />
  </g>),
  g1_goldfish: (<g {...S}>
    <polygon points="44,32 58,20 55,32 58,44" fill="#fb923c" stroke="#9a3412" strokeWidth="2.2" />
    <ellipse cx="28" cy="32" rx="19" ry="14" fill="#fdba74" stroke="#9a3412" strokeWidth="2.4" />
    <path d="M24 18c4-6 10-6 13 1" fill="#fb923c" stroke="#9a3412" strokeWidth="2" />
    <circle cx="18" cy="29" r="2.6" fill="#111" />
    <path d="M13 35c3 2 6 2 8 0" stroke="#9a3412" strokeWidth="1.8" fill="none" />
  </g>),

  // === 2. TRÁI CÂY & BÁNH KẸO (10) ===
  g1_tomato: (<g {...S}>
    <circle cx="32" cy="36" r="20" fill="#ef4444" stroke="#991b1b" strokeWidth="2.4" />
    <path d="M22 18l10 5 10-5-6 8 6 4-10-3-10 3 6-4z" fill="#22c55e" stroke="#166534" strokeWidth="1.8" />
    <circle cx="25" cy="36" r="2.2" fill="#111" /><circle cx="39" cy="36" r="2.2" fill="#111" />
    <path d="M28 43c2 2.5 6 2.5 8 0" stroke="#fff" strokeWidth="2" fill="none" />
  </g>),
  g1_apple: (<g {...S}>
    <path d="M32 16c-1-5 1-8 4-9" stroke="#78350f" strokeWidth="2.6" fill="none" />
    <path d="M33 14c6-5 13-3 12 3-5 2-9 1-12-3z" fill="#4ade80" stroke="#166534" strokeWidth="2" />
    <path d="M32 20c-10-4-20 4-19 19 1 13 10 20 19 17 9 3 18-4 19-17 1-15-9-23-19-19z" fill="#f87171" stroke="#991b1b" strokeWidth="2.4" />
    <circle cx="25" cy="36" r="2.2" fill="#111" /><circle cx="39" cy="36" r="2.2" fill="#111" />
    <path d="M28 42c2 2 6 2 8 0" stroke="#7f1d1d" strokeWidth="2" fill="none" />
  </g>),
  g1_carrot: (<g {...S}>
    <path d="M32 18c-5-8-10-9-11-6 2 4 6 6 11 6zm0 0c0-9 3-12 6-10 1 4-2 8-6 10zm0 0c6-7 11-7 12-4-2 4-7 5-12 4z" fill="#4ade80" stroke="#166534" strokeWidth="2" />
    <path d="M20 20h24l-9 36c-1 3-5 3-6 0z" fill="#fb923c" stroke="#9a3412" strokeWidth="2.4" />
    <path d="M24 29h8M31 39h7" stroke="#9a3412" strokeWidth="2" />
  </g>),
  g1_strawberry: (<g {...S}>
    <path d="M18 20c4-4 10-4 14 0 4-4 10-4 14 0-3 18-10 36-14 36S21 38 18 20z" fill="#f43f5e" stroke="#9f1239" strokeWidth="2.4" />
    <path d="M22 18l10 5 10-5-5-6-5 3-5-3z" fill="#4ade80" stroke="#166534" strokeWidth="2" />
    <circle cx="26" cy="30" r="1.4" fill="#fef08a" /><circle cx="38" cy="30" r="1.4" fill="#fef08a" />
    <circle cx="32" cy="38" r="1.4" fill="#fef08a" /><circle cx="28" cy="46" r="1.4" fill="#fef08a" /><circle cx="36" cy="46" r="1.4" fill="#fef08a" />
  </g>),
  g1_mango: (<g {...S}>
    <path d="M34 12c6-4 12-2 11 4-5 2-9 0-11-4z" fill="#4ade80" stroke="#166534" strokeWidth="2" />
    <path d="M36 16c13 2 18 16 12 29-5 11-18 15-27 10-8-4-9-15-4-24 5-9 11-16 19-15z" fill="#facc15" stroke="#a16207" strokeWidth="2.4" />
    <circle cx="29" cy="34" r="2.2" fill="#111" /><circle cx="40" cy="36" r="2.2" fill="#111" />
    <path d="M31 41c2 2 5 2 7 0" stroke="#854d0e" strokeWidth="1.8" fill="none" />
  </g>),
  g1_pomelo: (<g {...S}>
    <path d="M32 10v6" stroke="#78350f" strokeWidth="2.4" />
    <path d="M33 14c7-5 13-3 12 3-5 2-9 1-12-3z" fill="#4ade80" stroke="#166534" strokeWidth="2" />
    <path d="M32 16c-6 0-10 8-14 14-5 8-5 24 14 24s19-16 14-24c-4-6-8-14-14-14z" fill="#bef264" stroke="#3f6212" strokeWidth="2.4" />
    <circle cx="26" cy="38" r="2.2" fill="#111" /><circle cx="38" cy="38" r="2.2" fill="#111" />
    <path d="M29 44c2 2 4 2 6 0" stroke="#3f6212" strokeWidth="1.8" fill="none" />
  </g>),
  g1_cookie: (<g {...S}>
    <circle cx="32" cy="32" r="21" fill="#fde68a" stroke="#92400e" strokeWidth="2.4" />
    <circle cx="22" cy="23" r="2.8" fill="#78350f" /><circle cx="40" cy="22" r="2.4" fill="#78350f" />
    <circle cx="43" cy="37" r="2.8" fill="#78350f" /><circle cx="21" cy="40" r="2.4" fill="#78350f" />
    <circle cx="32" cy="33" r="2.6" fill="#78350f" /><circle cx="33" cy="45" r="2.2" fill="#78350f" />
  </g>),
  g1_lollipop: (<g {...S}>
    <line x1="32" y1="38" x2="32" y2="59" stroke="#94a3b8" strokeWidth="3.5" />
    <circle cx="32" cy="25" r="17" fill="#fbcfe8" stroke="#be185d" strokeWidth="2.4" />
    <path d="M32 25m-4 0a4 4 0 1 1 8 0a7 7 0 1 1-14 0a11 11 0 1 1 22 0" fill="none" stroke="#ec4899" strokeWidth="2.6" />
  </g>),
  g1_balloon: (<g {...S}>
    <ellipse cx="32" cy="26" rx="17" ry="20" fill="#fb7185" stroke="#be123c" strokeWidth="2.4" />
    <ellipse cx="25" cy="19" rx="3.5" ry="6" fill="#fff" opacity=".55" transform="rotate(-20 25 19)" />
    <polygon points="29,46 35,46 32,50" fill="#fb7185" stroke="#be123c" strokeWidth="1.8" />
    <path d="M32 50c-3 4 3 6 0 10" fill="none" stroke="#64748b" strokeWidth="2" />
  </g>),
  g1_sunflower: (<g {...S}>
    {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
      <ellipse key={d} cx="32" cy="13" rx="6" ry="10" fill="#facc15" stroke="#a16207" strokeWidth="2" transform={`rotate(${d} 32 32)`} />
    ))}
    <circle cx="32" cy="32" r="12" fill="#92400e" stroke="#451a03" strokeWidth="2.2" />
    <circle cx="28" cy="30" r="1.8" fill="#fff" /><circle cx="36" cy="30" r="1.8" fill="#fff" />
    <path d="M28 36c2 2 6 2 8 0" stroke="#fef08a" strokeWidth="1.8" fill="none" />
  </g>),

  // === 3. ĐỒ DÙNG HỌC TẬP LỚP 1 (10) ===
  g1_pencil: (<g {...S} transform="rotate(-35 32 32)">
    <rect x="24" y="8" width="16" height="9" rx="3" fill="#f9a8d4" stroke="#9d174d" strokeWidth="2.2" />
    <rect x="24" y="17" width="16" height="30" fill="#facc15" stroke="#a16207" strokeWidth="2.2" />
    <polygon points="24,47 40,47 32,59" fill="#fde68a" stroke="#a16207" strokeWidth="2.2" />
    <polygon points="29,54 35,54 32,59" fill="#1e293b" />
    <circle cx="29" cy="30" r="1.7" fill="#111" /><circle cx="35" cy="30" r="1.7" fill="#111" />
    <path d="M29 35c1.5 1.8 4.5 1.8 6 0" stroke="#78350f" strokeWidth="1.6" fill="none" />
  </g>),
  g1_eraser: (<g {...S} transform="rotate(-15 32 32)">
    <rect x="10" y="20" width="22" height="24" rx="4" fill="#fca5a5" stroke="#991b1b" strokeWidth="2.3" />
    <rect x="30" y="20" width="24" height="24" rx="4" fill="#93c5fd" stroke="#1e40af" strokeWidth="2.3" />
    <circle cx="39" cy="30" r="1.8" fill="#111" /><circle cx="46" cy="30" r="1.8" fill="#111" />
    <path d="M40 36c1.5 1.5 3.5 1.5 5 0" stroke="#1e3a8a" strokeWidth="1.6" fill="none" />
  </g>),
  g1_ruler: (<g {...S} transform="rotate(-25 32 32)">
    <rect x="6" y="21" width="52" height="22" rx="4" fill="#fde68a" stroke="#b45309" strokeWidth="2.4" />
    {[14, 22, 30, 38, 46, 52].map((x, i) => (
      <line key={x} x1={x} y1="21" x2={x} y2={i % 2 === 0 ? 31 : 27} stroke="#92400e" strokeWidth="2" />
    ))}
    <text x="32" y="40" textAnchor="middle" fontSize="9" fontWeight="800" fill="#92400e">cm</text>
  </g>),
  g1_sticks: (<g {...S}>
    {[16, 21, 26, 31, 36, 41, 46].map((x, i) => (
      <rect key={x} x={x} y="10" width="4.5" height="44" rx="1.5" fill={i % 2 === 0 ? '#fde047' : '#fdba74'} stroke="#78350f" strokeWidth="1.6" />
    ))}
    <rect x="13" y="29" width="40" height="7" rx="3" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
  </g>),
  g1_cube: (<g {...S}>
    <polygon points="32,8 54,19 32,30 10,19" fill="#fde047" stroke="#111827" strokeWidth="2.2" />
    <polygon points="10,19 32,30 32,54 10,43" fill="#fb923c" stroke="#111827" strokeWidth="2.2" />
    <polygon points="54,19 32,30 32,54 54,43" fill="#38bdf8" stroke="#111827" strokeWidth="2.2" />
  </g>),
  g1_slate: (<g {...S}>
    <rect x="8" y="12" width="48" height="38" rx="5" fill="#166534" stroke="#92400e" strokeWidth="3.5" />
    <text x="32" y="36" textAnchor="middle" fontSize="14" fontWeight="800" fill="#ffffff">1+2=3</text>
    <rect x="20" y="50" width="24" height="5" rx="2" fill="#facc15" stroke="#92400e" strokeWidth="1.6" />
  </g>),
  g1_notebook: (<g {...S}>
    <rect x="12" y="8" width="40" height="48" rx="5" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2.4" />
    <line x1="20" y1="8" x2="20" y2="56" stroke="#f87171" strokeWidth="1.6" />
    {[18, 26, 34, 42, 50].map((y) => <line key={y} x1="12" y1={y} x2="52" y2={y} stroke="#7dd3fc" strokeWidth="1.2" />)}
    <rect x="24" y="15" width="20" height="10" rx="2" fill="#ffffff" stroke="#0284c7" strokeWidth="1.5" />
  </g>),
  g1_crayons: (<g {...S}>
    <rect x="15" y="12" width="7" height="26" fill="#ef4444" stroke="#991b1b" strokeWidth="1.8" />
    <rect x="24" y="8" width="7" height="30" fill="#facc15" stroke="#a16207" strokeWidth="1.8" />
    <rect x="33" y="10" width="7" height="28" fill="#4ade80" stroke="#166534" strokeWidth="1.8" />
    <rect x="42" y="13" width="7" height="25" fill="#38bdf8" stroke="#0369a1" strokeWidth="1.8" />
    <rect x="11" y="28" width="42" height="28" rx="4" fill="#fed7aa" stroke="#9a3412" strokeWidth="2.4" />
    <text x="32" y="46" textAnchor="middle" fontSize="11" fontWeight="800" fill="#9a3412">SÁP</text>
  </g>),
  g1_backpack: (<g {...S}>
    <path d="M24 14a8 8 0 0 1 16 0" fill="none" stroke="#9a3412" strokeWidth="3" />
    <rect x="13" y="16" width="38" height="40" rx="12" fill="#fb923c" stroke="#9a3412" strokeWidth="2.4" />
    <rect x="19" y="34" width="26" height="16" rx="5" fill="#fef08a" stroke="#9a3412" strokeWidth="2.2" />
    <line x1="25" y1="40" x2="39" y2="40" stroke="#9a3412" strokeWidth="2.2" />
  </g>),
  g1_alarm: (<g {...S}>
    <circle cx="15" cy="17" r="7" fill="#facc15" stroke="#92400e" strokeWidth="2.2" />
    <circle cx="49" cy="17" r="7" fill="#facc15" stroke="#92400e" strokeWidth="2.2" />
    <circle cx="32" cy="36" r="19" fill="#ffffff" stroke="#dc2626" strokeWidth="3.2" />
    <line x1="32" y1="36" x2="32" y2="23" stroke="#0284c7" strokeWidth="2.4" />
    <line x1="32" y1="36" x2="41" y2="36" stroke="#dc2626" strokeWidth="3" />
    <circle cx="32" cy="36" r="2.5" fill="#111" />
  </g>),

  // === 4. ĐỒ CHƠI & PHƯƠNG TIỆN (10) ===
  g1_train: (<g {...S}>
    <rect x="14" y="14" width="10" height="14" rx="2" fill="#f97316" stroke="#7c2d12" strokeWidth="2" />
    <rect x="10" y="26" width="26" height="22" rx="4" fill="#fb923c" stroke="#7c2d12" strokeWidth="2.2" />
    <rect x="34" y="18" width="20" height="30" rx="4" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.2" />
    <rect x="38" y="22" width="12" height="10" rx="2" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.6" />
    <circle cx="20" cy="50" r="6" fill="#334155" stroke="#0f172a" strokeWidth="2" />
    <circle cx="44" cy="50" r="7" fill="#334155" stroke="#0f172a" strokeWidth="2" />
  </g>),
  g1_car: (<g {...S}>
    <path d="M16 32l6-12h20l6 12z" fill="#bae6fd" stroke="#0369a1" strokeWidth="2.2" />
    <rect x="8" y="32" width="48" height="16" rx="6" fill="#ef4444" stroke="#991b1b" strokeWidth="2.4" />
    <circle cx="20" cy="49" r="6.5" fill="#334155" stroke="#0f172a" strokeWidth="2" />
    <circle cx="44" cy="49" r="6.5" fill="#334155" stroke="#0f172a" strokeWidth="2" />
    <circle cx="20" cy="49" r="2.2" fill="#fff" /><circle cx="44" cy="49" r="2.2" fill="#fff" />
  </g>),
  g1_plane: (<g {...S}>
    <polygon points="8,32 56,12 42,52 28,38" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.4" />
    <line x1="56" y1="12" x2="28" y2="38" stroke="#0284c7" strokeWidth="2" />
  </g>),
  g1_boat: (<g {...S}>
    <polygon points="32,10 32,38 14,38" fill="#fef08a" stroke="#a16207" strokeWidth="2.2" />
    <polygon points="35,14 52,38 35,38" fill="#fbcfe8" stroke="#be185d" strokeWidth="2.2" />
    <path d="M10 42h44l-6 12H16z" fill="#fb923c" stroke="#9a3412" strokeWidth="2.4" />
  </g>),
  g1_teddy: (<g {...S}>
    <circle cx="17" cy="18" r="8" fill="#d97706" stroke="#78350f" strokeWidth="2.2" />
    <circle cx="47" cy="18" r="8" fill="#d97706" stroke="#78350f" strokeWidth="2.2" />
    <circle cx="17" cy="18" r="4" fill="#fde68a" /><circle cx="47" cy="18" r="4" fill="#fde68a" />
    <circle cx="32" cy="36" r="19" fill="#d97706" stroke="#78350f" strokeWidth="2.4" />
    <ellipse cx="32" cy="42" rx="9" ry="7" fill="#fde68a" />
    <circle cx="25" cy="32" r="2.4" fill="#111" /><circle cx="39" cy="32" r="2.4" fill="#111" />
    <ellipse cx="32" cy="39" rx="3.2" ry="2.2" fill="#451a03" />
  </g>),
  g1_blocks: (<g {...S}>
    <rect x="10" y="34" width="20" height="20" rx="3" fill="#fb923c" stroke="#9a3412" strokeWidth="2.2" />
    <rect x="34" y="34" width="20" height="20" rx="3" fill="#4ade80" stroke="#166534" strokeWidth="2.2" />
    <polygon points="32,10 46,34 18,34" fill="#60a5fa" stroke="#1e40af" strokeWidth="2.2" />
  </g>),
  g1_kite: (<g {...S}>
    <polygon points="32,8 50,28 32,48 14,28" fill="#facc15" stroke="#a16207" strokeWidth="2.4" />
    <line x1="32" y1="8" x2="32" y2="48" stroke="#a16207" strokeWidth="2" />
    <line x1="14" y1="28" x2="50" y2="28" stroke="#a16207" strokeWidth="2" />
    <path d="M32 48c-4 6 6 8 2 12" fill="none" stroke="#e11d48" strokeWidth="2.2" />
  </g>),
  g1_dice: (<g {...S}>
    <rect x="10" y="10" width="44" height="44" rx="9" fill="#ffffff" stroke="#1e293b" strokeWidth="2.8" />
    {[22, 42].map((x) => [21, 32, 43].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3.4" fill="#e11d48" />))}
  </g>),
  g1_drum: (<g {...S}>
    <ellipse cx="32" cy="34" rx="22" ry="18" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.4" />
    <ellipse cx="32" cy="20" rx="18" ry="6" fill="#fef3c7" stroke="#92400e" strokeWidth="2.2" />
    <line x1="18" y1="10" x2="30" y2="20" stroke="#78350f" strokeWidth="2.4" />
    <line x1="46" y1="10" x2="34" y2="20" stroke="#78350f" strokeWidth="2.4" />
  </g>),
  g1_house: (<g {...S}>
    <polygon points="32,10 10,30 54,30" fill="#fb7185" stroke="#9f1239" strokeWidth="2.4" />
    <rect x="15" y="30" width="34" height="24" fill="#fef3c7" stroke="#92400e" strokeWidth="2.4" />
    <rect x="27" y="40" width="10" height="14" fill="#60a5fa" stroke="#1e40af" strokeWidth="2" />
  </g>),

  // === 5. THIÊN NHIÊN & THỜI TIẾT (10) ===
  g1_sun: (<g {...S}>
    {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
      <line key={d} x1="32" y1="6" x2="32" y2="12" stroke="#f59e0b" strokeWidth="3.2" transform={`rotate(${d} 32 32)`} />
    ))}
    <circle cx="32" cy="32" r="15" fill="#fde047" stroke="#d97706" strokeWidth="2.4" />
    <circle cx="27" cy="30" r="2.1" fill="#111" /><circle cx="37" cy="30" r="2.1" fill="#111" />
    <path d="M27 36c2.5 2.5 7.5 2.5 10 0" stroke="#b45309" strokeWidth="2" fill="none" />
  </g>),
  g1_cloud: (<g {...S}>
    <path d="M18 46a11 11 0 0 1 0-22 14 14 0 0 1 27-2 11 11 0 0 1 2 24z" fill="#fbcfe8" stroke="#be185d" strokeWidth="2.4" />
    <circle cx="26" cy="35" r="2" fill="#111" /><circle cx="38" cy="35" r="2" fill="#111" />
    <path d="M29 40c1.5 1.8 4.5 1.8 6 0" stroke="#9d174d" strokeWidth="1.8" fill="none" />
  </g>),
  g1_rainbow: (<g {...S}>
    <path d="M8 46a24 24 0 0 1 48 0" fill="none" stroke="#f87171" strokeWidth="5.5" />
    <path d="M14 46a18 18 0 0 1 36 0" fill="none" stroke="#facc15" strokeWidth="5.5" />
    <path d="M20 46a12 12 0 0 1 24 0" fill="none" stroke="#4ade80" strokeWidth="5.5" />
    <path d="M26 46a6 6 0 0 1 12 0" fill="none" stroke="#60a5fa" strokeWidth="5.5" />
  </g>),
  g1_moon: (<g {...S}>
    <path d="M40 12a21 21 0 1 0 12 36 16 16 0 1 1-12-36z" fill="#fef08a" stroke="#ca8a04" strokeWidth="2.4" />
  </g>),
  g1_star: (<g {...S}>
    <polygon points="32,7 39,23 56,25 43,37 47,54 32,45 17,54 21,37 8,25 25,23" fill="#fde047" stroke="#ca8a04" strokeWidth="2.4" />
    <circle cx="27" cy="31" r="2" fill="#111" /><circle cx="37" cy="31" r="2" fill="#111" />
    <path d="M28 37c2 2 6 2 8 0" stroke="#a16207" strokeWidth="1.8" fill="none" />
  </g>),
  g1_mushroom: (<g {...S}>
    <rect x="24" y="34" width="16" height="20" rx="5" fill="#fef3c7" stroke="#92400e" strokeWidth="2.3" />
    <path d="M10 36c0-16 10-24 22-24s22 8 22 24z" fill="#ef4444" stroke="#991b1b" strokeWidth="2.4" />
    <circle cx="23" cy="24" r="3.5" fill="#fff" /><circle cx="38" cy="21" r="4" fill="#fff" /><circle cx="44" cy="30" r="2.8" fill="#fff" />
  </g>),
  g1_leaf: (<g {...S}>
    <path d="M14 50c2-24 18-38 38-38-2 24-16 38-38 38z" fill="#4ade80" stroke="#166534" strokeWidth="2.4" />
    <path d="M14 50L44 20" stroke="#166534" strokeWidth="2" />
  </g>),
  g1_drop: (<g {...S}>
    <path d="M32 10c0 0-18 20-18 32a18 18 0 0 0 36 0c0-12-18-32-18-32z" fill="#7dd3fc" stroke="#0369a1" strokeWidth="2.4" />
    <circle cx="26" cy="40" r="2" fill="#111" /><circle cx="38" cy="40" r="2" fill="#111" />
    <path d="M29 46c1.5 1.8 4.5 1.8 6 0" stroke="#0369a1" strokeWidth="1.8" fill="none" />
  </g>),
  g1_daisy: (<g {...S}>
    {[0, 60, 120, 180, 240, 300].map((d) => (
      <ellipse key={d} cx="32" cy="16" rx="6.5" ry="11" fill="#ffffff" stroke="#64748b" strokeWidth="2" transform={`rotate(${d} 32 32)`} />
    ))}
    <circle cx="32" cy="32" r="9.5" fill="#facc15" stroke="#ca8a04" strokeWidth="2.2" />
  </g>),
  g1_grass: (<g {...S}>
    <path d="M12 52c-2-12 2-20 8-24-2 10 0 18 4 24M28 52c-2-16 2-26 6-30 2 10 2 20 2 30M40 52c2-12 8-20 14-22-4 10-4 16-4 22" fill="#4ade80" stroke="#166534" strokeWidth="2.2" />
    <circle cx="20" cy="24" r="4" fill="#f472b6" stroke="#9d174d" strokeWidth="1.6" />
    <circle cx="48" cy="28" r="4" fill="#facc15" stroke="#a16207" strokeWidth="1.6" />
  </g>),

  // === 6. KHEN THƯỞNG & PHIẾU BÉ NGOAN (10) ===
  g1_score10: (<g {...S}>
    {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
      <circle key={d} cx="32" cy="12" r="7" fill="#fda4af" stroke="#e11d48" strokeWidth="1.8" transform={`rotate(${d} 32 32)`} />
    ))}
    <circle cx="32" cy="32" r="15" fill="#fef08a" stroke="#e11d48" strokeWidth="2.4" />
    <text x="32" y="38" textAnchor="middle" fontSize="16" fontWeight="900" fill="#dc2626">10</text>
  </g>),
  g1_stamp_ngoan: (<g {...S}>
    <rect x="6" y="16" width="52" height="32" rx="10" fill="#fef08a" stroke="#ea580c" strokeWidth="2.6" />
    <text x="32" y="30" textAnchor="middle" fontSize="10" fontWeight="900" fill="#c2410c">BÉ</text>
    <text x="32" y="42" textAnchor="middle" fontSize="11" fontWeight="900" fill="#e11d48">NGOAN!</text>
  </g>),
  g1_stamp_gioi: (<g {...S}>
    <rect x="6" y="16" width="52" height="32" rx="10" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.6" />
    <text x="32" y="30" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#15803d">GIỎI</text>
    <text x="32" y="42" textAnchor="middle" fontSize="11" fontWeight="900" fill="#ea580c">QUÁ!</text>
  </g>),
  g1_stamp_cham: (<g {...S}>
    <rect x="6" y="16" width="52" height="32" rx="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.6" />
    <text x="32" y="30" textAnchor="middle" fontSize="10" fontWeight="900" fill="#0369a1">CHĂM</text>
    <text x="32" y="42" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0284c7">CHỈ!</text>
  </g>),
  g1_stamp_colen: (<g {...S}>
    <rect x="6" y="15" width="52" height="34" rx="10" fill="#fce7f3" stroke="#db2777" strokeWidth="2.6" />
    <text x="32" y="29" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#be185d">CỐ LÊN</text>
    <text x="32" y="42" textAnchor="middle" fontSize="10" fontWeight="900" fill="#ea580c">BÉ ƠI!</text>
  </g>),
  g1_trophy: (<g {...S}>
    <path d="M18 14h28v14a14 14 0 0 1-28 0z" fill="#facc15" stroke="#a16207" strokeWidth="2.4" />
    <path d="M18 18H10a6 6 0 0 0 8 8M46 18h8a6 6 0 0 1-8 8" fill="none" stroke="#a16207" strokeWidth="2.2" />
    <line x1="32" y1="42" x2="32" y2="50" stroke="#a16207" strokeWidth="3.5" />
    <rect x="20" y="50" width="24" height="6" rx="2" fill="#d97706" stroke="#78350f" strokeWidth="2" />
  </g>),
  g1_crown: (<g {...S}>
    <polygon points="10,48 14,18 26,32 32,14 38,32 50,18 54,48" fill="#facc15" stroke="#a16207" strokeWidth="2.4" />
    <circle cx="32" cy="12" r="3" fill="#f43f5e" /><circle cx="14" cy="16" r="2.6" fill="#38bdf8" /><circle cx="50" cy="16" r="2.6" fill="#38bdf8" />
  </g>),
  g1_heart: (<g {...S}>
    <path d="M32 52S10 38 10 23a12 12 0 0 1 22-6.5A12 12 0 0 1 54 23c0 15-22 29-22 29z" fill="#fb7185" stroke="#be123c" strokeWidth="2.4" />
    <path d="M22 20c-2 2-3 5-2 7" stroke="#fff" strokeWidth="2.5" fill="none" />
  </g>),
  g1_smile: (<g {...S}>
    <circle cx="32" cy="32" r="22" fill="#fde047" stroke="#ca8a04" strokeWidth="2.6" />
    <circle cx="24" cy="27" r="2.8" fill="#111" /><circle cx="40" cy="27" r="2.8" fill="#111" />
    <circle cx="19" cy="34" r="3.5" fill="#fda4af" /><circle cx="45" cy="34" r="3.5" fill="#fda4af" />
    <path d="M22 36c3 7 17 7 20 0" stroke="#92400e" strokeWidth="2.6" fill="none" />
  </g>),
  g1_like: (<g {...S}>
    <rect x="10" y="28" width="12" height="24" rx="3" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.2" />
    <path d="M22 30l8-16c3-2 6 0 6 4l-1 10h13c4 0 6 3 5 7l-3 12c-1 3-3 5-7 5H22z" fill="#fde68a" stroke="#b45309" strokeWidth="2.4" />
  </g>),
}
