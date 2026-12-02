// Writes a number from 1 to 99 in Chinese characters, e.g. 3 -> 三, 12 -> 十二, 25 -> 二十五.
// Used for the "行记 · 三卷" (journal · three scrolls) label on the home page.
// Larger numbers fall back to ordinary digits.
const DIGITS = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'];

export function toChineseNumber(n) {
  if (!Number.isInteger(n) || n < 1 || n > 99) return String(n);
  if (n < 10) return DIGITS[n];

  const tens = Math.floor(n / 10);
  const ones = n % 10;
  // 10-19 are written 十, 十一 ... (not 一十)
  return `${tens === 1 ? '' : DIGITS[tens]}十${DIGITS[ones]}`;
}
