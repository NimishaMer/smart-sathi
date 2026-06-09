import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MdDownload } from 'react-icons/md';
import './PDFViewer.css';

const PDFViewer = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const pdfUrl = location.state?.pdfUrl;

  if (!pdfUrl) {
    return (
      <div className="pdf-viewer-container">
        <div className="pdf-error">
          <h2>PDF not found</h2>
          <button onClick={() => navigate(-1)}>Go Back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="pdf-viewer-container">
      <div className="pdf-header">
        <button onClick={() => navigate(-1)} className="back-btn">
          ← પાછા
        </button>
        <span className="pdf-title">પાઠ્યપુસ્તકની PDF</span>
        <a 
          href={pdfUrl} 
          download 
          className="download-btn"
        >
          <MdDownload className="download-icon" /> Download
        </a>
      </div>
      <div className="pdf-content">
        <iframe 
          src={pdfUrl} 
          width="100%" 
          height="100%" 
          title="PDF Viewer"
          className="pdf-iframe"
        />
      </div>
    </div>
  );
};

export default PDFViewer;
