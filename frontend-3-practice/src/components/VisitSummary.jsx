import { formatDate, endTime } from "../utils/date.js";
export default function VisitSummary({ date, time, message, onContinue }) {
  return (
    <aside className="visit-card" aria-labelledby="visit-heading">
      <p className="eyebrow eyebrow--light">ПОЧТИ ГОТОВО</p>
      <h2 className="visit-heading" id="visit-heading">
        Ваша запись
      </h2>
      <div className="service-summary">
        <h3 className="service-title">Мужская стрижка</h3>
        <p className="service-description">
          Консультация, мытьё головы,
          <br />
          стрижка и укладка
        </p>
      </div>
      <div className="master-summary">
        <span className="master-avatar" aria-hidden="true">
          АМ
        </span>
        <div className="master-info">
          <span className="master-name">Александр Морозов</span>
          <span className="master-role">Барбер</span>
        </div>
      </div>
      <dl className="visit-details" aria-live="polite">
        <div className="detail-row">
          <dt className="detail-label">Дата</dt>
          <dd className="detail-value">{formatDate(date)}</dd>
        </div>
        <div className="detail-row">
          <dt className="detail-label">Время</dt>
          <dd className="detail-value">
            {time ? time + "–" + endTime(time) : "Выберите время"}
          </dd>
        </div>
        <div className="detail-row">
          <dt className="detail-label">Длительность</dt>
          <dd className="detail-value">60 минут</dd>
        </div>
      </dl>
      <div className="total-row">
        <span className="total-label">Итого</span>
        <strong className="total-price">2 000 ₽</strong>
      </div>
      <button
        className="continue-button"
        type="button"
        disabled={!time}
        onClick={onContinue}
      >
        Продолжить
      </button>
      <p className="payment-note">Оплата в барбершопе после визита</p>
      <p className="feedback" role="status">
        {message}
      </p>
    </aside>
  );
}
