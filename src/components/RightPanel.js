import React from "react";

export default function RightPanel({ onSelect }) {
  return (
    <div style={{ padding: 20 }}>
      <h2>Analysis</h2>
      <p>The gain on sale of non-current assets appears under EBIT and not under EBITDA.
      Click below to highlight it in the PDF.</p>
      <button onClick={() => onSelect(3)}
        style={{
          background: "#1976d2",
          color: "white",
          padding: "10px 18px",
          border: "none",
          borderRadius: 6,
          cursor: "pointer"
        }}>
        [3] Highlight “Gain on sale of non-current assets”
      </button>
    </div>
  );
}