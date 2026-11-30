import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { get } from "../../api";
import DashboardShell from "../../components/DashboardShell";
import FundraiserCard from "../../components/FundraiserCard";

const uniq = (a) => [...new Set(a.filter(Boolean))].sort();

export default function UserDashboard() {
  const [all, setAll] = useState([]);      // used only to fill the dropdowns
  const [list, setList] = useState([]);    // what the cards show
  const [q, setQ] = useState({ keyword: "", region: "", province: "", municipality: "" });

  useEffect(() => { get("/fundraisers/search").then(setAll).catch(() => {}); }, []);
  useEffect(() => {
    get("/fundraisers/search?" + new URLSearchParams(q)).then(setList).catch(() => {});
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
  const Select = ({ k, label, opts }) => (
    <select value={q[k]} onChange={(e) => set(k, e.target.value)}>
      <option value="">{label}</option>
      {opts.map((o) => <option key={o}>{o}</option>)}
    </select>
  );

  return (
    <DashboardShell title="Featured Sites"
      actions={<Link to="/apply-organization" className="btn ghost sm">Apply as Organization</Link>}>
      <div className="filters">
        <input placeholder="Search a site or fundraiser..." value={q.keyword} onChange={(e) => set("keyword", e.target.value)} />
        <Select k="region" label="All regions" opts={regions} />
        <Select k="province" label="All provinces" opts={provinces} />
        <Select k="municipality" label="All municipalities" opts={towns} />
      </div>
      {list.length === 0 && <p>No fundraisers match your search.</p>}
      <div className="grid">{list.map((f) => <FundraiserCard key={f.fundraiserId} f={f} />)}</div>
    </DashboardShell>
  );
}