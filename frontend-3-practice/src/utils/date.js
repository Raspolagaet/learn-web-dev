export function toDate(value) {
  return new Date(value.year, value.month, value.day);
}
export function dateKey(value) {
  return value.year + "-" + value.month + "-" + value.day;
}
export function compareDates(a, b) {
  return Math.sign(toDate(a) - toDate(b));
}
export function sameDate(a, b) {
  return Boolean(a && b && compareDates(a, b) === 0);
}
export function shiftMonth(value, delta) {
  const date = new Date(value.year, value.month + delta, 1);
  return { year: date.getFullYear(), month: date.getMonth(), day: 1 };
}
export function buildCalendarGrid(year, month) {
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;
  const count = new Date(year, month + 1, 0).getDate();
  return Array.from(
    { length: Math.ceil((offset + count) / 7) * 7 },
    (_, index) => {
      const value = new Date(year, month, index - offset + 1);
      return {
        day: value.getDate(),
        month: value.getMonth(),
        year: value.getFullYear(),
        otherMonth: value.getMonth() !== month,
      };
    },
  );
}
export function formatDate(value) {
  return toDate(value).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
export function formatHeading(value) {
  return toDate(value).toLocaleDateString("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}
export function formatMonth(value) {
  return toDate(value).toLocaleDateString("ru-RU", {
    month: "long",
    year: "numeric",
  });
}
export function endTime(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return (
    String((hours + 1) % 24).padStart(2, "0") +
    ":" +
    String(minutes).padStart(2, "0")
  );
}
