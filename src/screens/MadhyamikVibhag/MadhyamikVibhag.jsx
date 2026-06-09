import React, { useEffect, useState } from "react";
import { apiClient } from "../../config/api";
import Loader from "../../common/Loader";
import "../PrathmikVibhag/PrathmikVibhag.css";
import { useNavigate } from "react-router-dom";
import { getSecondarySubjectsByStandard } from "../../utils/subjectService";
import SectionDivider from "../../common/SectionDivider";

const MadhyamikVibhag = () => {
  const [fullData, setFullData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await apiClient.get("/standard");
        setFullData(res.data);
      } catch (error) {
        console.error("Error fetching standards data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleCardClick = async (standard) => {
    try {
      const defaultSem = 1;
      const subjects = await getSecondarySubjectsByStandard(
        standard.standard_index,
        defaultSem
      );

      localStorage.setItem("secondarySubjectsData", JSON.stringify(subjects));
      localStorage.setItem("secondarySelectedStandard", JSON.stringify(standard));
      localStorage.setItem("secondarySelectedSem", String(defaultSem));

      navigate("/madhyamik-subjects");
    } catch (e) {
      console.error(e);
    }
  };

  const filteredData = (fullData || []).filter((item) => {
    const index = Number(item.standard_index);
    return index >= 9 && index <= 10;
  });

  const colors = ["#4b34fa", "#0C9D26", "#F9B025", "#FD2D2B", "#D020CD"];

  return (
    <div className="pv-container">
      <SectionDivider title="માધ્યમિક વિભાગ ના દરેક ધોરણો" />

      {loading ? (
        <Loader />
      ) : (
        <div className="pv-row">
          {filteredData.map((item, index) => (
            <div
              key={item.id}
              className="pv-card-new"
              style={{ "--accent": colors[index % colors.length] }}
              onClick={() => handleCardClick(item)}
            >
              <div className="pv-card-top">
                <div className="pv-circle-outer">
                  <div className="pv-circle-new">{item.standard_index}</div>
                </div>
              </div>

              <div className="pv-bottom-band">{item.standard_title}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MadhyamikVibhag;
