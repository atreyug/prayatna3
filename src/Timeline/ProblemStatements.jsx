import React from 'react'
import './ProblemStatements.css'

const ProblemStatements = () => {
  // Replace this string with the actual path to your PDF in the public folder
  const pdfUrl = "/ProblemStatements.pdf";

  return (
    <div className="problems-container" id="ps">

      <div className="pdf-section">
        <div className="pdf-card">
          <div className="pdf-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 18H17V16H7V18ZM7 14H17V12H7V14ZM14 2H6C4.89 2 4 2.9 4 4V20C4 21.1 4.89 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2ZM18 20H6V4H13V9H18V20Z" fill="currentColor"/>
            </svg>
          </div>
          <h3>Official Problem Statements PDF</h3>
          <p>Explore all the tracks and challenges for this year's hackathon.</p>
          
          <div className="pdf-buttons">
            <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="pdf-btn view">
              View PDF
            </a>
            <a href={pdfUrl} download className="pdf-btn download">
              Download Now
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProblemStatements;