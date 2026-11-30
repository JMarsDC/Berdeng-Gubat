import { Link } from "react-router-dom";

export default function FundraiserCard({ f }) {
  const pct = f.targetAmount > 0 ? Math.min(100, Math.round((f.currentAmount / f.targetAmount) * 100)) : 0;
  return (
    <Link to={`/fundraiser/${f.fundraiserId}`} className="fcard">
      <span className="badge">{f.site.municipality}, {f.site.province}</span>
      <h3>{f.title}</h3>
      <p className="desc">{f.site.description || "No description yet."}</p>
      <div className="bar"><div style={{ width: pct + "%" }} /></div>
      <small>₱{f.currentAmount.toLocaleString()} of ₱{f.targetAmount.toLocaleString()} · {pct}%</small>
    </Link>
  );
}