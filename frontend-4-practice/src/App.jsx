import { useEffect, useState } from "react";
import BookingPage from "./components/BookingPage.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import RequestState from "./components/RequestState.jsx";
import { fetchToday, fetchSlots } from "./api.js";
import { compareDates, sameDate, formatDate, dateKey } from "./utils/date.js";
export default function App() {
  const [today, setToday] = useState(null);
  const [month, setMonth] = useState(null);
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);
  const [message, setMessage] = useState("");
  const [initial, setInitial] = useState({ loading: true, error: null });
  const [slotState, setSlotState] = useState({
    key: null,
    loading: true,
    error: null,
    data: [],
  });
  const [todayAttempt, setTodayAttempt] = useState(0);
  const [slotsAttempt, setSlotsAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    fetchToday()
      .then((value) => {
        if (active) {
          setToday(value);
          setMonth(value);
          setDate(value);
          setInitial({ loading: false, error: null });
        }
      })
      .catch(() => {
        if (active)
          setInitial({
            loading: false,
            error:
              "Не удалось загрузить дату. Проверьте подключение и запуск сервера.",
          });
      });
    return () => {
      active = false;
    };
  }, [todayAttempt]);
  useEffect(() => {
    if (!date) return;
    let active = true;
    const key = dateKey(date);
    fetchSlots(date)
      .then((result) => {
        if (!sameDate(result.date, date))
          throw new Error("Дата ответа не совпадает с запросом");
        if (active)
          setSlotState({
            key,
            loading: false,
            error: null,
            data: result.slots,
          });
      })
      .catch(() => {
        if (active)
          setSlotState({
            key,
            loading: false,
            error: "Не удалось загрузить время. Попробуйте ещё раз.",
            data: [],
          });
      });
    // Ответ предыдущего запроса не может заменить слоты нового дня.
    return () => {
      active = false;
    };
  }, [date, slotsAttempt]);
  if (initial.loading || initial.error)
    return (
      <>
        <Header />
        <main className="booking-main">
          <h1 className="page-heading">Выберите дату и время</h1>
          <RequestState
            {...initial}
            onRetry={() => {
              setInitial({ loading: true, error: null });
              setTodayAttempt((value) => value + 1);
            }}
          />
        </main>
        <Footer />
      </>
    );
  const loading = slotState.loading || slotState.key !== dateKey(date);
  const slots = loading ? [] : slotState.data;
  function onDate(next) {
    if (compareDates(next, today) < 0 || sameDate(next, date)) return;
    setDate(next);
    setTime(null);
    setMessage("");
  }
  function onTime(next) {
    if (loading || !slots.some((slot) => slot.time === next && slot.available))
      return;
    setTime(next);
    setMessage("");
  }
  function onRetry() {
    setTime(null);
    setMessage("");
    setSlotState({ key: dateKey(date), loading: true, error: null, data: [] });
    setSlotsAttempt((value) => value + 1);
  }
  return (
    <BookingPage
      today={today}
      month={month}
      date={date}
      time={time}
      message={message}
      slots={slots}
      loading={loading}
      error={loading ? null : slotState.error}
      onRetry={onRetry}
      onMonth={setMonth}
      onDate={onDate}
      onTime={onTime}
      onContinue={() =>
        setMessage(
          "Вы выбрали " +
            formatDate(date) +
            " в " +
            time +
            ". Это учебный проект: запись не отправлена.",
        )
      }
    />
  );
}
