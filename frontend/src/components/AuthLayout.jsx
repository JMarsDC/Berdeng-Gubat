export default function AuthLayout({ eyebrow, title, sub, children, heroImage }) {
  return (
    <>
      <header className="topbar auth-topbar">
        <div className="auth-topbar-inner">
          <span className="brand">Berdeng Gubat.</span>
        </div>
      </header>
      <div className="auth auth-layout">
        <div
          className={`hero${heroImage ? " hero-image" : ""}`}
          role={heroImage ? "img" : undefined}
          aria-label={heroImage ? "A green forest trail" : undefined}
          aria-hidden={heroImage ? undefined : "true"}
        />
        <div>
          <div className="eyebrow">{eyebrow}</div>
          <h1>{title}</h1>
          <p className="sub">{sub}</p>
          {children}
        </div>
      </div>
    </>
  );
}