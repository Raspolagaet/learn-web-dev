export default function RequestState({ error, loading, onRetry }) {
  return (
    <div
      className={"request-state" + (error ? " request-error" : "")}
      role={error ? "alert" : "status"}
    >
      {loading ? "Загрузка…" : error}
      {error && (
        <button type="button" className="retry-button" onClick={onRetry}>
          Повторить
        </button>
      )}
    </div>
  );
}
