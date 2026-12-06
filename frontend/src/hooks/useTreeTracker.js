import { useEffect, useState } from "react";
import { get } from "../api";

const API = "http://localhost:8080/api"; // change if your backend port differs
export const PESOS_PER_TREE = 100;
const REFRESH_EVENT = "tree-tracker:refresh";
const ORGANIZATION_REFRESH_INTERVAL = 30000;

export function refreshTreeTracker() {
  window.dispatchEvent(new Event(REFRESH_EVENT));
}

export default function useTreeTracker(userId, role) {
  const [state, setState] = useState({ tracker: null, total: 0, loading: true, error: "" });

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    let requestId = 0;
    async function load() {
      const currentRequestId = ++requestId;
      setState((current) => ({
        ...current,
        loading: current.tracker === null,
        error: "",
      }));
      try {
        if (role === "ORGANIZATION") {
          const organizations = await get(`/organizations/user/${userId}`);
          const organization = organizations.find((item) => item.verificationStatus === "VERIFIED");
          if (!organization) throw new Error("No verified organization is linked to this account.");

          const fundraisers = await get(`/fundraisers/org/${organization.orgId}`);
          const total = fundraisers.reduce((sum, fundraiser) => {
            const amount = Number(fundraiser.currentAmount);
            if (!Number.isFinite(amount) || amount < 0) {
              throw new Error("A fundraiser has an invalid raised amount.");
            }
            return sum + amount;
          }, 0);
          const tracker = { treesFunded: Math.floor(total / PESOS_PER_TREE) };
          if (!cancelled && currentRequestId === requestId) {
            setState({ tracker, total, loading: false, error: "" });
          }
          return;
        }

        const [t, tot] = await Promise.all([
          fetch(`${API}/tree-tracker/user/${userId}`),
          fetch(`${API}/donation-tracking/user/${userId}/total`),
        ]);
        if (!t.ok) throw new Error(await t.text());
        if (!tot.ok) throw new Error(await tot.text());
        const tracker = await t.json();
        const total = await tot.json();
        if (!cancelled && currentRequestId === requestId) {
          setState({ tracker, total, loading: false, error: "" });
        }
      } catch (e) {
        if (!cancelled && currentRequestId === requestId) {
          setState({ tracker: null, total: 0, loading: false, error: e.message });
        }
      }
    }
    load();
    window.addEventListener(REFRESH_EVENT, load);
    window.addEventListener("focus", load);
    const visibilityChanged = () => {
      if (document.visibilityState === "visible") load();
    };
    document.addEventListener("visibilitychange", visibilityChanged);
    const refreshInterval = role === "ORGANIZATION"
      ? window.setInterval(load, ORGANIZATION_REFRESH_INTERVAL)
      : null;
    return () => {
      cancelled = true;
      window.removeEventListener(REFRESH_EVENT, load);
      window.removeEventListener("focus", load);
      document.removeEventListener("visibilitychange", visibilityChanged);
      if (refreshInterval !== null) window.clearInterval(refreshInterval);
    };
  }, [userId, role]);

  return state;
}