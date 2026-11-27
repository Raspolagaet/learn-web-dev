import { formatHeading } from "../utils/date.js";
import RequestState from "./RequestState.jsx";
export default function TimeSlots({
  date,
  slots,
  time,
  onTime,
  loading = false,
  error = null,
  onRetry,
}) {
  return (
    <section
      className="time-section"
      aria-label="Доступное время"
      aria-busy={loading}
    >
      <h3 className="time-heading">{formatHeading(date)}</h3>
      <p className="time-caption">Время начала визита</p>
      {loading || error ? (
        <RequestState loading={loading} error={error} onRetry={onRetry} />
      ) : slots.length === 0 ? (
        <p className="time-caption">
          На эту дату нет свободных слотов. Выберите другой день.
        </p>
      ) : (
        [true, false].map((morning) => (
          <div key={String(morning)}>
            <p className="period-label">
              {morning ? "Первая половина дня" : "После полудня"}
            </p>
            <div className="time-options">
              {slots
                .filter(
                  (slot) => Number(slot.time.slice(0, 2)) < 12 === morning,
                )
                .map((slot) => (
                  <button
                    key={slot.time}
                    type="button"
                    className={
                      "slot-button" +
                      (time === slot.time ? " slot-button--selected" : "")
                    }
                    disabled={!slot.available}
                    aria-pressed={time === slot.time}
                    onClick={() => onTime(slot.time)}
                  >
                    {slot.time}
                    {!slot.available ? (
                      <span className="slot-status">занято</span>
                    ) : time === slot.time ? (
                      <span className="slot-status">выбрано</span>
                    ) : null}
                  </button>
                ))}
            </div>
          </div>
        ))
      )}
    </section>
  );
}
