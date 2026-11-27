export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="brand" aria-label="КОНТУР — барбершоп">
          <span className="brand-symbol" aria-hidden="true">
            К.
          </span>
          <div className="brand-text">
            КОНТУР<span className="brand-caption">БАРБЕРШОП</span>
          </div>
        </div>
        <span className="header-note">Хорошая стрижка начинается с вас.</span>
        <span className="header-status">Онлайн-запись</span>
      </div>
    </header>
  );
}
