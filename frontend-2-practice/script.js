// 1. ДАННЫЕ
// Фиксированная учебная дата делает проверку воспроизводимой.
const today = { day: 12, month: 11, year: 2026 };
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
function getSlots(date) {
  return times.map((time, index) => ({
    time,
    available: !(date.day % 2 === 0 ? [0, 3, 8] : [2, 4, 7]).includes(index),
  }));
}

// 2. СОСТОЯНИЕ
const state = { month: { ...today }, date: { ...today }, time: null };
// 3. ЧИСТЫЕ ФУНКЦИИ
function toDate(value) {
  return new Date(value.year, value.month, value.day);
}
function dateKey(value) {
  return value.year + "-" + value.month + "-" + value.day;
}
function compareDates(a, b) {
  return Math.sign(toDate(a) - toDate(b));
}
function sameDate(a, b) {
  return Boolean(a && b && compareDates(a, b) === 0);
}
function shiftMonth(value, delta) {
  const date = new Date(value.year, value.month + delta, 1);
  return { year: date.getFullYear(), month: date.getMonth(), day: 1 };
}
function buildCalendarGrid(year, month) {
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
function formatDate(value) {
  return toDate(value).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
function formatHeading(value) {
  return toDate(value).toLocaleDateString("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}
function formatMonth(value) {
  return toDate(value).toLocaleDateString("ru-RU", {
    month: "long",
    year: "numeric",
  });
}
function endTime(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return (
    String((hours + 1) % 24).padStart(2, "0") +
    ":" +
    String(minutes).padStart(2, "0")
  );
}

// 4. ОТРИСОВКА И ОБРАБОТЧИКИ
const calendar = document.querySelector(".calendar-grid");
const timeSection = document.querySelector(".time-section");
const details = document.querySelectorAll(".detail-value");
const nextButton = document.querySelector(".continue-button");
const feedback = document.querySelector(".feedback");
function render() {
  document.querySelector(".month-heading").textContent = formatMonth(
    state.month,
  );
  calendar.setAttribute("aria-label", formatMonth(state.month));
  calendar.innerHTML = buildCalendarGrid(state.month.year, state.month.month)
    .map((cell) => {
      if (cell.otherMonth)
        return (
          '<span class="calendar-filler" aria-hidden="true">' +
          cell.day +
          "</span>"
        );
      const selected = sameDate(cell, state.date);
      return (
        '<button type="button" class="date-button' +
        (selected ? " date-button--selected" : "") +
        (sameDate(cell, today) ? " date-button--today" : "") +
        '" data-day="' +
        cell.day +
        '" aria-label="' +
        formatDate(cell) +
        '" aria-pressed="' +
        selected +
        '" ' +
        (compareDates(cell, today) < 0 ? "disabled" : "") +
        ">" +
        cell.day +
        "</button>"
      );
    })
    .join("");
  timeSection.innerHTML =
    '<h3 class="time-heading" id="time-heading">' +
    formatHeading(state.date) +
    '</h3><p class="time-caption">Время начала визита</p>' +
    [true, false]
      .map((morning) => {
        const slots = getSlots(state.date).filter(
          (slot) => Number(slot.time.slice(0, 2)) < 12 === morning,
        );
        return (
          '<p class="period-label">' +
          (morning ? "Первая половина дня" : "После полудня") +
          '</p><div class="time-options">' +
          slots
            .map(
              (slot) =>
                '<button type="button" class="slot-button' +
                (slot.time === state.time ? " slot-button--selected" : "") +
                '" data-time="' +
                slot.time +
                '" aria-pressed="' +
                (slot.time === state.time) +
                '" ' +
                (!slot.available ? "disabled" : "") +
                ">" +
                slot.time +
                (!slot.available
                  ? '<span class="slot-status">занято</span>'
                  : slot.time === state.time
                    ? '<span class="slot-status">выбрано</span>'
                    : "") +
                "</button>",
            )
            .join("") +
          "</div>"
        );
      })
      .join("");
  details[0].textContent = formatDate(state.date);
  details[1].textContent = state.time
    ? state.time + "–" + endTime(state.time)
    : "Выберите время";
  nextButton.disabled = !state.time;
}
calendar.addEventListener("click", (event) => {
  const button = event.target.closest("[data-day]");
  if (!button || button.disabled) return;
  const date = { ...state.month, day: Number(button.dataset.day) };
  if (compareDates(date, today) < 0 || sameDate(date, state.date)) return;
  state.date = date;
  state.time = null;
  feedback.textContent = "";
  render();
});
timeSection.addEventListener("click", (event) => {
  const button = event.target.closest("[data-time]");
  if (
    !button ||
    button.disabled ||
    !getSlots(state.date).some(
      (slot) => slot.time === button.dataset.time && slot.available,
    )
  )
    return;
  state.time = button.dataset.time;
  feedback.textContent = "";
  render();
});
document.querySelectorAll(".month-button").forEach((button, index) =>
  button.addEventListener("click", () => {
    state.month = shiftMonth(state.month, index === 0 ? -1 : 1);
    render();
  }),
);
nextButton.addEventListener("click", () => {
  if (state.time)
    feedback.textContent =
      "Вы выбрали " +
      formatDate(state.date) +
      " в " +
      state.time +
      ". Это учебный проект: запись не отправлена.";
});
// 5. ИНИЦИАЛИЗАЦИЯ
render();
