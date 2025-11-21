import React, { useState, useRef } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import workerSrc from "pdfjs-dist/build/pdf.worker.min.js?url";
import MaerskPDF from "../Maersk.pdf";
import "./pdfviewer.css";

pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;


function PDFViewer() {
  const [numPages, setNumPages] = useState(null);
  const [scale, setScale] = useState(1.3);
  const [currentPage, setCurrentPage] = useState(1);
  const viewerRef = useRef(null);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  // Highlight button scroll
  const highlightGainSale = () => {
    const pageDiv = document.getElementById("page_1");
    if (pageDiv) {
      pageDiv.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="layout-container">

      {/* LEFT THUMBNAILS */}
      <div className="thumbnail-panel">
        <Document file={MaerskPDF} onLoadSuccess={onDocumentLoadSuccess}>
          {Array.from(new Array(numPages), (el, i) => (
            <div
              key={i}
              className={`thumbnail ${currentPage === i + 1 ? "active-thumb" : ""}`}
              onClick={() => setCurrentPage(i + 1)}
            >
              <Page pageNumber={i + 1} width={120} />
            </div>
          ))}
        </Document>
      </div>

      {/* CENTER VIEWER */}
      <div className="pdf-container">
        {/* Toolbar */}
        <div className="toolbar">
          <button onClick={() => setScale(scale + 0.2)}>Zoom +</button>
          <button onClick={() => setScale(scale - 0.2)}>Zoom -</button>
          <button onClick={() => setScale(1.0)}>Fit Page</button>
          <button onClick={() => setScale(1.7)}>Fit Width</button>

          <button disabled={currentPage <= 1}
            onClick={() => setCurrentPage(currentPage - 1)}>
            Prev
          </button>
          <button disabled={currentPage >= numPages}
            onClick={() => setCurrentPage(currentPage + 1)}>
            Next
          </button>

          <input
            type="number"
            min="1"
            max={numPages}
            value={currentPage}
            onChange={(e) => setCurrentPage(Number(e.target.value))}
          />
          <span>/ {numPages}</span>
        </div>

        {/* PDF Pages */}
        <div className="pdf-scroll" ref={viewerRef}>
          <Document file={MaerskPDF}>
            <Page
              key={`page_${currentPage}`}
              pageNumber={currentPage}
              id={`page_${currentPage}`}
              scale={scale}
              renderTextLayer={true}
              renderAnnotationLayer={true}
            />
          </Document>
        </div>
      </div>

      {/* RIGHT ANALYSIS PANEL */}
      <div className="analysis-panel">
        <h2>Analysis</h2>
        <p>
          The gain on sale of non-current assets appears under EBIT and
          not under EBITDA. Click below to highlight in the PDF.
        </p>

        <button className="highlight-btn" onClick={highlightGainSale}>
          Highlight “Gain on sale of non-current assets”
        </button>
      </div>

    </div>
  );
}

export default PDFViewer;
