import React from "react";

function Welcome({ name }) {
  const styles = {
    backgroundColor: "#f0f8ff",
    color: "#2c3e50",
    padding: "20px",
    margin: "15px auto",
    borderRadius: "12px",
    width: "300px",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
  };

  return <h2 style={styles}>Welcome, {name}!</h2>;
}

export default Welcome;
