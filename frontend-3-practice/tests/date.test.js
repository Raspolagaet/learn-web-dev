import test from "node:test";
import assert from "node:assert/strict";
import {
  buildCalendarGrid,
  shiftMonth,
  compareDates,
  sameDate,
  endTime,
} from "../src/utils/date.js";
test("Февраль високосного года содержит 29 дней", () => {
  assert.equal(
    buildCalendarGrid(2024, 1).filter((day) => !day.otherMonth).length,
    29,
  );
});
test("Ноябрь 2026 занимает шесть недель, неделя начинается с понедельника", () => {
  const cells = buildCalendarGrid(2026, 10);
  assert.equal(cells.length, 42);
  assert.equal(
    new Date(cells[0].year, cells[0].month, cells[0].day).getDay(),
    1,
  );
});
test("Листание месяцев меняет год в обе стороны", () => {
  assert.deepEqual(shiftMonth({ year: 2026, month: 11 }, 1), {
    year: 2027,
    month: 0,
    day: 1,
  });
  assert.deepEqual(shiftMonth({ year: 2027, month: 0 }, -1), {
    year: 2026,
    month: 11,
    day: 1,
  });
});
test("Сравнение дат учитывает год и месяц", () => {
  assert.equal(
    compareDates(
      { year: 2026, month: 11, day: 31 },
      { year: 2027, month: 0, day: 1 },
    ),
    -1,
  );
  assert.equal(
    sameDate(
      { year: 2026, month: 11, day: 12 },
      { year: 2026, month: 11, day: 12 },
    ),
    true,
  );
});
test("Время окончания сохраняет минуты", () => {
  assert.equal(endTime("15:30"), "16:30");
  assert.equal(endTime("23:30"), "00:30");
});
