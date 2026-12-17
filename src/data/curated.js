// Dữ liệu mẫu bám sát SGK Toán 1 – Kết nối tri thức với cuộc sống (KNTT) cho các bài tiêu biểu.
import {
  compare, eqItem, fill, g1CalendarWeekBlock, g1ClockHourBlock, g1CountVisualBlock,
  g1PlaceValueBlock, g1RulerCmBlock, g1ShapesBlock, g1SplitMergeBlock, g1Table100Block,
  g1TraceNumBlock, g1VertNoCarryBlock, g1VisualCompareBlock, g1Word5BoxBlock,
  makeWord, match, truefalse,
} from '../lib/generate'

const E = (a, op, b, unit) => eqItem({ a, b, op, r: op === '+' ? a + b : a - b }, unit)
const byGoal = (kp, hd, lt) => (goal) => ({ kp, hd, lt }[goal] || lt)()

export const CURATED = {
  /* Bài 1 – Các số 0, 1, 2, 3, 4, 5 */
  1: byGoal(
    () => [
      g1TraceNumBlock({ prompt: 'Tập viết các số 0, 1, 2, 3, 4, 5:', chars: ['0', '1', '2', '3', '4', '5'], repeat: 6 }),
      g1CountVisualBlock({
        prompt: 'Đếm số chấm tròn rồi viết số thích hợp vào ô trống:',
        items: [
          { mode: 'dots', count: 3, label: 'chấm tròn' },
          { mode: 'dots', count: 5, label: 'chấm tròn' },
        ],
      }),
    ],
    () => [
      g1CountVisualBlock({
        prompt: 'Đếm số chấm tròn rồi điền số thích hợp:',
        items: [
          { mode: 'dots', count: 2, label: 'chấm tròn' },
          { mode: 'dots', count: 4, label: 'chấm tròn' },
          { mode: 'dots', count: 5, label: 'chấm tròn' },
        ],
      }),
      g1VisualCompareBlock({
        prompt: 'Đếm hình rồi điền dấu >, <, = vào ô tròn:',
        mode: 'icons',
        items: [
          { left: 4, right: 2, iconL: 'apple', iconR: 'apple' },
          { left: 3, right: 5, iconL: 'flower', iconR: 'flower' },
        ],
      }),
    ],
    () => [
      g1TraceNumBlock({ prompt: 'Tô và tập viết các số 1, 2, 3, 4, 5:', chars: ['1', '2', '3', '4', '5'], repeat: 6 }),
      g1CountVisualBlock({
        prompt: 'Đếm rồi viết số thích hợp vào ô trống:',
        items: [
          { mode: 'dots', count: 4, label: 'chấm tròn' },
          { mode: 'dots', count: 5, label: 'chấm tròn' },
        ],
      }),
      g1VisualCompareBlock({
        prompt: 'So sánh số lượng hình rồi điền dấu >, <, =:',
        mode: 'icons',
        items: [{ left: 5, right: 3, iconL: 'star', iconR: 'star' }],
      }),
    ],
  ),

  /* Bài 5 – Mấy và mấy */
  5: byGoal(
    () => [
      g1SplitMergeBlock({
        prompt: 'Quan sát sơ đồ tách – gộp rồi điền số thích hợp:',
        items: [
          { total: 5, a: 2, b: 3, hide: 'total' },
          { total: 7, a: 4, b: 3, hide: 'b' },
          { total: 8, a: 5, b: 3, hide: 'a' },
        ],
      }),
      g1CountVisualBlock({ items: [{ mode: 'dots', count: 8, label: 'chấm tròn' }] }),
    ],
    () => [
      g1SplitMergeBlock({
        prompt: 'Số ? (Tách – gộp số trong phạm vi 10):',
        items: [
          { total: 6, a: 4, b: 2, hide: 'b' },
          { total: 9, a: 5, b: 4, hide: 'total' },
          { total: 10, a: 7, b: 3, hide: 'a' },
        ],
      }),
      compare('Điền dấu >, <, = vào ô tròn:', [{ l: '6', r: '8' }, { l: '9', r: '5' }, { l: '7', r: '7' }, { l: '10', r: '9' }]),
    ],
    () => [
      g1SplitMergeBlock({
        prompt: 'Hoàn thành các sơ đồ tách – gộp số sau:',
        items: [
          { total: 8, a: 3, b: 5, hide: 'total' },
          { total: 9, a: 6, b: 3, hide: 'b' },
          { total: 10, a: 4, b: 6, hide: 'a' },
        ],
      }),
      compare('Điền dấu >, <, = thích hợp:', [{ l: '8', r: '9' }, { l: '10', r: '7' }, { l: '5', r: '5' }, { l: '6', r: '4' }]),
    ],
  ),

  /* Bài 7 – Hình vuông, hình tròn, hình tam giác, hình chữ nhật */
  7: byGoal(
    () => [
      g1ShapesBlock({ mode: 'flat', flatCounts: { square: 2, circle: 3, triangle: 2, rect: 2 } }),
    ],
    () => [
      g1ShapesBlock({ mode: 'flat', flatCounts: { square: 3, circle: 2, triangle: 3, rect: 2 } }),
      truefalse('Đúng ghi Đ, sai ghi S:', [
        { text: 'Mặt đồng hồ tròn có dạng hình tròn.', v: true },
        { text: 'Quyển vở học sinh có dạng hình tam giác.', v: false },
        { text: 'Chiếc khăn tay vuông có dạng hình vuông.', v: true },
      ]),
    ],
    () => [
      g1ShapesBlock({ mode: 'flat', flatCounts: { square: 2, circle: 4, triangle: 3, rect: 2 } }),
      truefalse('Đúng ghi Đ, sai ghi S:', [
        { text: 'Hình tam giác có 3 cạnh.', v: true },
        { text: 'Quả bóng tròn có dạng hình vuông.', v: false },
      ]),
    ],
  ),

  /* Bài 10 – Phép cộng trong phạm vi 10 */
  10: byGoal(
    () => [
      g1SplitMergeBlock({
        prompt: 'Gộp số rồi viết kết quả vào dấu ?:',
        items: [
          { total: 6, a: 4, b: 2, hide: 'total' },
          { total: 8, a: 5, b: 3, hide: 'total' },
          { total: 10, a: 6, b: 4, hide: 'total' },
        ],
      }),
      fill('Tính nhẩm (Số ?):', [E(3, '+', 2), E(4, '+', 3), E(5, '+', 4), E(6, '+', 4)]),
      g1Word5BoxBlock(makeWord('add', { a: 5, b: 3, nm: 'Lan', th: 'bông hoa' })),
    ],
    () => [
      fill('Tính nhẩm (Số ?):', [E(2, '+', 5), E(3, '+', 6), E(4, '+', 4), E(7, '+', 2), E(5, '+', 5), E(6, '+', 3)]),
      match('Nối phép tính với kết quả đúng:',
        [{ icon: 'cat', label: '3 + 4' }, { icon: 'bee', label: '5 + 4' }, { icon: 'rabbit', label: '6 + 4' }],
        [{ icon: 'carrot', label: '10' }, { icon: 'fish', label: '7' }, { icon: 'flower', label: '9' }], [1, 2, 0]),
      compare('Điền dấu >, <, =:', [{ l: '4 + 3', r: '8' }, { l: '5 + 5', r: '10' }, { l: '6 + 2', r: '7' }, { l: '3 + 6', r: '5 + 4' }]),
    ],
    () => [
      fill('Tính nhẩm (Số ?):', [E(4, '+', 5), E(3, '+', 7), E(6, '+', 2), E(5, '+', 3), E(8, '+', 2), E(7, '+', 1)]),
      compare('Điền dấu >, <, = vào ô tròn:', [{ l: '5 + 4', r: '8' }, { l: '3 + 6', r: '9' }, { l: '4 + 4', r: '10' }, { l: '2 + 7', r: '6 + 3' }]),
      g1Word5BoxBlock(makeWord('add', { a: 6, b: 3, nm: 'Nam', th: 'viên bi' })),
    ],
  ),

  /* Bài 21 – Số có hai chữ số */
  21: byGoal(
    () => [
      g1CountVisualBlock({
        prompt: 'Đếm số que tính và khối lập phương rồi viết số:',
        items: [
          { mode: 'sticks', count: 23, label: 'que tính' },
          { mode: 'cubes', count: 35, label: 'khối lập phương' },
        ],
      }),
      g1PlaceValueBlock({
        rows: [
          { num: 23, hide: ['write', 'read'] },
          { num: 45, hide: ['tens', 'ones', 'read'] },
        ],
      }),
    ],
    () => [
      g1PlaceValueBlock({
        rows: [
          { num: 34, hide: ['write', 'read'] },
          { num: 51, hide: ['tens', 'ones', 'read'] },
          { num: 78, hide: ['tens', 'ones', 'write'] },
        ],
      }),
      g1Table100Block({ range: '21-40', blanks: [23, 27, 30, 34, 38] }),
    ],
    () => [
      g1PlaceValueBlock({
        rows: [
          { num: 25, hide: ['write', 'read'] },
          { num: 61, hide: ['tens', 'ones', 'read'] },
          { num: 84, hide: ['tens', 'ones', 'write'] },
        ],
      }),
      g1Table100Block({ range: '41-60', blanks: [42, 46, 50, 55, 59] }),
    ],
  ),

  /* Bài 26 – Đơn vị đo độ dài (cm) */
  26: byGoal(
    () => [
      g1RulerCmBlock({
        items: [
          { obj: 'pencil', len: 8, label: 'Bút chì dài' },
          { obj: 'ribbon', len: 11, label: 'Băng giấy dài' },
        ],
      }),
    ],
    () => [
      g1RulerCmBlock({
        items: [
          { obj: 'pencil', len: 9, label: 'Bút chì dài' },
          { obj: 'ribbon', len: 6, label: 'Băng giấy dài' },
        ],
      }),
      fill('Tính (Số ?):', [E(5, '+', 4, 'cm'), E(12, '−', 2, 'cm'), E(10, '+', 6, 'cm'), E(18, '−', 5, 'cm')]),
    ],
    () => [
      g1RulerCmBlock({ items: [{ obj: 'pencil', len: 10, label: 'Bút chì dài' }] }),
      fill('Tính (Số ?):', [E(7, '+', 2, 'cm'), E(14, '+', 3, 'cm'), E(16, '−', 4, 'cm'), E(19, '−', 7, 'cm')]),
      g1Word5BoxBlock(makeWord('unit-add', { a: 12, b: 5, unit: 'cm' })),
    ],
  ),

  /* Bài 30 – Phép cộng số có hai chữ số với số có hai chữ số (không nhớ) */
  30: byGoal(
    () => [
      g1VertNoCarryBlock({
        prompt: 'Đặt tính rồi tính (không nhớ):',
        items: [
          { a: '23', b: '14', op: '+' },
          { a: '35', b: '24', op: '+' },
          { a: '42', b: '36', op: '+' },
          { a: '51', b: '27', op: '+' },
        ],
      }),
      g1Word5BoxBlock(makeWord('add', { a: 24, b: 15, nm: 'Hà', th: 'quyển vở' })),
    ],
    () => [
      g1VertNoCarryBlock({
        items: [
          { a: '32', b: '25', op: '+' },
          { a: '41', b: '38', op: '+' },
          { a: '63', b: '15', op: '+' },
          { a: '24', b: '52', op: '+' },
        ],
      }),
      compare('Điền dấu >, <, =:', [{ l: '23 + 15', r: '39' }, { l: '42 + 26', r: '68' }, { l: '31 + 24', r: '50' }, { l: '52 + 17', r: '69' }]),
    ],
    () => [
      g1VertNoCarryBlock({
        items: [
          { a: '34', b: '25', op: '+' },
          { a: '52', b: '16', op: '+' },
          { a: '43', b: '34', op: '+' },
          { a: '61', b: '28', op: '+' },
        ],
      }),
      compare('Điền dấu >, <, =:', [{ l: '32 + 15', r: '48' }, { l: '44 + 25', r: '69' }, { l: '51 + 23', r: '72' }, { l: '26 + 31', r: '57' }]),
      g1Word5BoxBlock(makeWord('add', { a: 32, b: 25, nm: 'Mai', th: 'quả cam' })),
    ],
  ),

  /* Bài 34 – Xem giờ đúng trên đồng hồ */
  34: byGoal(
    () => [
      g1ClockHourBlock({ clocks: [{ hour: 7 }, { hour: 9 }, { hour: 11 }] }),
    ],
    () => [
      g1ClockHourBlock({ clocks: [{ hour: 6 }, { hour: 8 }, { hour: 3 }] }),
      g1CalendarWeekBlock({ mode: 'week', prompt: 'Điền các ngày còn thiếu trong tuần:', blanks: [1, 3, 6] }),
    ],
    () => [
      g1ClockHourBlock({ clocks: [{ hour: 7 }, { hour: 10 }, { hour: 4 }] }),
      g1CalendarWeekBlock({ mode: 'calendar', month: 5, day: 12, wdIdx: 2 }),
    ],
  ),
}
