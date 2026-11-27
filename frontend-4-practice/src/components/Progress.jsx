export default function Progress() {
  return (
    <nav className="booking-progress" aria-label="Этапы записи">
      <ol className="progress-list">
        <li className="progress-item progress-item--done">
          <span className="progress-number" aria-hidden="true">
            ✓
          </span>
          Услуга и мастер
        </li>
        <li
          className="progress-item progress-item--current"
          aria-current="step"
        >
          <span className="progress-number">02</span>Дата и время
        </li>
        <li className="progress-item">
          <span className="progress-number">03</span>Подтверждение
        </li>
      </ol>
    </nav>
  );
}
