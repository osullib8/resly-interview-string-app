"use client";

import { useState } from "react";
import InputContainer from "./components/InputCotainer/InputContainer";
import ResultContainer from "./components/ResultContainer/ResultContainer";
import HistoryContainer from "./components/historyContainer/HistoryContainer";
import Footer from "./components/Footer/Footer";
import "./globals.css";

// Main page component
export default function Home() {
  const [input, setInput] = useState<string>("");
  const [result, setResult] = useState<string>("");
  const [hist, setHist] = useState<any[]>([]);
  const [histError, setHistError] = useState<boolean>(false);

  // Load history
  const loadHist = async () => {
    setHistError(false);

    try {
      const response = await fetch("/api/process");
      const data = await response.json();

      setHist(data.history || []);
    } catch (e) {
      setHistError(true);
    }
  };

  // Inline styles - not reusable
  var containerStyle = {
    padding: "20px",
    maxWidth: "800px",
    margin: "0 auto",
    fontFamily: "Arial, sans-serif",
  };

  return (
    <div className="pageContainer">
      <h1>String Processor Application</h1>

      {/* Input section - all in one component, not separated */}
      <InputContainer
        input={input}
        setInput={setInput}
        setResult={setResult}
        loadHist={loadHist}
      />

      {/* Result section - should be a separate component */}
      {result && <ResultContainer result={result} input={input} />}

      {/* History section - also should be separate */}
      {hist.length > 0 && (
        <HistoryContainer hist={hist} histError={histError} />
      )}

      {/* Footer - hardcoded, not reusable */}
      <Footer />
    </div>
  );
}
