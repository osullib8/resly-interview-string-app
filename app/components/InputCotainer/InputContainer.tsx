import { PostResponse } from "@/app/api/types/PostResponse";
import { useState } from "react";

var inputStyle = {
  width: "100%",
  padding: "10px",
  fontSize: "16px",
  border: "1px solid #ccc",
  borderRadius: "4px",
  marginBottom: "10px",
};

var buttonStyle = {
  padding: "10px 20px",
  fontSize: "16px",
  backgroundColor: "#0070f3",
  color: "white",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
  marginRight: "10px",
};

var errorStyle = {
  color: "red",
  marginTop: "10px",
  fontSize: "14px",
};

export default function InputContainer({
  input,
  setInput,
  setResult,
  loadHist,
}: {
  input: string;
  setInput: (str: string) => void;
  setResult: (str: string) => void;
  loadHist: () => void;
}): JSX.Element {
  const [errMessage, setErrMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  // Handle submit
  const handlesubmit = async () => {
    setLoading(true);

    try {
      const response = await fetch("/api/process", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ str: input }),
      });

      const data = (await response.json()) as PostResponse;

      if (data.success) {
        setResult(data.result);
      } else {
        setErrMessage("Something went wrong");
      }
    } catch (e) {
      setErrMessage("Failed to process");
    }

    setLoading(false);
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <label
        style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}
        htmlFor="stringInput"
      >
        Enter your string:
      </label>
      <input
        type="text"
        id="stringInput"
        value={input}
        onChange={(e) => {
          console.log("Input changed:", e.target.value);
          setInput(e.target.value);
        }}
        style={inputStyle}
        placeholder="Type something here..."
      />

      <div>
        <button
          onClick={handlesubmit}
          style={buttonStyle}
          disabled={loading || !input}
        >
          {loading ? "Processing..." : "Submit"}
        </button>

        <button
          onClick={loadHist}
          style={{ ...buttonStyle, backgroundColor: "#666" }}
        >
          Load History
        </button>
      </div>

      {errMessage && <div style={errorStyle}>{errMessage}</div>}
    </div>
  );
}
