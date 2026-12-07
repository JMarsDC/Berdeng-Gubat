import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { get } from "../../api";
import DashboardShell from "../../components/DashboardShell";
import FundraiserCard from "../../components/FundraiserCard";

const uniq = (a) => [...new Set(a.filter(Boolean))].sort();

function FilterSelect({ label, options, value, onChange }) {
  return (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">{label}</option>
      {options.map((option) => <option key={option}>{option}</option>)}
    </select>
  );
}

export default function UserDashboard() {
  const [all, setAll] = useState([]);      // used only to fill the dropdowns
  const [list, setList] = useState([]);    // what the cards show
  const [q, setQ] = useState({ keyword: "", region: "", province: "", municipality: "" });

  useEffect(() => { get("/fundraisers/search").then(setAll).catch(() => { }); }, []);
  useEffect(() => {
    get("/fundraisers/search?" + new URLSearchParams(q)).then(setList).catch(() => { });
  }, [q]);

  const sites = all.map((f) => f.site);
  const regions = uniq(sites.map((s) => s.region));
  const provinces = uniq(sites.filter((s) => !q.region || s.region === q.region).map((s) => s.province));
  const towns = uniq(sites.filter((s) => (!q.region || s.region === q.region) && (!q.province || s.province === q.province)).map((s) => s.municipality));

  const set = (k, v) => {
    if (k === "region") setQ({ ...q, region: v, province: "", municipality: "" });
    else if (k === "province") setQ({ ...q, province: v, municipality: "" });
    else setQ({ ...q, [k]: v });
  };

  return (
    // melocoton: OLD CODE FOR REFERENCE
    // <DashboardShell title="Featured Sites"
    //   actions={<Link to="/apply-organization" className="btn ghost sm">Apply as Organization</Link>}>

    <DashboardShell title="Featured Sites"
      actions={
        <>
          {/* melocoton: added another button for "My Donations" page. */}
          <Link to="/my-donations" className="btn ghost sm">My Donations</Link>
          {" "}
          <Link to="/apply-organization" className="btn ghost sm">Apply as Organization</Link>
        </>
      }>
      <div className="filters">
        <input placeholder="Search a site or fundraiser..." value={q.keyword} onChange={(e) => set("keyword", e.target.value)} />
        <FilterSelect label="All regions" options={regions} value={q.region} onChange={(value) => set("region", value)} />
        <FilterSelect label="All provinces" options={provinces} value={q.province} onChange={(value) => set("province", value)} />
        <FilterSelect label="All municipalities" options={towns} value={q.municipality} onChange={(value) => set("municipality", value)} />
      </div>
      {list.length === 0 && <p>No fundraisers match your search.</p>}
      <div className="grid">{list.map((f) => <FundraiserCard key={f.fundraiserId} f={f} />)}</div>
    </DashboardShell>
  );
}