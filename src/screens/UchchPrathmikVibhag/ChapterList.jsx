import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getPathMaterial } from "../../services/pathMaterial";
import "../PrathmikVibhag/ChapterList.css";

const UpperPrimaryChapterList = () => {
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedSession, setSelectedSession] = useState(1);
  const [standardIndex, setStandardIndex] = useState(6);
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();

  // Get data from navigation state or localStorage
  const subjectFromState = location.state?.selectedSubject || JSON.parse(localStorage.getItem("upperPrimarySelectedSubject") || "null");
  const standardFromState = location.state?.selectedStandard || JSON.parse(localStorage.getItem("upperPrimarySelectedStandard") || "{}");

  useEffect(() => {
    const session = localStorage.getItem("upperPrimarySelectedSem");
    if (session) {
      setSelectedSession(Number(session));
    }

    if (subjectFromState) {
      setSelectedSubject(subjectFromState);
    }
    
    setStandardIndex(standardFromState?.standard_index || 6);

    fetchChapters();
  }, []);

  const fetchChapters = async () => {
    // Get data from localStorage
    const subjectData = subjectFromState || JSON.parse(localStorage.getItem("upperPrimarySelectedSubject") || "null");
    const standardData = standardFromState || JSON.parse(localStorage.getItem("upperPrimarySelectedStandard") || "{}");
    
    // Standard ID mapping (6-8)
    const standardIndex = standardData?.standard_index || 6;
    const standardIdMap = {
      6: 58,  // ધોરણ 6
      7: 59,  // ધોરણ 7
      8: 60,  // ધોરણ 8
    };
    
    const departmentId = 234; // Upper Primary department ID
    const standardId = standardIdMap[standardIndex] || 58;
    const subjectId = subjectData?.id || 15;
    
    console.log("🔍 Upper Primary - Standard Index:", standardIndex, "→ Standard ID:", standardId);
    
    const paramsData = {
      selectedDepartmentsId: departmentId,
      selectedStandardId: standardId,
      selectedSubjectId: subjectId,
    };
    
    console.log("🔍 Upper Primary API Parameters:", paramsData);

    try {
      const pathMaterialData = await getPathMaterial(paramsData);
      console.log("✅ Upper Primary API Response:", pathMaterialData);

      let chapters = [];

      if (Array.isArray(pathMaterialData)) {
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
      } else if (pathMaterialData && pathMaterialData.chapters && Array.isArray(pathMaterialData.chapters)) {
        chapters = pathMaterialData.chapters;
      } else if (pathMaterialData && pathMaterialData.path_video && Array.isArray(pathMaterialData.path_video)) {
        chapters = pathMaterialData.path_video.map((video, index) => ({
          id: video.id || index + 1,
          path_name: `પાઠ ${index + 1}`,
          path_index: String(index + 1),
          chapter_pdf: pathMaterialData.savadhyay_pdf || "",
          path_video: [video],
          savadhyay_video: "",
          sav_adhadhyan_video: "",
        }));
      }

      console.log("✅ Final chapters:", chapters);
      setChapters(chapters);
    } catch (error) {
      console.error("❌ Error fetching chapters:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePDFClick = () => {
    const chapterWithPDF = chapters.find((ch) => ch.path_pdf || ch.chapter_pdf);
    const pdfUrl = chapterWithPDF?.path_pdf || chapterWithPDF?.chapter_pdf || "";

    if (pdfUrl) {
      navigate("/upper-primary/pdf-viewer", { state: { pdfUrl } });
    }
  };

  return (
    <div className="chapter-list-container">
      <div className="chapter-header">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← પાછા
        </button>
        <h1 className="subject-title">{selectedSubject?.subject_title || "વિષય"}</h1>
        <p className="standard-info">
          ધોરણ {standardIndex} | સત્ર {selectedSession}
        </p>
      </div>

      <div className="pdf-header-bar" onClick={handlePDFClick}>
        <span className="pdf-icon">📄</span>
        <span className="pdf-text">PDF મટીરીયલ</span>
        <span className="pdf-arrow">→</span>
      </div>

      {loading ? (
        <div className="loading-container">
          <p>લોડ કરી રહ્યા છે...</p>
        </div>
      ) : chapters.length === 0 ? (
        <div className="no-chapters">
          <p>કોઈ પાઠ ઉપલબ્ધ નથી</p>
        </div>
      ) : (
        <>
          <div className="chapter-grid">
            {chapters.map((chapter) => (
              <div
                key={chapter.id}
                className="chapter-card"
                onClick={() => navigate("/upper-primary/chapter-detail", { state: { chapter } })}
                style={{ cursor: "pointer" }}
              >
                <div className="chapter-info">
                  <span className="chapter-number">{chapter.path_index}</span>
                  <h3 className="chapter-title">{chapter.path_name}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className="summary-box">
            <p>કુલ <strong>{chapters.length}</strong> પાઠ</p>
          </div>
        </>
      )}
    </div>
  );
};

export default UpperPrimaryChapterList;
