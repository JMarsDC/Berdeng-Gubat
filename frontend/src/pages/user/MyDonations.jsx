//melocoton: updated MyDonations page

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { get, put, getUser } from "../../api";
import { refreshTreeTracker, PESOS_PER_TREE } from "../../hooks/useTreeTracker";
import DashboardShell from "../../components/DashboardShell";

export default function MyDonations() {
    const user = getUser();
    const [list, setList] = useState([]);
    const [tracking, setTracking] = useState({}); // donationId -> tracking status
    const [open, setOpen] = useState(null); // donationId whose details are showing
    const [err, setErr] = useState("");
    const load = () => {
        get("/donations/user/" + user.userId).then(setList).catch((e) =>
            setErr(e.message));
        get("/donation-tracking/user/" + user.userId)
            .then((rows) => setTracking(Object.fromEntries(
                rows.filter((t) => t.donation).map((t) => [t.donation.donationId,
                t.paymentStatus])
            )))
            .catch(() => { });
    };
    useEffect(() => { load(); }, []);
    const confirm = async (id) => {
        setErr("");
        try {
            await put(`/donations/${id}/status`, { paymentStatus: "COMPLETED" });
            refreshTreeTracker();
            load();
        } catch (e) { setErr(e.message); }
    };
    const done = list.filter((d) => d.paymentStatus === "COMPLETED");
    const total = done.reduce((sum, d) => sum + d.paymentAmount, 0);
    const campaigns = new Set(done.map((d) => d.fundraiser.fundraiserId)).size;

    return (
        <DashboardShell
            title="My Donations"
            actions={<Link
                to="/user"
                className="back">

                ← Back

            </Link>
            }>
            <div className="stats">
                <div className="stat">Total donated<b>₱{total.toLocaleString()}</b>
                </div>
                <div className="stat">Campaigns supported<b>{campaigns}</b></div>
                <div className="stat">Trees funded<b>{Math.floor(total /
                    PESOS_PER_TREE)}</b></div>
            </div>

            {err && <p className="err">{err}</p>}
            {list.length === 0 && <p>No donations yet. <Link to="/user"
                className="back">Find a fundraiser</Link></p>}
            <div className="stack">
                {list.map((d) => (
                    <div key={d.donationId} className="fcard">
                        <div className="row">
                            <div>
                                <span className={"badge " + d.paymentStatus.toLowerCase()}>
                                    {d.paymentStatus}</span>{" "}
                                <small>{new Date(d.donatedAt).toLocaleDateString()}</small>
                                <h3>{d.fundraiser.title}</h3>
                                <small>Paid via {d.paymentMethod}</small>
                            </div>
                            <div className="amount">₱{d.paymentAmount.toLocaleString()}
                            </div>
                        </div>
                        <div className="row" style={{
                            marginTop: 12, justifyContent:
                                "flex-start"
                        }}>
                            {d.paymentStatus === "PENDING" && (
                                <button className="btn sm" onClick={() =>
                                    confirm(d.donationId)}>Confirm payment</button>
                            )}
                            <button className="btn ghost sm" onClick={() => setOpen(open
                                === d.donationId ? null : d.donationId)}>
                                {open === d.donationId ? "Hide details" : "Details"}
                            </button>
                        </div>
                        {open === d.donationId && (
                            <div className="detail">
                                <p><b>Donation ID:</b> {d.donationId}</p>
                                <p><b>Tracking status:</b> {tracking[d.donationId] || "No record"}</p>
                                <p><b>Site update:</b> {d.fundraiser.site.progressReport || "No update yet."}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </DashboardShell>
    );
}