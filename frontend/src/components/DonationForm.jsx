import { useState } from "react";
import { post, put, getUser } from "../api";
import { refreshTreeTracker } from "../hooks/useTreeTracker";


const MIN_DONATION = 100;
const QUICK_AMOUNTS = [100, 500, 1000, 2500];
const METHODS = [
    { value: "GCASH", label: "GCash" },
    { value: "PAYMAYA", label: "PayMaya" },
    { value: "BANK_TRANSFER", label: "Bank Transfer" },
];

export default function DonationForm({ fundraiser, onDone }) {
    const user = getUser();
    const [amount, setAmount] = useState("");
    const [method, setMethod] = useState("GCASH");
    const [busy, setBusy] = useState(false);
    const [msg, setMsg] = useState("");
    const [err, setErr] = useState("");

    if (fundraiser.status !== "ACTIVE") {
        return <p className="sub">This fundraiser is no longer accepting donations.</p>;
    }

    const submit = async (e) => {
        e.preventDefault();
        setMsg("");
        setErr("");
        if (Number(amount) < MIN_DONATION) {
            setErr(`The minimum donation is ₱${MIN_DONATION}.`);
            return;
        }

        setBusy(true);
        let donation = null;

        try {
            //melocoton:
            // 1. save the donation (the backend sets it to PENDING)
            donation = await post("/donations", {
                user: {
                    userId: user.userId
                },
                fundraiser: {
                    fundraiserId: fundraiser.fundraiserId
                },
                paymentAmount: Number(amount),
                paymentMethod: method,
            });

            // 2. confirm the payment (the backend adds the money to the fundraiser)
            await put(`/donations/${donation.donationId}/status`, {
                paymentStatus: "COMPLETED"
            });

            setMsg(`Thank you! Your ₱${Number(amount).toLocaleString()
                } donation was received.`);

            setAmount("");
            refreshTreeTracker();
            onDone();

        } catch (error) {
            setErr(donation ?
                `${error.message} Your donation was saved as PENDING, you can confirm it in My Donations.`
                : error.message
            );
        } finally {
            setBusy(false);
        }
    };

    return (
        <form className="form" onSubmit={submit}>
            <label>Amount (minimum ₱{MIN_DONATION})</label>
            <div className="chips">
                {QUICK_AMOUNTS.map((a) => (

                    <button
                        key={a}
                        type="button"
                        className={"btn ghost sm" + (Number(amount) === a ? " active" :
                            "")}
                        onClick={() => setAmount(String(a))}
                    > ₱{a.toLocaleString()} </button>
                ))}
            </div>

            <input
                type="number"
                min={MIN_DONATION}
                placeholder="Amount (₱)"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
            />

            <label>Payment method</label>

            <select
                value={method}
                onChange={(e) => setMethod(e.target.value)}
            >
                {METHODS.map(
                    (m) => <option
                        key={m.value}
                        value={m.value}
                    > {m.label} </option>
                )
                }
            </select>

            <button
                className="btn"
                type="submit"
                disabled={busy}
            >
                {busy ? "Processing..." : "Donate"}
            </button>

            {msg &&
                <p className="ok">
                    {msg}
                </p>
            }

            {err &&
                <p className="err">
                    {err}
                </p>
            }
        </form>
    );
}