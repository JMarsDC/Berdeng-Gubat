import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { getUser, homeFor } from "./api";
import Protected from "./components/Protected";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UserDashboard from "./pages/user/UserDashboard";
import FundraiserDetail from "./pages/user/FundraiserDetail";
import ApplyOrganization from "./pages/user/ApplyOrganization";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AddSite from "./pages/admin/AddSite";
import EditSite from "./pages/admin/EditSite";
import OrgDashboard from "./pages/organization/OrgDashboard";
import Profile from "./pages/Profile/Profile.jsx";

//MELOCOTON: 12/3/2026
//added import for Donation
import MyDonations from './pages/user/MyDonations';

function Home() {
  const u = getUser();
  return <Navigate to={u ? homeFor(u.role) : "/login"} replace />;
}

function ProfileRoute() {
  return getUser() ? <Profile /> : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/user" element={<Protected role="USER"><UserDashboard /></Protected>} />
        <Route path="/fundraiser/:id" element={<Protected role="USER"><FundraiserDetail /></Protected>} />
        <Route path="/apply-organization" element={<Protected role="USER"><ApplyOrganization /></Protected>} />

        {/* melocoton: added route path for donations */}
        <Route path="/my-donations" element={<Protected role="USER"><MyDonations /></Protected>} />

        <Route path="/admin" element={<Protected role="ADMIN"><AdminDashboard /></Protected>} />
        <Route path="/admin/sites/new" element={<Protected role="ADMIN"><AddSite /></Protected>} />
        <Route path="/admin/sites/:id/edit" element={<Protected role="ADMIN"><EditSite /></Protected>} />

        <Route path="/organization" element={<Protected role="ORGANIZATION"><OrgDashboard /></Protected>} />

        <Route path="/profile" element={<ProfileRoute />} />

      </Routes>
    </BrowserRouter>
  );
}