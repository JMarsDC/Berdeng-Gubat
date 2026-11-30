import DashboardShell from "../../components/DashboardShell";
import OrgRequest from "../../components/OrgRequest";

export default function UserDashboard() {
  return (
    <DashboardShell title="Donor Dashboard">
      <OrgRequest />
      <p>Featured sites, search, donate, tree tracker go here.</p>
    </DashboardShell>
  );
}