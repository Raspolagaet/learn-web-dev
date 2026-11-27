// Фиксированная учебная дата делает проверку воспроизводимой.
export const today = { day: 12, month: 11, year: 2026 };
const times = [
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "13:00",
  "14:00",
  "15:30",
  "16:00",
  "17:00",
];
export function getSlots(date) {
  return times.map((time, index) => ({
    time,
    available: !(date.day % 2 === 0 ? [0, 3, 8] : [2, 4, 7]).includes(index),
  }));
}
