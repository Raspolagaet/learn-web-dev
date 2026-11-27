import {
  buildCalendarGrid,
  compareDates,
  sameDate,
  formatDate,
  formatMonth,
  shiftMonth,
  dateKey,
} from "../utils/date.js";
export default function Calendar({ today, month, date, onMonth, onDate }) {
  return (
    <section className="calendar-section" aria-label="Выбор даты">
      <div className="month-bar">
        <h3 className="month-heading">{formatMonth(month)}</h3>
        <div className="month-controls">
          <button
            className="month-button"
            type="button"
            aria-label="Предыдущий месяц"
            onClick={() => onMonth(shiftMonth(month, -1))}
          >
            ‹
          </button>
          <button
            className="month-button"
            type="button"
            aria-label="Следующий месяц"
            onClick={() => onMonth(shiftMonth(month, 1))}
          >
            ›
          </button>
        </div>
      </div>
      <div className="weekday-row" aria-hidden="true">
        {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((day) => (
          <span className="weekday" key={day}>
            {day}
          </span>
        ))}
      </div>
      <div
        className="calendar-grid"
        role="group"
        aria-label={formatMonth(month)}
      >
        {buildCalendarGrid(month.year, month.month).map((cell) =>
          cell.otherMonth ? (
            <span
              className="calendar-filler"
              aria-hidden="true"
              key={dateKey(cell)}
            >
              {cell.day}
            </span>
          ) : (
            <button
              className={
                "date-button" +
                (sameDate(cell, date) ? " date-button--selected" : "") +
                (sameDate(cell, today) ? " date-button--today" : "")
              }
              type="button"
              key={dateKey(cell)}
              disabled={compareDates(cell, today) < 0}
              aria-pressed={sameDate(cell, date)}
              aria-label={formatDate(cell)}
              onClick={() =>
                onDate({ day: cell.day, month: cell.month, year: cell.year })
              }
            >
              {cell.day}
            </button>
          ),
        )}
      </div>
      <p className="calendar-legend">
        <span className="legend-swatch" aria-hidden="true" />
        Выбранная дата
      </p>
    </section>
  );
}
