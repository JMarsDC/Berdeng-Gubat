import DashboardShell from "../../components/DashboardShell";
import PendingOrgs from "../../components/PendingOrgs";
import SiteForm from "../../components/SiteForm";

export default function AdminDashboard() {
  return (
    <DashboardShell title="Admin Dashboard">
      <PendingOrgs />
      <SiteForm />
      <p>Approve organizations, manage sites go here.</p>
    </DashboardShell>
  );
}