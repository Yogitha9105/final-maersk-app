import React, { useState } from "react";
import PDFViewer from "./components/PDFViewer";
import RightPanel from "./components/RightPanel";

export default function App() {
  const [highlight, setHighlight] = useState(null);
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <div style={{ flex: 2, overflow: "scroll", borderRight: "2px solid #ccc" }}>
        <PDFViewer activeHighlight={highlight} />
      </div>
      <div style={{ flex: 1 }}>
        <RightPanel onSelect={setHighlight} />
      </div>
    </div>
  );
}