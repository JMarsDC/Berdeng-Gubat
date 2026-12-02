import { useEffect, useState } from "react";

const API = "http://localhost:8080/api"; // change if your backend port differs
export const PESOS_PER_TREE = 100;

export default function useTreeTracker(userId) {
  const [state, setState] = useState({ tracker: null, total: 0, loading: true, error: "" });

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    async function load() {
      try {
        const [t, tot] = await Promise.all([
          fetch(`${API}/tree-tracker/user/${userId}`),
          fetch(`${API}/donation-tracking/user/${userId}/total`),
        ]);
        if (!t.ok) throw new Error(await t.text());
        const tracker = await t.json();
        const total = await tot.json();
        if (!cancelled) setState({ tracker, total, loading: false, error: "" });
      } catch (e) {
        if (!cancelled) setState({ tracker: null, total: 0, loading: false, error: e.message });
      }
    }
    load();
    return () => { cancelled = true; };
  }, [userId]);

  return state;
}