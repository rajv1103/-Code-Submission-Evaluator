import { useState, useEffect } from "react";
import io from "socket.io-client";
import "./App.css";

function App() {
  // Removed unused socket state
  const [submissionId, setSubmissionId] = useState("");
  const [status, setStatus] = useState("");
  const [result, setResult] = useState("");

  useEffect(() => {
    // Connect to backend WebSocket
    const newSocket = io("http://localhost:4000");

    // Listen for status updates
    newSocket.on("status", (data:any) => {
      console.log("Status update:", data);
      if (data.submissionId === submissionId) {
        setStatus(data.status);
        setResult(data.result);
      }
    });

    return () => {
      newSocket.close();
    };
  }, [submissionId]);

  const handleSubmit = async () => {
    setStatus("Submitting...");
    setResult("");

    // Submit code via REST API
    const response = await fetch("http://localhost:4000/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        language: "js",
        code: 'console.log("Hello World")'
      })
    });

    const data = await response.json();
    console.log("Submission response:", data);
    setSubmissionId(data.submissionId);
    setStatus("Queued...");
  };

  return (
    <div className="App">
      <h1>Code Submission App</h1>
      <button onClick={handleSubmit}>Submit Code</button>

      {submissionId && (
        <div>
          <p><strong>Submission ID:</strong> {submissionId}</p>
          <p><strong>Status:</strong> {status}</p>
          <p><strong>Result:</strong> {result}</p>
        </div>
      )}
    </div>
  );
}

export default App;
