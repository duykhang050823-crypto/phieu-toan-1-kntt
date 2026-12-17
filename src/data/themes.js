// Kho Phong cách phiếu Toán 1 – KNTT (24 Phong cách siêu đáng yêu Lớp 1 + Kho chủ đề mở rộng)
// Giữ nguyên các ID cũ (farm, ocean, space, forest, festival, bw, school) để tương thích 100% mẫu đã lưu.

export function normalizeVi(str = '') {
  return String(str)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim()
}

export const THEME_CATEGORIES = [
  { id: 'all', label: 'Tất cả' },
  { id: 'g1_school', label: 'Ngày đầu đến trường (6)' },
  { id: 'g1_pets', label: 'Thú bông & Nông trại (6)' },
  { id: 'g1_fairy', label: 'Cổ tích & Cầu vồng (6)' },
  { id: 'g1_toys', label: 'Đoàn tàu & Mùa hè (6)' },
  { id: 'nature', label: 'Thiên nhiên' },
  { id: 'animals', label: 'Động vật' },
  { id: 'ocean', label: 'Đại dương' },
  { id: 'space', label: 'Vũ trụ' },
  { id: 'school', label: 'Trường học' },
  { id: 'farm', label: 'Nông trại & Ẩm thực' },
  { id: 'fairy', label: 'Cổ tích' },
  { id: 'festival', label: 'Lễ hội VN' },
  { id: 'sport', label: 'Thể thao & Xe' },
  { id: 'minimal', label: 'Tối giản / Đen trắng' },
]

// [id, cat, name, desc, accent, secondary, soft, band, paper, deco4, border, frame, lineArt]
const RAW_THEMES = [
  // === 24 PHONG CÁCH / CHỦ ĐỀ SIÊU ĐÁNG YÊU CHO HỌC SINH LỚP 1 (4 NHÓM × 6 MẪU) ===
  // 1. Ngày đầu đến trường & Góc học tập của bé (6 mẫu)
  ['g1_sch_board', 'g1_school', 'Bảng xanh phấn trắng Lớp 1', 'Viền bảng xanh lớp học – vàng nắng ấm, trung tâm trắng sáng', '#15803d', '#ea580c', '#f0fdf4', '#dcfce7', '#ffffff', ['book', 'pencil', 'star', 'apple'], 'classic_notebook', 'solid', false],
  ['g1_sch_crayon', 'g1_school', 'Hộp bút sáp sắc màu', 'Viền bút chì & sáp màu – cam đào dịu mắt cho bé 6 tuổi', '#ea580c', '#eab308', '#fff7ed', '#fed7aa', '#ffffff', ['pencil', 'star', 'balloon', 'flower'], 'corner_pencil', 'dashed', false],
  ['g1_sch_ruler', 'g1_school', 'Thước kẻ & Vở ô ly', 'Tông vàng nắng – xanh lá non, viền kẻ vở thân thuộc', '#d97706', '#16a34a', '#fffbeb', '#fef08a', '#ffffff', ['pencil', 'book', 'cube', 'star'], 'stitch', 'dashed', false],
  ['g1_sch_backpack', 'g1_school', 'Ba lô nhỏ đến trường', 'Đỏ cam dịu – vàng kem tươi vui, tiếp sức bé vào lớp 1', '#dc2626', '#f59e0b', '#fef2f2', '#fed7aa', '#ffffff', ['book', 'balloon', 'star', 'heart'], 'bunting_flags', 'solid', false],
  ['g1_sch_desk', 'g1_school', 'Góc học tập của bé', 'Xanh lá mạ – cam mơ nhẹ nhàng, sạch sẽ khi in', '#16a34a', '#f97316', '#f0fdf4', '#fef3c7', '#ffffff', ['pencil', 'apple', 'book', 'sun'], 'soft_round', 'solid', false],
  ['g1_sch_star10', 'g1_school', 'Hoa điểm 10 đầu tiên', 'Đỏ cam rực rỡ – vàng sao khen thưởng phiếu bé ngoan', '#e11d48', '#eab308', '#fff1f2', '#fef08a', '#ffffff', ['star', 'flower', 'heart', 'balloon'], 'corner_star', 'solid', false],

  // 2. Vương quốc Thú bông & Nông trại vui vẻ (6 mẫu)
  ['g1_pet_teddy', 'g1_pets', 'Gấu bông kem sữa', 'Viền gấu bông & tim nhỏ – tông kem sữa ấm áp dễ đọc', '#b45309', '#f472b6', '#fffbeb', '#fde68a', '#ffffff', ['cat', 'heart', 'star', 'balloon'], 'soft_round', 'solid', false],
  ['g1_pet_bunny', 'g1_pets', 'Thỏ trắng vườn cà rốt', 'Hồng phấn ngọt ngào – cam cà rốt, viền dây hoa xinh', '#db2777', '#ea580c', '#fdf2f8', '#fbcfe8', '#ffffff', ['rabbit', 'carrot', 'flower', 'heart'], 'scallop', 'solid', false],
  ['g1_pet_chick', 'g1_pets', 'Gà con lon ton sân cỏ', 'Vàng nắng – xanh lá non, viền hàng rào gỗ nông trại', '#ca8a04', '#16a34a', '#fefce8', '#fef08a', '#ffffff', ['chick', 'sun', 'flower', 'wheat'], 'fence', 'solid', false],
  ['g1_pet_duck', 'g1_pets', 'Vịt vàng bơi hồ xanh', 'Xanh da trời pastel – vàng vịt con nổi bật, vui tươi', '#0284c7', '#eab308', '#f0f9ff', '#bae6fd', '#ffffff', ['chick', 'fish', 'cloud', 'sun'], 'wave', 'solid', false],
  ['g1_pet_penguin', 'g1_pets', 'Chim cánh cụt tuyết kem', 'Xanh băng nhẹ – hồng phấn dịu mắt, bé thích mê', '#0369a1', '#ec4899', '#f0f9ff', '#e0f2fe', '#ffffff', ['cloud', 'star', 'heart', 'fish'], 'cloud_puff', 'solid', false],
  ['g1_pet_farm', 'g1_pets', 'Nông trại cỏ hoa vui vẻ', 'Hàng rào gỗ & cỏ hoa – xanh cốm, hồng đào tươi sáng', '#15803d', '#f43f5e', '#f0fdf4', '#bbf7d0', '#ffffff', ['rabbit', 'chick', 'flower', 'leaf'], 'spring_wreath', 'solid', false],

  // 3. Khu vườn Cổ tích & Mây Cầu vồng (6 mẫu)
  ['g1_fry_cloud', 'g1_fairy', 'Đám mây cười xanh trời', 'Viền mây bồng bềnh – xanh trời pastel siêu dịu mắt', '#0284c7', '#f472b6', '#f0f9ff', '#bae6fd', '#ffffff', ['cloud', 'sun', 'star', 'balloon'], 'cloud_puff', 'solid', false],
  ['g1_fry_rainbow', 'g1_fairy', 'Cầu vồng pastel kẹo ngọt', 'Hồng dâu – vàng chanh – xanh baby hài hòa cổ tích', '#db2777', '#0ea5e9', '#fdf2f8', '#fbcfe8', '#ffffff', ['cloud', 'star', 'heart', 'flower'], 'corner_cloud', 'solid', false],
  ['g1_fry_sun', 'g1_fairy', 'Ông mặt trời buổi sớm', 'Vàng kem ấm áp – cam đào nắng mai tràn đầy năng lượng', '#ea580c', '#f59e0b', '#fff7ed', '#fef08a', '#ffffff', ['sun', 'cloud', 'bee', 'flower'], 'stars', 'solid', false],
  ['g1_fry_mushroom', 'g1_fairy', 'Ngôi nhà Nấm đỏ chấm bi', 'Đỏ dâu pastel – xanh rêu cổ tích, viền lá non xinh', '#e11d48', '#16a34a', '#fff1f2', '#fecdd3', '#ffffff', ['mushroom', 'leaf', 'flower', 'squirrel'], 'vines', 'solid', false],
  ['g1_fry_butterfly', 'g1_fairy', 'Khu vườn Bướm xinh', 'Tím oải hương – hồng phấn nhẹ nhàng, lãng mạn cổ tích', '#7c3aed', '#ec4899', '#f5f3ff', '#e9d5ff', '#ffffff', ['flower', 'bee', 'heart', 'star'], 'corner_flower', 'solid', false],
  ['g1_fry_mint', 'g1_fairy', 'Khu rừng Cổ tích bạc hà', 'Xanh bạc hà dịu – vàng sao lấp lánh, không rối mắt', '#0d9488', '#f59e0b', '#f0fdfa', '#ccfbf1', '#ffffff', ['leaf', 'mushroom', 'star', 'cloud'], 'corner_leaf', 'solid', false],

  // 4. Đoàn tàu Đồ chơi & Bãi biển mùa hè (6 mẫu)
  ['g1_toy_train', 'g1_toys', 'Đoàn tàu số vui nhộn', 'Viền toa tàu số – xanh ngọc & cam tươi năng động', '#0d9488', '#ea580c', '#f0fdfa', '#fed7aa', '#ffffff', ['train', 'balloon', 'star', 'cloud'], 'chain_link', 'solid', false],
  ['g1_toy_balloon', 'g1_toys', 'Lễ hội Bóng bay sắc màu', 'Xanh trời – vàng cam rực rỡ, viền dây bóng bay', '#0284c7', '#f97316', '#f0f9ff', '#fef08a', '#ffffff', ['balloon', 'star', 'kite', 'sun'], 'balloon_chain', 'solid', false],
  ['g1_toy_shell', 'g1_toys', 'Vỏ sò & Sao biển mùa hè', 'Xanh ngọc biển – cam san hô tươi vui mát lành', '#0891b2', '#ea580c', '#ecfeff', '#cffafe', '#ffffff', ['starfish', 'crab', 'boat', 'sun'], 'sea_wave', 'solid', false],
  ['g1_toy_car', 'g1_toys', 'Thành phố Ô tô đồ chơi', 'Cam tươi – xanh dương sáng, viền zíc-zắc vui mắt', '#ea580c', '#2563eb', '#fff7ed', '#dbeafe', '#ffffff', ['train', 'rocket', 'star', 'sun'], 'zigzag', 'solid', false],
  ['g1_toy_beach', 'g1_toys', 'Bãi biển cát vàng nắng ấm', 'Vàng cát biển – xanh ngọc nước biển mùa hè sôi động', '#d97706', '#0d9488', '#fffbeb', '#ccfbf1', '#ffffff', ['sun', 'boat', 'crab', 'starfish'], 'wave', 'solid', false],
  ['g1_toy_blocks', 'g1_toys', 'Thế giới Khối xếp hình', 'Xanh ngọc – đỏ cam đồ chơi gỗ thông minh lớp 1', '#0f766e', '#e11d48', '#f0fdfa', '#fee2e2', '#ffffff', ['cube', 'sphere', 'star', 'balloon'], 'dash_dot', 'dashed', false],

  // 1. Thiên nhiên & Bốn mùa (10)
  ['nat_spring', 'nature', 'Mùa xuân hoa đào', 'Hồng đào dịu nhẹ – lá non tươi mát', '#db2777', '#16a34a', '#fdf2f8', '#fbcfe8', '#fffbfd', ['flower', 'leaf', 'bee', 'sun'], 'spring_wreath', 'solid', false],
  ['nat_summer', 'nature', 'Mùa hạ nắng vàng', 'Vàng nắng rực rỡ – xanh trời trong veo', '#d97706', '#0284c7', '#fef9c3', '#fde68a', '#fffef7', ['sun', 'cloud', 'flower', 'kite'], 'wave', 'solid', false],
  ['nat_autumn', 'nature', 'Mùa thu lá phong', 'Cam đất ấm áp – vàng thu dịu mắt', '#c2410c', '#ca8a04', '#ffedd5', '#fed7aa', '#fffdf8', ['leaf', 'squirrel', 'sun', 'tree'], 'corner_leaf', 'solid', false],
  ['nat_winter', 'nature', 'Mùa đông tuyết trắng', 'Xanh băng pastel – trắng tinh khôi', '#0369a1', '#64748b', '#e0f2fe', '#bae6fd', '#f8fcff', ['cloud', 'star', 'tree', 'heart'], 'noel_snow', 'dashed', false],
  ['nat_rainbow', 'nature', 'Cầu vồng sau mưa', 'Pastel đa sắc hài hòa – vui tươi', '#7c3aed', '#ec4899', '#f3e8ff', '#fbcfe8', '#ffffff', ['sun', 'cloud', 'star', 'balloon'], 'cloud_puff', 'solid', false],
  ['nat_sunflower', 'nature', 'Vườn hoa hướng dương', 'Vàng hướng dương – nâu ấm thân thiện', '#b45309', '#65a30d', '#fef9c3', '#fde047', '#fffef5', ['flower', 'sun', 'bee', 'leaf'], 'corner_flower', 'solid', false],
  ['nat_meadow', 'nature', 'Đồng cỏ xanh mướt', 'Xanh cốm tươi sáng – thư giãn mắt', '#15803d', '#65a30d', '#dcfce7', '#bbf7d0', '#f9fefb', ['tree', 'leaf', 'bee', 'flower'], 'vines', 'solid', false],
  ['nat_pine', 'nature', 'Đồi thông Đà Lạt', 'Xanh thông trầm dịu – kem sương sớm', '#166534', '#0f766e', '#ecfdf5', '#a7f3d0', '#fafefc', ['tree', 'cloud', 'leaf', 'sun'], 'double', 'double', false],
  ['nat_sunrise', 'nature', 'Bình minh trên núi', 'Cam đào bình minh – xanh núi nhẹ', '#ea580c', '#0d9488', '#fff7ed', '#fed7aa', '#fffcfa', ['sun', 'cloud', 'tree', 'leaf'], 'scallop', 'solid', false],
  ['nat_sunset', 'nature', 'Hoàng hôn tím', 'Tím oải hương – hồng cam hoàng hôn', '#7e22ce', '#db2777', '#faf5ff', '#e9d5ff', '#fdfaff', ['sun', 'cloud', 'star', 'flower'], 'soft_round', 'solid', false],

  // 2. Động vật đáng yêu (10)
  ['ani_puppy', 'animals', 'Cún con tinh nghịch', 'Nâu sữa ấm áp – xanh cổ vịt vui nhộn', '#b45309', '#0284c7', '#fef3c7', '#fde68a', '#fffdf7', ['cat', 'heart', 'star', 'balloon'], 'stitch', 'dashed', false],
  ['ani_cat', 'animals', 'Mèo lười ngủ nướng', 'Cam mơ pastel – kem sữa dịu êm', '#c2410c', '#f59e0b', '#ffedd5', '#fed7aa', '#fffdf9', ['cat', 'fish', 'heart', 'cloud'], 'soft_round', 'solid', false],
  ['ani_panda', 'animals', 'Gấu trúc ăn tre', 'Xanh trúc thanh mát – đen trắng tinh tế', '#15803d', '#334155', '#dcfce7', '#bbf7d0', '#fbfffc', ['leaf', 'tree', 'heart', 'star'], 'vines', 'solid', false],
  ['ani_rabbit', 'animals', 'Thỏ trắng hái cà rốt', 'Hồng phấn dễ thương – cam cà rốt', '#be185d', '#ea580c', '#fce7f3', '#fbcfe8', '#fffbfd', ['rabbit', 'carrot', 'flower', 'heart'], 'scallop', 'solid', false],
  ['ani_fox', 'animals', 'Cáo nhỏ thông minh', 'Cam rừng rực rỡ – xanh lá thông', '#c2410c', '#15803d', '#ffedd5', '#fed7aa', '#fffcf8', ['squirrel', 'leaf', 'mushroom', 'tree'], 'zigzag', 'solid', false],
  ['ani_chick', 'animals', 'Gà con lon ton', 'Vàng ươm đáng yêu – xanh cỏ non', '#ca8a04', '#16a34a', '#fef9c3', '#fde047', '#fffef6', ['chick', 'sun', 'flower', 'wheat'], 'fence', 'solid', false],
  ['ani_duck', 'animals', 'Vịt vàng bơi hồ', 'Xanh hồ trong – vàng vịt con nổi bật', '#0284c7', '#ca8a04', '#e0f2fe', '#fef08a', '#f8fdff', ['chick', 'fish', 'cloud', 'sun'], 'wave', 'solid', false],
  ['ani_elephant', 'animals', 'Voi con tốt bụng', 'Xanh lam nhẹ – xám bạc thân thiện', '#1d4ed8', '#64748b', '#dbeafe', '#bfdbfe', '#f9fbff', ['cloud', 'balloon', 'heart', 'star'], 'cloud_puff', 'solid', false],
  ['ani_giraffe', 'animals', 'Hươu cao cổ', 'Vàng nghệ ấm – nâu đốm vui mắt', '#b45309', '#d97706', '#fef3c7', '#fde68a', '#fffdf6', ['tree', 'sun', 'leaf', 'flower'], 'dash_dot', 'dashed', false],
  ['ani_squirrel', 'animals', 'Sóc nâu nhặt hạt dẻ', 'Nâu hạt dẻ – xanh rêu khu rừng', '#92400e', '#4d7c0f', '#fef3c7', '#d9f99d', '#fdfdf7', ['squirrel', 'leaf', 'mushroom', 'tree'], 'corner_leaf', 'solid', false],

  // 3. Đại dương & Sông nước (10)
  ['ocean', 'ocean', 'Đại dương kỳ thú', 'Xanh biển pastel – cam san hô, viền sóng nước', '#0369a1', '#fb923c', '#e0f2fe', '#bae6fd', '#f8fdff', ['submarine', 'seahorse', 'starfish', 'crab'], 'wave', 'solid', false],
  ['oce_coral', 'ocean', 'Đảo san hô', 'Cam san hô tươi – xanh ngọc biển', '#ea580c', '#0d9488', '#ffedd5', '#99f6e4', '#fffcfa', ['starfish', 'crab', 'fish', 'seahorse'], 'sea_wave', 'solid', false],
  ['oce_dolphin', 'ocean', 'Cá heo vui vẻ', 'Xanh dương sáng – trắng bọt biển', '#0284c7', '#38bdf8', '#e0f2fe', '#bae6fd', '#f7fcff', ['fish', 'starfish', 'cloud', 'sun'], 'wave', 'solid', false],
  ['oce_turtle', 'ocean', 'Rùa biển du ngoạn', 'Xanh ngọc dịu – xanh biển sâu', '#0f766e', '#0369a1', '#ccfbf1', '#99f6e4', '#f7fefe', ['fish', 'seahorse', 'leaf', 'starfish'], 'scallop', 'solid', false],
  ['oce_mermaid', 'ocean', 'Nàng tiên cá', 'Tím ngọc trai – xanh biển mộng mơ', '#7e22ce', '#0891b2', '#f3e8ff', '#cffafe', '#fcfaff', ['seahorse', 'starfish', 'star', 'heart'], 'scallop', 'solid', false],
  ['oce_sub', 'ocean', 'Tàu ngầm vàng', 'Vàng tàu ngầm – xanh dương khám phá', '#b45309', '#0369a1', '#fef9c3', '#bae6fd', '#fffef7', ['submarine', 'fish', 'crab', 'starfish'], 'chain_link', 'solid', false],
  ['oce_lighthouse', 'ocean', 'Hải đăng ven biển', 'Đỏ hải đăng – xanh trời biển', '#dc2626', '#0284c7', '#fee2e2', '#bae6fd', '#fffafa', ['boat', 'sun', 'cloud', 'starfish'], 'double_offset', 'solid', false],
  ['oce_lotus', 'ocean', 'Đầm sen quê em', 'Hồng sen thanh tao – xanh lá sen', '#be185d', '#15803d', '#fce7f3', '#bbf7d0', '#fffbfd', ['flower', 'frog', 'leaf', 'fish'], 'corner_flower', 'solid', false],
  ['oce_mekong', 'ocean', 'Chợ nổi miền Tây', 'Xanh sông nước – cam trái cây chín', '#0f766e', '#d97706', '#ecfdf5', '#fed7aa', '#fafefc', ['boat', 'apple', 'sun', 'leaf'], 'sea_wave', 'solid', false],
  ['oce_beach', 'ocean', 'Bãi biển mùa hè', 'Vàng cát biển – xanh đại dương', '#ca8a04', '#0284c7', '#fef9c3', '#bae6fd', '#fffef8', ['crab', 'starfish', 'sun', 'boat'], 'wave', 'solid', false],

  // 4. Vũ trụ & Khoa học (10)
  ['space', 'space', 'Du hành vũ trụ', 'Xanh dương nhạt – tím pastel, viền sao & hành tinh', '#6d28d9', '#2563eb', '#ede9fe', '#ddd6fe', '#fbfaff', ['rocket', 'astronaut', 'robot', 'planet'], 'stars', 'solid', false],
  ['spa_station', 'space', 'Trạm không gian', 'Xanh thiên thanh – xám công nghệ', '#1d4ed8', '#475569', '#dbeafe', '#e2e8f0', '#f8fafc', ['astronaut', 'rocket', 'planet', 'star'], 'chamfer', 'solid', false],
  ['spa_candy', 'space', 'Hành tinh kẹo ngọt', 'Hồng tím ngân hà – vàng ngôi sao', '#9333ea', '#ec4899', '#fae8ff', '#fbcfe8', '#fdfaff', ['planet', 'star', 'balloon', 'heart'], 'galaxy_band', 'solid', false],
  ['spa_robot', 'space', 'Rô-bốt thông minh', 'Xanh lam kỹ thuật – cam năng lượng', '#0369a1', '#ea580c', '#e0f2fe', '#fed7aa', '#f8fcff', ['robot', 'cube', 'star', 'rocket'], 'corner_robot', 'solid', false],
  ['spa_astro', 'space', 'Phi hành gia nhí', 'Tím chàm sáng – xanh sao băng', '#4f46e5', '#0284c7', '#e0e7ff', '#c7d2fe', '#fafbff', ['astronaut', 'planet', 'star', 'rocket'], 'corner_star', 'solid', false],
  ['spa_galaxy', 'space', 'Dải ngân hà pastel', 'Tím hồng mộng mơ – xanh lam đêm', '#7c3aed', '#0891b2', '#f3e8ff', '#ddd6fe', '#fcfaff', ['star', 'planet', 'cloud', 'rocket'], 'galaxy_band', 'solid', false],
  ['spa_lab', 'space', 'Phòng thí nghiệm nhỏ', 'Xanh lục bảo – xanh dương khoa học', '#059669', '#2563eb', '#d1fae5', '#bfdbfe', '#f7fefb', ['robot', 'cube', 'sphere', 'cylinder'], 'double', 'double', false],
  ['spa_telescope', 'space', 'Kính thiên văn', 'Xanh navy dịu – vàng ánh sao', '#1e40af', '#ca8a04', '#dbeafe', '#fef08a', '#f8faff', ['star', 'planet', 'astronaut', 'cloud'], 'stars', 'solid', false],
  ['spa_meteor', 'space', 'Sao băng ước nguyện', 'Tím xanh huyền dịu – vàng sao băng', '#6d28d9', '#d97706', '#ede9fe', '#fef3c7', '#fcfbff', ['star', 'rocket', 'planet', 'heart'], 'corner_star', 'dashed', false],
  ['spa_rocket', 'space', 'Tên lửa siêu tốc', 'Đỏ cam tên lửa – xanh không gian', '#dc2626', '#2563eb', '#fee2e2', '#dbeafe', '#fffbfb', ['rocket', 'planet', 'star', 'astronaut'], 'dash_dot', 'dashed', false],

  // 5. Trường học & Học tập (10)
  ['school', 'school', 'Trường học thân thiện', 'Hồng pastel thân thiện, viền nét đứt cổ điển', '#be185d', '#db2777', '#fce7f3', '#fbcfe8', '#ffffff', ['book', 'pencil', 'star', 'balloon'], 'dashed', 'dashed', false],
  ['sch_board', 'school', 'Bảng xanh phấn trắng', 'Xanh bảng lớp học – vàng phấn nổi bật', '#166534', '#ca8a04', '#ecfdf5', '#dcfce7', '#f9fefb', ['book', 'pencil', 'star', 'apple'], 'classic_notebook', 'solid', false],
  ['sch_notebook', 'school', 'Sổ tay ô ly', 'Xanh mực tím – kẻ vở quen thuộc', '#1d4ed8', '#7c3aed', '#eff6ff', '#dbeafe', '#ffffff', ['pencil', 'book', 'star', 'heart'], 'classic_notebook', 'solid', false],
  ['sch_crayon', 'school', 'Bút chì màu sắc', 'Cam bút chì – xanh dương tươi sáng', '#ea580c', '#0284c7', '#fff7ed', '#bae6fd', '#fffdf9', ['pencil', 'star', 'flower', 'balloon'], 'corner_pencil', 'solid', false],
  ['sch_library', 'school', 'Thư viện tri thức', 'Nâu kệ sách – kem giấy cổ điển', '#92400e', '#0f766e', '#fef3c7', '#fde68a', '#fffdf7', ['book', 'pencil', 'apple', 'star'], 'double', 'double', false],
  ['sch_desk', 'school', 'Góc học tập gọn gàng', 'Xanh mint sạch sẽ – xám nhẹ hiện đại', '#0f766e', '#475569', '#f0fdfa', '#ccfbf1', '#ffffff', ['book', 'pencil', 'cube', 'star'], 'soft_shadow', 'solid', false],
  ['sch_opening', 'school', 'Ngày khai trường', 'Đỏ khăn quàng – vàng cờ hoa rộn ràng', '#dc2626', '#d97706', '#fef2f2', '#fef08a', '#fffdfd', ['balloon', 'drum', 'book', 'flower'], 'bunting_flags', 'solid', false],
  ['sch_neat', 'school', 'Vở sạch chữ đẹp', 'Xanh mực học trò – hồng kẻ lề dịu', '#1e40af', '#db2777', '#eff6ff', '#fce7f3', '#ffffff', ['pencil', 'book', 'star', 'flower'], 'double_offset', 'solid', false],
  ['sch_ruler', 'school', 'Thước kẻ hình học', 'Xanh kỹ thuật – vàng thước kẻ', '#0369a1', '#ca8a04', '#f0f9ff', '#fef08a', '#ffffff', ['cube', 'cylinder', 'sphere', 'box'], 'chamfer', 'solid', false],
  ['sch_bag', 'school', 'Chiếc cặp xinh xắn', 'Tím hồng cặp sách – vàng ngôi sao', '#9333ea', '#d97706', '#faf5ff', '#fde68a', '#ffffff', ['book', 'pencil', 'apple', 'heart'], 'stitch', 'dashed', false],

  // 6. Nông trại & Ẩm thực (10)
  ['farm', 'farm', 'Nông trại vui vẻ', 'Vàng rơm – xanh lá mạ, viền hàng rào gỗ', '#b45309', '#65a30d', '#fef9c3', '#d9f99d', '#fffef7', ['windmill', 'chick', 'wheat', 'carrot'], 'fence', 'solid', false],
  ['frm_berry', 'farm', 'Vườn dâu tây chín', 'Đỏ dâu tươi – xanh lá dâu ngọt ngào', '#e11d48', '#16a34a', '#ffe4e6', '#fecdd3', '#fffbfc', ['apple', 'flower', 'leaf', 'heart'], 'scallop', 'solid', false],
  ['frm_bakery', 'farm', 'Tiệm bánh ngọt ngào', 'Nâu caramel – hồng kem dâu ấm áp', '#9a3412', '#db2777', '#ffedd5', '#fbcfe8', '#fffcfa', ['cheese', 'heart', 'star', 'flower'], 'corner_ribbon', 'solid', false],
  ['frm_icecream', 'farm', 'Kem tươi mát lạnh', 'Xanh bạc hà – hồng dâu pastel mát dịu', '#0891b2', '#ec4899', '#ecfeff', '#fce7f3', '#fafefe', ['balloon', 'heart', 'star', 'cloud'], 'cloud_puff', 'solid', false],
  ['frm_tropical', 'farm', 'Trái cây nhiệt đới', 'Cam xoài – xanh lá nhiệt đới tươi vui', '#ea580c', '#16a34a', '#fff7ed', '#dcfce7', '#fffef9', ['apple', 'carrot', 'sun', 'leaf'], 'zigzag', 'solid', false],
  ['frm_orange', 'farm', 'Vườn cam trĩu quả', 'Cam chín mọng – xanh vườn cây', '#c2410c', '#15803d', '#ffedd5', '#fed7aa', '#fffdf8', ['apple', 'leaf', 'sun', 'bee'], 'vines', 'solid', false],
  ['frm_rice', 'farm', 'Cánh đồng lúa chín', 'Vàng lúa đồng quê – nâu đất ấm', '#a16207', '#65a30d', '#fefce8', '#fef08a', '#fffef6', ['wheat', 'sun', 'barn', 'chick'], 'fence', 'solid', false],
  ['frm_windmill', 'farm', 'Cối xay gió', 'Xanh trời Hà Lan – đỏ cối xay nổi bật', '#0369a1', '#dc2626', '#e0f2fe', '#fecaca', '#f9fdff', ['windmill', 'cloud', 'flower', 'wheat'], 'double', 'double', false],
  ['frm_honey', 'farm', 'Mật ong ngọt lành', 'Vàng mật ong – nâu tổ ong ấm áp', '#b45309', '#eab308', '#fef9c3', '#fde68a', '#fffef5', ['bee', 'beehive', 'flower', 'sun'], 'corner_bee', 'solid', false],
  ['frm_tea', 'farm', 'Bữa tiệc trà chiều', 'Hồng trà pastel – xanh bạc hà thanh lịch', '#be185d', '#0f766e', '#fdf2f8', '#ccfbf1', '#fffcfd', ['flower', 'heart', 'cheese', 'leaf'], 'corner_ribbon', 'solid', false],

  // 7. Cổ tích & Phép thuật (10)
  ['forest', 'fairy', 'Khu rừng cổ tích', 'Xanh rêu nhạt – nâu gỗ, viền dây leo lá cây', '#4d7c0f', '#78350f', '#ecfccb', '#d9e8b8', '#fcfdf7', ['squirrel', 'mushroom', 'beehive', 'rabbit'], 'vines', 'solid', false],
  ['fai_castle', 'fairy', 'Lâu đài trên mây', 'Tím hoàng gia pastel – xanh mây bồng bềnh', '#7c3aed', '#0284c7', '#f5f3ff', '#e0f2fe', '#fdfcff', ['cloud', 'star', 'balloon', 'heart'], 'cloud_puff', 'solid', false],
  ['fai_unicorn', 'fairy', 'Kỳ lân cầu vồng', 'Hồng tím kỳ diệu – xanh pastel lung linh', '#c026d3', '#38bdf8', '#fae8ff', '#e0f2fe', '#fffbff', ['star', 'heart', 'cloud', 'balloon'], 'galaxy_band', 'solid', false],
  ['fai_mushroom', 'fairy', 'Vườn nấm thần tiên', 'Đỏ nấm chấm bi – xanh rêu kỳ bí', '#dc2626', '#15803d', '#fee2e2', '#dcfce7', '#fffbfb', ['mushroom', 'frog', 'flower', 'leaf'], 'vines', 'solid', false],
  ['fai_secret', 'fairy', 'Khu vườn bí mật', 'Xanh ngọc lục – hồng hoa cổ điển', '#047857', '#be185d', '#ecfdf5', '#fce7f3', '#f9fefb', ['flower', 'leaf', 'bee', 'rabbit'], 'spring_wreath', 'solid', false],
  ['fai_carpet', 'fairy', 'Thảm bay Aladin', 'Tím Ba Tư – vàng ánh kim rực rỡ', '#6d28d9', '#ca8a04', '#ede9fe', '#fef08a', '#fcfbff', ['star', 'cloud', 'lantern', 'sun'], 'double', 'double', false],
  ['fai_balloon', 'fairy', 'Khinh khí cầu', 'Xanh bầu trời – cam đỏ khinh khí cầu', '#0284c7', '#ea580c', '#e0f2fe', '#fed7aa', '#f8fdff', ['balloon', 'cloud', 'sun', 'kite'], 'balloon_chain', 'solid', false],
  ['fai_treasure', 'fairy', 'Đảo kho báu', 'Nâu bản đồ cổ – vàng kho báu khám phá', '#92400e', '#ca8a04', '#fef3c7', '#fde68a', '#fffdf5', ['boat', 'star', 'crab', 'tree'], 'sketch_hand', 'dashed', false],
  ['fai_cotton', 'fairy', 'Xứ sở kẹo bông', 'Hồng phấn kẹo bông – xanh baby dịu', '#db2777', '#0ea5e9', '#fdf2f8', '#e0f2fe', '#fffcfe', ['cloud', 'heart', 'balloon', 'star'], 'corner_cloud', 'solid', false],
  ['fai_treehouse', 'fairy', 'Ngôi nhà trên cây', 'Xanh tán lá – nâu gỗ ấm cúng', '#15803d', '#92400e', '#dcfce7', '#fde68a', '#fafef9', ['tree', 'squirrel', 'leaf', 'sun'], 'fence', 'solid', false],

  // 8. Lễ hội & Văn hóa Việt (10)
  ['festival', 'festival', 'Lễ hội Việt Nam', 'Đỏ cam dịu – vàng ấm, viền hoa mai & đèn lồng', '#c2410c', '#ca8a04', '#ffedd5', '#fed7aa', '#fffdf8', ['lantern', 'banhchung', 'drum', 'lantern'], 'lanterns', 'solid', false],
  ['fes_midautumn', 'festival', 'Đêm hội Trung thu', 'Đỏ đèn ông sao – vàng trăng rằm ấm áp', '#b91c1c', '#d97706', '#fef2f2', '#fef08a', '#fffdf7', ['lantern', 'star', 'drum', 'cloud'], 'midautumn_star', 'solid', false],
  ['fes_tet', 'festival', 'Tết Nguyên Đán', 'Đỏ son may mắn – vàng hoa mai rực rỡ', '#dc2626', '#eab308', '#fee2e2', '#fef08a', '#fffdf6', ['banhchung', 'flower', 'lantern', 'drum'], 'tet_apricot', 'solid', false],
  ['fes_teachers', 'festival', 'Ngày hội 20/11', 'Hồng tri ân – xanh bảng lớp thân thương', '#be185d', '#0f766e', '#fce7f3', '#ccfbf1', '#fffbfd', ['flower', 'book', 'heart', 'pencil'], 'corner_flower', 'solid', false],
  ['fes_children', 'festival', 'Quốc tế Thiếu nhi 1/6', 'Xanh tươi trẻ – vàng cam bóng bay rực rỡ', '#0284c7', '#ea580c', '#e0f2fe', '#fed7aa', '#f9fdff', ['balloon', 'star', 'kite', 'sun'], 'balloon_chain', 'solid', false],
  ['fes_noel', 'festival', 'Noel ấm áp', 'Đỏ Giáng sinh – xanh thông ấm cúng', '#dc2626', '#15803d', '#fee2e2', '#dcfce7', '#fffcfc', ['tree', 'star', 'heart', 'cloud'], 'noel_snow', 'solid', false],
  ['fes_folk', 'festival', 'Trò chơi dân gian', 'Nâu đất – xanh tre mộc mạc vui tươi', '#9a3412', '#15803d', '#ffedd5', '#dcfce7', '#fffdf8', ['kite', 'drum', 'leaf', 'sun'], 'bunting_flags', 'solid', false],
  ['fes_kite', 'festival', 'Diều sáo quê hương', 'Xanh gió đồng – vàng chiều thả diều', '#0369a1', '#ca8a04', '#e0f2fe', '#fef9c3', '#f9fdff', ['kite', 'cloud', 'wheat', 'sun'], 'corner_cloud', 'dashed', false],
  ['fes_ceramic', 'festival', 'Làng gốm Bát Tràng', 'Xanh lam men gốm – trắng sứ tinh tế', '#1e40af', '#0369a1', '#eff6ff', '#dbeafe', '#ffffff', ['flower', 'leaf', 'fish', 'star'], 'double', 'double', false],
  ['fes_aodai', 'festival', 'Áo dài truyền thống', 'Hồng sen tà áo – vàng nhẹ duyên dáng', '#be185d', '#ca8a04', '#fdf2f8', '#fef9c3', '#fffcfd', ['flower', 'lantern', 'heart', 'leaf'], 'corner_lantern', 'solid', false],

  // 9. Thể thao & Phương tiện (10)
  ['spt_football', 'sport', 'Sân cỏ bóng đá', 'Xanh sân cỏ – trắng vạch sân năng động', '#15803d', '#0f172a', '#dcfce7', '#bbf7d0', '#f9fefb', ['sphere', 'star', 'sun', 'balloon'], 'solid_bold', 'solid', false],
  ['spt_race', 'sport', 'Đường đua xe nhỏ', 'Đỏ thể thao – xám đường đua cá tính', '#dc2626', '#334155', '#fee2e2', '#e2e8f0', '#ffffff', ['train', 'star', 'rocket', 'sun'], 'dash_dot', 'dashed', false],
  ['spt_train', 'sport', 'Tàu hỏa du lịch', 'Đỏ đầu máy – xanh đồi núi phiêu lưu', '#b91c1c', '#0f766e', '#fef2f2', '#ccfbf1', '#fffdfd', ['train', 'tree', 'cloud', 'sun'], 'chain_link', 'solid', false],
  ['spt_plane', 'sport', 'Máy bay giấy', 'Xanh da trời – trắng mây nhẹ nhàng', '#0284c7', '#64748b', '#e0f2fe', '#f1f5f9', '#f9fdff', ['kite', 'cloud', 'star', 'sun'], 'dashed', 'dashed', false],
  ['spt_bus', 'sport', 'Xe buýt đến trường', 'Vàng xe buýt – xanh trường học vui tươi', '#ca8a04', '#1d4ed8', '#fef9c3', '#dbeafe', '#fffef7', ['train', 'book', 'pencil', 'sun'], 'double_offset', 'solid', false],
  ['spt_camp', 'sport', 'Cắm trại dã ngoại', 'Xanh lều trại – cam lửa trại ấm áp', '#166534', '#ea580c', '#dcfce7', '#fed7aa', '#fafef9', ['tree', 'star', 'sun', 'leaf'], 'bunting_flags', 'solid', false],
  ['spt_park', 'sport', 'Công viên giải trí', 'Hồng cam lễ hội – xanh bóng bay rộn ràng', '#e11d48', '#0284c7', '#ffe4e6', '#bae6fd', '#fffbfd', ['balloon', 'star', 'kite', 'sun'], 'balloon_chain', 'solid', false],
  ['spt_bike', 'sport', 'Đạp xe buổi sáng', 'Xanh ngọc sáng – vàng nắng mai tươi mới', '#0d9488', '#d97706', '#f0fdfa', '#fef3c7', '#f9fefe', ['sun', 'tree', 'cloud', 'flower'], 'soft_round', 'solid', false],
  ['spt_swim', 'sport', 'Bơi lội mùa hè', 'Xanh hồ bơi mát – cam phao bơi nổi bật', '#0284c7', '#f97316', '#e0f2fe', '#ffedd5', '#f8fdff', ['fish', 'sun', 'starfish', 'cloud'], 'sea_wave', 'solid', false],
  ['spt_kite', 'sport', 'Thả diều cuối tuần', 'Xanh trời rộng – đỏ cam cánh diều', '#0369a1', '#ea580c', '#f0f9ff', '#fed7aa', '#ffffff', ['kite', 'cloud', 'sun', 'leaf'], 'dotted', 'dotted', false],

  // 10. Tối giản & Tiết kiệm mực (10)
  ['bw', 'minimal', 'Tối giản tiết kiệm mực', 'Nét mảnh đen trắng, không nền, học sinh tự tô màu', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['star', 'flower', 'rabbit', 'cloud'], 'bw_simple', 'dashed', true],
  ['min_wall', 'minimal', 'Kẻ khung báo tường', 'Khung đôi cổ điển trang trọng, tiết kiệm mực', '#111827', '#4b5563', '#ffffff', '#f8fafc', '#ffffff', ['book', 'pencil', 'star', 'flower'], 'bw_notebook', 'double', true],
  ['min_sketch', 'minimal', 'Nét bút chì phác thảo', 'Viền vẽ tay tự nhiên, siêu rõ khi photocopy', '#1f2937', '#4b5563', '#ffffff', '#ffffff', '#ffffff', ['pencil', 'star', 'cloud', 'book'], 'bw_pencil', 'dashed', true],
  ['min_classic', 'minimal', 'Khung vở truyền thống', 'Viền liền thanh mảnh chuẩn phiếu kiểm tra', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['book', 'star', 'pencil', 'apple'], 'bw_classic', 'solid', true],
  ['min_color_ani', 'minimal', 'Trắng đen tô màu Động vật', 'Icon động vật nét mảnh để học sinh tự tô màu', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['rabbit', 'cat', 'bee', 'frog'], 'bw_dots', 'dashed', true],
  ['min_color_flo', 'minimal', 'Trắng đen tô màu Hoa lá', 'Viền hoa lá line-art sắc nét cho máy photocopy', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['flower', 'leaf', 'tree', 'bee'], 'bw_floral', 'solid', true],
  ['min_color_spa', 'minimal', 'Trắng đen tô màu Vũ trụ', 'Viền sao & hành tinh nét đen sắc nét', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['rocket', 'planet', 'star', 'robot'], 'bw_stars', 'solid', true],
  ['min_exam', 'minimal', 'Giấy kiểm tra chuẩn', 'Bố cục sạch sẽ, không họa tiết rườm rà', '#0f172a', '#334155', '#ffffff', '#ffffff', '#ffffff', ['star', 'book', 'pencil', 'star'], 'bw_exam', 'solid', true],
  ['min_modern', 'minimal', 'Tối giản Hiện đại (Xám nhạt)', 'Xám trung tính sang trọng, in rõ mọi máy in', '#334155', '#64748b', '#f8fafc', '#f1f5f9', '#ffffff', ['cube', 'sphere', 'star', 'book'], 'bw_geo', 'solid', false],
  ['min_cutout', 'minimal', 'Nét đứt cắt dán', 'Khung nét đứt rõ ràng cho bài tập cắt dán', '#111827', '#374151', '#ffffff', '#ffffff', '#ffffff', ['star', 'heart', 'flower', 'cube'], 'bw_cutout', 'dashed', true],
]

export const THEMES = Object.fromEntries(
  RAW_THEMES.map(([id, cat, name, desc, accent, secondary, soft, band, paper, deco, border, frame, lineArt]) => [
    id,
    {
      id,
      cat,
      name,
      short: name,
      desc,
      accent,
      secondary,
      soft,
      band,
      paper,
      deco,
      border,
      frame,
      lineArt,
      searchKey: normalizeVi(`${name} ${desc} ${cat}`),
    },
  ]),
)

export const THEME_IDS = RAW_THEMES.map((t) => t[0])
export const THEME_LIST = THEME_IDS.map((id) => THEMES[id])
