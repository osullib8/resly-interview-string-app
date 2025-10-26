var historyItemStyle = {
  padding: "10px",
  marginBottom: "10px",
  backgroundColor: "#fff",
  border: "1px solid #eee",
  borderRadius: "4px",
};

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
          <h2 style={{ marginBottom: "10px" }}>
            History ({hist.length} items)
          </h2>
          <div>
            {hist.map((item, idx) => (
              <div key={idx} style={historyItemStyle}>
                {/* Changed color for Axe scan */}
                <div style={{ fontSize: "12px", color: "#666" }}>
                  {new Date(item.timestamp).toLocaleString()}
                </div>
                <div style={{ marginTop: "5px" }}>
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
        <h2>Error loading history please try again</h2>
      )}
    </div>
  );
}
