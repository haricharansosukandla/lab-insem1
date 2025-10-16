import React from "react";
import Welcome from "./Welcome";

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🎓 Student Dashboard</h1>
      <Welcome name="Deepak" />
      <Welcome name="Anjali" />
      <Welcome name="Rahul" />
    </div>
  );
}

export default App;
