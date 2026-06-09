import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { GrView } from 'react-icons/gr';
import { MdDownload } from 'react-icons/md';
import SectionDivider from '../../common/SectionDivider';
import './ChapterDetail.css';

const ChapterDetail = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const chapter = location.state?.chapter;

  if (!chapter) {
    return (
      <div className="chapter-detail-container">
        <div className="error-message">
          <h2>Chapter not found</h2>
          <button onClick={() => navigate(-1)}>Go Back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="chapter-detail-container">
      {/* Header */}
      <div className="detail-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← પાછા
        </button>
         <h1 className="chapter-number">પાઠ : {chapter.path_index}</h1>
        <h1 className="subject-title">{chapter.path_name}</h1>
       
      </div>

      {/* PDF Section */}
      {(chapter.path_pdf || chapter.chapter_pdf) && (
        <div className="section">
          <SectionDivider title="PDF મટીરીયલ" />
          {chapter.chapter_pdf && (
            <div 
              className="pdf-card"
              onClick={() => navigate('/prathmik-vibhag/pdf-viewer', { 
                state: { pdfUrl: chapter.chapter_pdf } 
              })}
            >
              <span className="pdf-text">પાઠની PDF</span>
              <div className="pdf-icons">
                <GrView className="view-icon" />
                <MdDownload className="download-icon" />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Swadhyay Video Section */}
      <div className="section">
        <SectionDivider title="સ્વાધ્યાય વિડિયો" />
        {chapter.savadhyay_video ? (
          <div className="video-card">
            <iframe
              src={chapter.savadhyay_video.replace('watch?v=', 'embed/')}
              title="Swadhyay Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        ) : (
          <div className="coming-soon">Coming Soon</div>
        )}
      </div>

      {/* Swa-adhyayan Video Section */}
      <div className="section">
        <SectionDivider title="સ્વ - અધ્યયન પૌથી વિડિયો" />
        {chapter.sav_adhadhyan_video ? (
          <div className="video-card">
            <iframe
              src={chapter.sav_adhadhyan_video.replace('watch?v=', 'embed/')}
              title="Swa-adhyayan Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        ) : (
          <div className="coming-soon">Coming Soon</div>
        )}
      </div>

      {/* Path Videos Section */}
      <div className="section">
        <SectionDivider title="પાઠના વિડિયો" />
        {console.log("📹 path_video:", chapter.path_video)}
        {chapter.path_video && chapter.path_video.length > 0 ? (
          <div className="video-grid">
            {chapter.path_video.map((video, index) => (
              <div key={index} className="video-card">
                {console.log(`📹 Video ${index}:`, video)}
                <iframe
                  src={video.value?.replace('watch?v=', 'embed/')}
                  title={`Video ${index + 1}`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
                <p className="video-title">વિડિયો {index + 1}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="coming-soon">Coming Soon</div>
        )}
      </div>
    </div>
  );
};

export default ChapterDetail;
