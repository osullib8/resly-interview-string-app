import styles from "./HistoryContainer.module.css";

export default function HistoryContainer({
  hist,
  histError,
}: {
  hist: any[];
  histError: boolean;
}) {
  return (
    <div style={{ marginTop: "30px" }}>
      {!histError ? (
        <>
          <h2 className={styles.historyTitle}>History ({hist.length} items)</h2>
          <div>
            {hist.map((item, idx) => (
              <div key={idx} className={styles.historyItem}>
                {/* Changed color for Axe scan */}
                <div>{new Date(item.timestamp).toLocaleString()}</div>
                <div>
                  <strong>Input:</strong> {item.input}
                </div>
                <div>
                  <strong>Output:</strong> {item.output}
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <h2 className={styles.historyError}>
          Error loading history please try again
        </h2>
      )}
    </div>
  );
}
