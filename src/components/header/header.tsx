import "./header.css";

export default function Header() {
  return (
    <header className="header section-card">
      <div className="header-img">
        <div className="avatar-frame">
          <img
            src="/assets/project_thumb/kuromi.png"
            alt="Alice Campos avatar"
            className="avatar"
          />
        </div>
      </div>

      <div className="header-text">
        <h1>Alice Campos</h1>
        <p className="header-role">🖤 Data Scientist 💜</p>
        <p className="header-role">💜 Full-stack Developer 🖤</p>
      </div>
    </header>
  );
}
