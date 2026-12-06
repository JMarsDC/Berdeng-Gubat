import { Link, useParams } from "react-router-dom";
import DashboardShell from "../../components/DashboardShell";
import SiteForm from "../../components/SiteForm";

export default function EditSite() {
  const { id } = useParams();

  return (
    <DashboardShell
      title="Edit reforestation site"
      actions={<Link to="/admin" className="back">← Back</Link>}
    >
      <SiteForm siteId={id} />
    </DashboardShell>
  );
}
