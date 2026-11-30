import { Link } from "react-router-dom";
import DashboardShell from "../../components/DashboardShell";
import SiteForm from "../../components/SiteForm";

export default function AddSite() {
  return (
    <DashboardShell title="Add a reforestation site" actions={<Link to="/admin" className="back">← Back</Link>}>
      <SiteForm />
    </DashboardShell>
  );
}