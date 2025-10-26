var resultBoxStyle = {
  marginTop: "20px",
  padding: "15px",
  backgroundColor: "#f5f5f5",
  borderRadius: "4px",
  border: "1px solid #ddd",
};

export default function ResultContainer({
  result,
  input,
}: {
  result: string;
  input: string;
}) {
  return (
    <div style={resultBoxStyle}>
      <h3 style={{ marginTop: 0 }}>Result:</h3>
      <div style={{ fontSize: "18px", fontWeight: "bold", color: "#333" }}>
        {result}
      </div>
      <div style={{ fontSize: "12px", color: "#666", marginTop: "10px" }}>
        Original: {input}
      </div>
    </div>
  );
}
