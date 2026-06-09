import React, { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import Loader from "../../common/Loader";
import { ColorArray } from "../../config/ColorArray";
import { API_BASE_URL } from "../../config/api";
import subjectService from "../../utils/Uchchmadhymik/subjectService";
import "./UMadhyamik.css";
import SectionDivider from "../../common/SectionDivider";



const STREAMS = ["arts", "commerce", "science"];



const Umadhyamik = () => {
    const navigate = useNavigate();
    const { standardId, standardIndex } = useParams();
    const [searchParams] = useSearchParams();
    
    const standardFromQuery = searchParams.get("standardId");
    const standardKey = standardId || standardIndex || standardFromQuery;
    
    const [selectedStream, setSelectedStream] = useState("arts");
    const [subjects, setSubjects] = useState([]);
    const [loading, setLoading] = useState(false);
    const [streamNames, setStreamNames] = useState({});

    const getStandardLabel = (key) => {
        if (String(key) === "63") return "ધોરણ 11";
        if (String(key) === "64") return "ધોરણ 12";
        return `Standard ${key}`;
    };



  useEffect(() => {
        let ignore = false;

        const loadStreamNames = async () => {
            try {
                const response = await subjectService.getStreamNames();
                if (ignore) return;
                setStreamNames(response.data);
            } catch (error) {
                console.error("Error loading stream names:", error);
            }
        };

        loadStreamNames();
        return () => {
            ignore = true;
        };
    }, []);

    useEffect(() => {
        let ignore = false;

        const loadSubjects = async () => {
            if (!standardKey) return;

            setLoading(true);
            try {
                const standard = String(standardKey) === "63" ? 11 : 12;
                const response = await subjectService.getSubjectsByStandardAndStream(standard, selectedStream);
                if (ignore) return;
                setSubjects(response.data);
            } catch (error) {
                console.error("Error loading subjects:", error);
                setSubjects([]);
            } finally {
                if (!ignore) setLoading(false);
            }
        };

        loadSubjects();
        return () => {
            ignore = true;
        };
    }, [standardKey, selectedStream]);

    const uiColor = ColorArray?.[0]?.color2 || "#3b82f6";



  return (
        <>
            <div className="std">
                <SectionDivider
                    title={`${getStandardLabel(standardKey)} ${streamNames[selectedStream]} ના વિષયો`}
                />
            </div>
            <div className="subjects-screen">
                <div className="session-toggle">
                    {STREAMS.map((stream) => (
                        <button
                            key={stream}
                            className={`session-button ${selectedStream === stream ? "active" : ""}`}
                            style={selectedStream === stream ? { background: uiColor } : undefined}
                            onClick={() => setSelectedStream(stream)}
                        >
                            {streamNames[stream] || stream}
                        </button>
                    ))}
                </div>

                <div className="subjects-list">
                    {loading ? (
                        <Loader />
                    ) : subjects.length === 0 ? (
                        <div style={{ textAlign: "center", color: "#6b7280", padding: "20px" }}>
                            No subjects found
                        </div>
                    ) : (
                        subjects.map((subject, index) => {
                            const colorData = ColorArray[index % ColorArray.length];
                            const color1 = colorData ? colorData.color1 : "#968bf7";
                            const color2 = colorData ? colorData.color2 : "#1c00ff";

                            return (
                                <div
                                    key={subject.kram}
                                    className="subject-card"
                                    style={{
                                        background: `linear-gradient(to bottom, ${color1}, ${color2})`,
                                    }}
                                    onClick={() => {
                                        console.log(`Selected subject: ${subject.title}`);
                                    }}
                                >
                                    {subject.image && (
                                        <img
                                            src={subject.image.startsWith('http') ? subject.image : `${API_BASE_URL}${subject.image}`}
                                            alt={subject.title}
                                            className="subject-image"
                                        />
                                    )}

                                    <p className="subject-name">{subject.title}</p>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
        </>
    );

};



export default Umadhyamik;

