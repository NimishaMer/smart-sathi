import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getPathMaterial } from "../../services/pathMaterial";
import Loader from "../../common/Loader";
import { MdDownload } from "react-icons/md";
import { GrView } from "react-icons/gr";
import { IoIosArrowForward } from "react-icons/io";
import SectionDivider from '../../common/SectionDivider';
import "./ChapterList.css";

const ChapterList = () => {
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedSession, setSelectedSession] = useState(1);
  const [standardIndex, setStandardIndex] = useState(1);
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();
  
  // Get data from navigation state or localStorage
  const previousData = location.state?.previousData || {};
  const subjectFromState = location.state?.selectedSubject || JSON.parse(localStorage.getItem("selectedSubject") || "null");
  const selectedStandard = JSON.parse(localStorage.getItem("selectedStandard") || "{}");

  // 🔥 SHOW REAL IDs FROM STORAGE 🔥
  console.log("🔥 REAL IDs from Storage:");
  console.log("🔥 Subject from localStorage:", JSON.parse(localStorage.getItem("selectedSubject") || "null"));
  console.log("🔥 Standard from localStorage:", JSON.parse(localStorage.getItem("selectedStandard") || "{}"));
  console.log("🔥 PreviousData from navigation:", location.state?.previousData);
  console.log("🔥 Subject from navigation state:", location.state?.selectedSubject);

  useEffect(() => {
    // Get session from localStorage
    const session = localStorage.getItem("selectedSession");
    if (session) {
      setSelectedSession(Number(session));
    }

    // Set data from navigation state or localStorage
    if (subjectFromState) {
      setSelectedSubject(subjectFromState);
    }
    
    setStandardIndex(selectedStandard?.standard_index || 1);

    // Fetch chapters
    fetchChapters();
  }, []);

  const fetchChapters = async () => {
    // Get REAL IDs from stored data
    const subjectData = JSON.parse(localStorage.getItem("selectedSubject") || "null");
    const standardData = JSON.parse(localStorage.getItem("selectedStandard") || "{}");
    
    const departmentId = subjectData?.department_id || 233;
    const standardId = standardData?.id || 53;
    const subjectId = subjectData?.id || 14;
    
    const paramsData = {
      selectedDepartmentsId: departmentId,
      selectedStandardId: standardId,
      selectedSubjectId: subjectId,
    };
    
    console.log("📞 Calling API with REAL IDs:", paramsData);
    console.log("📞 Subject Data:", subjectData);
    console.log("📞 Standard Data:", standardData);
    
    try {
      const pathMaterialData = await getPathMaterial(paramsData);
      
      let chapters = [];
      
      // Check if API returned array directly
      if (Array.isArray(pathMaterialData)) {
        console.log("✅ API returned array:", pathMaterialData.length);
        chapters = pathMaterialData.map((item, index) => ({
          id: item.id || index + 1,
          path_name: item.path_name || `પાઠ ${index + 1}`,
          path_index: item.path_index || String(index + 1),
          path_pdf: item.path_pdf || "",
          chapter_pdf: item.chapter_pdf || item.savadhyay_pdf || "",
          path_video: item.path_video || [],
          savadhyay_video: item.savadhyay_video || "",
          sav_adhadhyan_video: item.sav_adhadhyan_video || "",
        }));
      }
      // Check if API returned object with chapters
      else if (pathMaterialData && pathMaterialData.chapters && Array.isArray(pathMaterialData.chapters)) {
        console.log("✅ API returned chapters object:", pathMaterialData.chapters.length);
        chapters = pathMaterialData.chapters;
      }
      // Check if API returned object with path_video
      else if (pathMaterialData && pathMaterialData.path_video && Array.isArray(pathMaterialData.path_video)) {
        console.log("✅ API returned path_video:", pathMaterialData.path_video.length);
        chapters = pathMaterialData.path_video.map((video, index) => ({
          id: video.id || index + 1,
          path_name: video.path_name || `પાઠ ${index + 1}`,
          path_index: video.path_index || String(index + 1),
          chapter_pdf: pathMaterialData.savadhyay_pdf || "",
          path_video: [video.value],
        }));
      }
      else {
        console.log("❌ No chapter data found in response:", pathMaterialData);
      }
      
      setChapters(chapters);
      setLoading(false);
    } catch (error) {
      setChapters([]);
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate("/prathmik-vibhag/subjects");
  };

  return (
<>
      {/* Header */}
      <div className="chapter-header">
        {/* <button className="back-button" onClick={handleBack}>
          ←
        </button> */}
        <div className="header-info">
          <SectionDivider title={selectedSubject?.subject_title || "કલરવ"} /> 
          {/* <p className="standard-info">
            ધોરણ {standardIndex} | સત્ર {selectedSession}
          </p> */}
        </div>
      </div>
    <div className="chapter-list-container">
    

      {/* PDF Header Bar - Clickable to navigate to PDF page */}
      {chapters.length > 0 && chapters[0]?.path_pdf && (
        <div 
          className="pdf-header-bar" 
          onClick={() => navigate('/prathmik-vibhag/pdf-viewer', { 
            state: { pdfUrl: chapters[0].path_pdf } 
          })}
          style={{ cursor: 'pointer' }}
        >
          <div className="pdf-header-content">
            <span className="pdf-header-text">પાઠ્યપુસ્તકની PDF</span>
            <div className="pdf-header-icons">
              <GrView className="view-icon" />
              <MdDownload className="download-icon" />
            </div>
          </div>
        </div>
      )}

      {/* Chapter List */}
      <div className="chapters-content">
        {loading ? (
          <Loader />
        ) : chapters.length === 0 ? (
          <div className="no-chapters">
            <p>કોઈ પાઠ ઉપલબ્ધ નથી</p>
          </div>
        ) : (
          <>
            {/* Chapter Cards - Clickable */}
            <div className="chapters-list">
              {chapters.map((chapter) => (
                <div 
                  key={chapter.id} 
                  className="chapter-card"
                  onClick={() => navigate('/prathmik-vibhag/chapter-detail', { 
                    state: { chapter } 
                  })}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="chapter-number">
                    <div className="number-box">
                      <span className="number-text">{chapter.path_index}</span>
                    </div>
                  </div>
                  <div className="chapter-info">
                    <h3 className="chapter-name">{chapter.path_name}</h3>
                  </div>
                  <div className="chapter-arrow">
                    <IoIosArrowForward />
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            {/* <div className="summary-box">
              <h4>Data Processing Summary</h4>
              <ul>
                <li>API Endpoint: GET /path_material</li>
                <li>Total Chapters: {chapters.length}</li>
              </ul>
            </div> */}
          </>
        )}
      </div>
    </div>
    </>
  );
};

export default ChapterList;
