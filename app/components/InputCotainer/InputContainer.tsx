import { PostRequest } from "@/app/api/types/PostRequest";
import { PostResponse } from "@/app/api/types/PostResponse";
import { useState } from "react";
import styles from "./InputContainer.module.css";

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

  const isSubmitDisabled = loading || !input;

  // Handle submit
  const handlesubmit = async () => {
    setErrMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/process", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ str: input } as PostRequest),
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
      <label className={styles.inputLabel} htmlFor="stringInput">
        Enter your string:
      </label>
      <input
        type="text"
        id="stringInput"
        value={input}
        onChange={(e) => {
          // I don't need to debounce this as its not casuing re renders
          setInput(e.target.value);
        }}
        className={styles.inputStyle}
        placeholder="Type something here..."
      />

      <div>
        <button
          onClick={handlesubmit}
          className={styles.buttonStyle}
          style={
            isSubmitDisabled
              ? {
                  backgroundColor: "red",
                  cursor: "default",
                }
              : {}
          }
          disabled={isSubmitDisabled}
        >
          {loading ? "Processing..." : "Submit"}
        </button>

        <button
          onClick={loadHist}
          className={styles.buttonStyle}
          style={{ backgroundColor: "#666" }}
        >
          Load History
        </button>
      </div>
      {errMessage && <div className={styles.errorMessage}>{errMessage}</div>}
    </div>
  );
}
