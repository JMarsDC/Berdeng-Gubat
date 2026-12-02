import useTreeTracker, { PESOS_PER_TREE } from "../useTreeTracker";

const styles = {
  card: { background: "#f9f9f6", border: "1px solid #dfe3dc", borderRadius: 16, padding: 18 },
  label: { margin: 0, fontSize: 11, letterSpacing: 1, textTransform: "uppercase", color: "#5b665f" },
  number: { margin: "6px 0", fontSize: 36, fontWeight: 700, color: "#1d4d35" },
  caption: { margin: "4px 0 0", fontSize: 13, color: "#5b665f" },
};

export default function TreeTracker({ userId, variant = "stat" }) {
  const { tracker, total, loading, error } = useTreeTracker(userId);

  if (error) {
    return <div style={styles.card}><p style={styles.caption}>{error}</p></div>;
  }

  const trees = tracker ? tracker.treesFunded : 0;
  const toNext = PESOS_PER_TREE - (total % PESOS_PER_TREE);
  const last = tracker && tracker.lastDonation
    ? new Date(tracker.lastDonation).toLocaleDateString()
    : "None yet";

  return (
    <div style={styles.card}>
      <p style={styles.label}>Trees planted!</p>
      <p style={styles.number}>{loading ? "..." : trees}</p>
      <p style={styles.caption}>
        From completed donations (PHP {PESOS_PER_TREE} per tree).
        PHP {toNext} more plants your next tree.
      </p>
      {variant === "profile" && !loading && (
        <>
          <p style={styles.caption}>Completed donations: PHP {total.toFixed(2)}</p>
          <p style={styles.caption}>Last donation: {last}</p>
        </>
      )}
    </div>
  );
}