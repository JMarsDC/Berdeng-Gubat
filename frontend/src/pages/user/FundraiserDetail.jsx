import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { get } from "../../api";
import DashboardShell from "../../components/DashboardShell";
import DonationForm from "../../components/DonationForm";

export default function FundraiserDetail() {
  const { id } = useParams();
  const [f, setF] = useState(null);
  const [err, setErr] = useState("");
  const load = () => get("/fundraisers/" + id).then(setF).catch((e) => setErr(e.message));

  useEffect(
    () => {
      load();
    }, [id]
  );

  if (err) {
    return <DashboardShell
      title="Fundraiser">
      <p
        className="err"
      > {err} </p>
    </DashboardShell>;
  }

  if (!f) {
    return <DashboardShell
      title="Loading..."
    />;
  }

  const s = f.site;
  const pct = f.targetAmount > 0 ?
    Math.min(100, Math.round(
      (f.currentAmount / f.targetAmount) * 100
    )
    )
    : 0;

  return (
    <DashboardShell
      title={
        f.title
      }
      actions={
        <Link
          to="/user"
          className="back">

          ← Back

        </Link>
      }>

      <span
        className="badge">
        {s.municipality}, {s.province}, Region {s.region}
      </span>

      <p>By <b>{f.organization.orgName}</b></p>
      <p>{s.description || "No description yet."}</p>

      <div className="stats">

        <div className="stat">
          Target trees<b>
            {s.targetTrees.toLocaleString()}
          </b>
        </div>

        <div className="stat">
          Raised<b>
            ₱{f.currentAmount.toLocaleString()}
          </b>
        </div>

        <div className="stat">
          Goal<b>
            ₱{f.targetAmount.toLocaleString()}
          </b>
        </div>
      </div>

      <h3>Progress</h3>

      <div className="bar">
        <div
          style={{ width: pct + "%" }}
        />
      </div>

      <small>
        {pct}% funded
      </small>

      <p>
        <b>Site update:</b> {s.progressReport}
      </p>

      <div className="section">
        <h3>Make a donation</h3>
        <DonationForm fundraiser={f} onDone={load} />
      </div>

    </DashboardShell>
  );
}


//MELOCOTON: OLD CODE FOR REFERENCE
// import { useEffect, useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import { get } from "../../api";
// import { refreshTreeTracker } from "../../hooks/useTreeTracker";
// import DashboardShell from "../../components/DashboardShell";

// //MELOCOTON: 12/3/2026
// //added donation modal
// import DonationModal from '../../components/DonationModal.jsx';

// export default function FundraiserDetail() {

//   //MELOCOTON: 12/3/2026
//   //added state for donation modal
//   const [isDonateOpen, setIsDonateOpen] = useState(false);
//   const storedUser = JSON.parse(localStorage.getItem('user') || '{}');


//   const { id } = useParams();
//   const [f, setF] = useState(null);
//   const [amount, setAmount] = useState("");
//   const [err, setErr] = useState("");

//   //MELOCOTON: 12/3/2026
//   //reusable loader so the raised amount updates after donating
//   const loadFundraiser = () => {
//     get("/fundraisers/" + id)
//       .then(setF)
//       .catch((e) => setErr(e.message));
//   };

//   useEffect(() => {
//     loadFundraiser();
//   }, [id]);
//   //PREVIOUS CODE FOR REFERENCE
//   // useEffect(() => { get("/fundraisers/" + id).then(setF).catch((e) => setErr(e.message)); }, [id]);

//   if (err) return <DashboardShell title="Fundraiser"><p className="err">{err}</p></DashboardShell>;
//   if (!f) return <DashboardShell title="Loading..." />;

//   const s = f.site;
//   const pct = f.targetAmount > 0 ? Math.min(100, Math.round((f.currentAmount / f.targetAmount) * 100)) : 0;

//   // TODO: Green dev connects this button to the Donation feature
//   //MELOCOTON: 12/3/2026
//   //updated the function to open the modal created
//   const donate = () => setIsDonateOpen(true);

//   //PREVIOUS CODE FOR REFERENCE
//   // const donate = () => alert("Donation feature coming soon!");

//   return (
//     <DashboardShell title={f.title} actions={<Link to="/user" className="back">← Back</Link>}>
//       <span className="badge">{s.municipality}, {s.province}, Region {s.region}</span>
//       <p>By <b>{f.organization.orgName}</b></p>
//       <p>{s.description || "No description yet."}</p>

//       <div className="stats">
//         <div className="stat">Target trees<b>{s.targetTrees.toLocaleString()}</b></div>
//         <div className="stat">Raised<b>₱{f.currentAmount.toLocaleString()}</b></div>
//         <div className="stat">Goal<b>₱{f.targetAmount.toLocaleString()}</b></div>
//       </div>

//       <h3>Progress</h3>
//       <div className="bar"><div style={{ width: pct + "%" }} /></div>
//       <small>{pct}% funded</small>
//       <p><b>Site update:</b> {s.progressReport}</p>

//       {/* MELOCOTON: 12/3/2026
//       updated the button and rendering donationmodal */}
//       <div className="section form">
//         <button className="btn" onClick={donate}>Donate</button>
//       </div>

//       {/* PREVIOUS CODE FOR REFERENCE */}
//       {/* <div className="section form">
//         <input type="number" min="1" placeholder="Amount (₱)" value={amount} onChange={(e) => setAmount(e.target.value)} />
//         <button className="btn" onClick={donate}>Donate</button>
//       </div> */}

//       <DonationModal
//         isOpen={isDonateOpen}
//         onClose={() => setIsDonateOpen(false)}
//         fundraiser={f}
//         userId={storedUser.id || storedUser.userId}
//         onDonationSuccess={() => {
//           refreshTreeTracker();
//           loadFundraiser();
//         }}
//       />
//     </DashboardShell>
//   );
// }