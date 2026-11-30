export default function AuthLayout({ eyebrow, title, sub, children }) {
  return (
    <>
      <div className="topbar"><span className="brand">Berdeng Gubat</span></div>
      <div className="auth">
        <div className="hero" />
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