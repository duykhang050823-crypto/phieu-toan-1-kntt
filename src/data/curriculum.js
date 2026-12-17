// 10 chủ đề – 41 bài học (+ Tiết học đầu tiên) chuẩn SGK Toán 1 – Kết nối tri thức với cuộc sống (KNTT).
// `kind` chọn dạng bài sinh tự động (xem lib/generate.js).
const L = (no, title, kind) => ({ no, title, kind })

export const TOPICS = [
  // ==================== TẬP 1 (CHỦ ĐỀ 1 – 5) ====================
  {
    no: 1,
    vol: 1,
    title: 'Các số từ 0 đến 10',
    lessons: [
      L(0, 'Tiết học đầu tiên', 'intro'),
      L(1, 'Các số 0, 1, 2, 3, 4, 5', 'num0_5'),
      L(2, 'Các số 6, 7, 8, 9, 10', 'num6_10'),
      L(3, 'Nhiều hơn, ít hơn, bằng nhau', 'moreless10'),
      L(4, 'So sánh số', 'cmp10'),
      L(5, 'Mấy và mấy', 'split10'),
      L(6, 'Luyện tập chung', 'num0_10_mix'),
    ],
  },
  {
    no: 2,
    vol: 1,
    title: 'Làm quen với một số hình phẳng',
    lessons: [
      L(7, 'Hình vuông, hình tròn, hình tam giác, hình chữ nhật', 'flatshape'),
      L(8, 'Thực hành lắp ghép, xếp hình', 'flatshape'),
      L(9, 'Luyện tập chung', 'flatshape'),
    ],
  },
  {
    no: 3,
    vol: 1,
    title: 'Phép cộng, phép trừ trong phạm vi 10',
    lessons: [
      L(10, 'Phép cộng trong phạm vi 10', 'add10'),
      L(11, 'Phép trừ trong phạm vi 10', 'sub10'),
      L(12, 'Bảng cộng, bảng trừ trong phạm vi 10', 'addsub10'),
      L(13, 'Luyện tập chung', 'addsub10'),
    ],
  },
  {
    no: 4,
    vol: 1,
    title: 'Làm quen với một số hình khối',
    lessons: [
      L(14, 'Khối lập phương, khối hộp chữ nhật', 'solid1'),
      L(15, 'Vị trí, định hướng trong không gian', 'position'),
      L(16, 'Luyện tập chung', 'solid1'),
    ],
  },
  {
    no: 5,
    vol: 1,
    title: 'Ôn tập học kì 1',
    lessons: [
      L(17, 'Ôn tập các số trong phạm vi 10', 'num0_10_mix'),
      L(18, 'Ôn tập phép cộng, phép trừ trong phạm vi 10', 'addsub10'),
      L(19, 'Ôn tập hình học', 'flatshape'),
      L(20, 'Ôn tập chung', 'addsub10'),
    ],
  },

  // ==================== TẬP 2 (CHỦ ĐỀ 6 – 10) ====================
  {
    no: 6,
    vol: 2,
    title: 'Các số đến 100',
    lessons: [
      L(21, 'Số có hai chữ số', 'num100'),
      L(22, 'So sánh số có hai chữ số', 'cmp100'),
      L(23, 'Bảng các số từ 1 đến 100', 'table100'),
      L(24, 'Luyện tập chung', 'num100'),
    ],
  },
  {
    no: 7,
    vol: 2,
    title: 'Độ dài và đo độ dài',
    lessons: [
      L(25, 'Dài hơn, ngắn hơn', 'length_cmp'),
      L(26, 'Đơn vị đo độ dài', 'cm_measure'),
      L(27, 'Thực hành ước lượng và đo độ dài', 'cm_measure'),
      L(28, 'Luyện tập chung', 'cm_measure'),
    ],
  },
  {
    no: 8,
    vol: 2,
    title: 'Phép cộng, phép trừ (không nhớ) trong phạm vi 100',
    lessons: [
      L(29, 'Phép cộng số có hai chữ số với số có một chữ số', 'add100_21'),
      L(30, 'Phép cộng số có hai chữ số với số có hai chữ số', 'add100_22'),
      L(31, 'Phép trừ số có hai chữ số cho số có một chữ số', 'sub100_21'),
      L(32, 'Phép trừ số có hai chữ số cho số có hai chữ số', 'sub100_22'),
      L(33, 'Luyện tập chung', 'addsub100'),
    ],
  },
  {
    no: 9,
    vol: 2,
    title: 'Thời gian. Giờ và lịch',
    lessons: [
      L(34, 'Xem giờ đúng trên đồng hồ', 'clock1'),
      L(35, 'Các ngày trong tuần', 'week1'),
      L(36, 'Thực hành xem lịch và giờ', 'calendar1'),
      L(37, 'Luyện tập chung', 'calendar1'),
    ],
  },
  {
    no: 10,
    vol: 2,
    title: 'Ôn tập cuối năm',
    lessons: [
      L(38, 'Ôn tập các số và phép tính trong phạm vi 10', 'addsub10'),
      L(39, 'Ôn tập các số và phép tính trong phạm vi 100', 'addsub100'),
      L(40, 'Ôn tập hình học và đo lường', 'cm_measure'),
      L(41, 'Ôn tập chung', 'addsub100'),
    ],
  },
]

export const LESSONS = TOPICS.flatMap((t) =>
  t.lessons.map((l) => ({ ...l, topic: t.no, vol: t.vol, topicTitle: t.title })),
)

export const lessonByNo = (no) => LESSONS.find((l) => l.no === no) || LESSONS[1] || LESSONS[0]

export const lessonLabel = (lesson) =>
  !lesson ? '' : lesson.no === 0 ? lesson.title : `Bài ${lesson.no}: ${lesson.title}`

export const GOALS = [
  { id: 'kp', label: 'Khám phá' },
  { id: 'hd', label: 'Hoạt động' },
  { id: 'lt', label: 'Luyện tập' },
]
