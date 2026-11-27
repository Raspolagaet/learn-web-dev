import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import Progress from "./Progress.jsx";
import Calendar from "./Calendar.jsx";
import TimeSlots from "./TimeSlots.jsx";
import VisitSummary from "./VisitSummary.jsx";
import { formatDate } from "../utils/date.js";
export default function BookingPage(props) {
  return (
    <>
      <Header />
      <main className="booking-main">
        <Progress />
        <div className="intro">
          <p className="eyebrow">ВАШЕ ВРЕМЯ ДЛЯ СЕБЯ</p>
          <h1 className="page-heading">Выберите дату и время</h1>
          <p className="intro-text">
            Найдите удобный момент. Всё остальное мы берём на себя.
          </p>
        </div>
        <div className="booking-columns">
          <section className="schedule-card" aria-labelledby="schedule-heading">
            <div className="section-heading">
              <h2 className="section-title" id="schedule-heading">
                Когда вам удобно?
              </h2>
              <span className="duration-badge">60 минут</span>
            </div>
            <div className="schedule-columns">
              <Calendar {...props} />
              <TimeSlots {...props} />
            </div>
            <div className="schedule-note">
              <span className="note-icon" aria-hidden="true">
                i
              </span>
              Для каждой записи мы оставляем достаточно времени, чтобы уделить
              внимание деталям.
            </div>
          </section>
          <VisitSummary {...props} />
        </div>
        <p className="demo-note">
          Учебная запись · сегодня: {formatDate(props.today)}. Данные не
          отправляются в барбершоп.
        </p>
      </main>
      <Footer />
    </>
  );
}
