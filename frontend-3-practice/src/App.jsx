import { useState } from "react";
import BookingPage from "./components/BookingPage.jsx";
import { today, getSlots } from "./data/slots.js";
import { compareDates, sameDate, formatDate } from "./utils/date.js";
export default function App() {
  const [month, setMonth] = useState({ ...today });
  const [date, setDate] = useState({ ...today });
  const [time, setTime] = useState(null);
  const [message, setMessage] = useState("");
  const slots = getSlots(date);
  function onDate(next) {
    if (compareDates(next, today) < 0 || sameDate(next, date)) return;
    setDate(next);
    setTime(null);
    setMessage("");
  }
  function onTime(next) {
    if (!slots.some((slot) => slot.time === next && slot.available)) return;
    setTime(next);
    setMessage("");
  }
  return (
    <BookingPage
      today={today}
      month={month}
      date={date}
      time={time}
      slots={slots}
      message={message}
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
