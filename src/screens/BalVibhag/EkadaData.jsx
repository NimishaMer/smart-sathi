import React, { useState, useEffect } from "react";
import NumberData from "../../utils/EkadaData";
import { ColorArray } from "../../config/ColorArray";
import "./EkadaData.css";
import SectionDivider from "../../common/SectionDivider";
import Loader from "../../common/Loader";

const EkadaData = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate loading for consistency with other components
        const timer = setTimeout(() => {
            setLoading(false);
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    return (
          <>
        <SectionDivider title="ગુજરાતી એકડા" />
        <div className="ekada-container">
            {loading ? (
                <Loader />
            ) : (
                <div className="ekada-grid">

            {NumberData.map((item, index) => {
                const color = ColorArray[index % ColorArray.length]?.color2;

                return (
                    <div className="ekada-card" key={index}>

                        {/* LEFT BIG NUMBER */}
                        <div className="ekada-number" style={{ color }}>
                            {item.gujarati_number}
                        </div>

                        {/* RIGHT TEXT */}
                        <div className="ekada-text">
                            <h2 className="ekada-guj-title" style={{ color }}>
                                {item.gujarati_title}
                            </h2>

                            <p className="ekada-eng" style={{ color }}>
                                {item.english_title}
                            </p>

                            <p className="ekada-hindi" style={{ color }}>
                                {item.hindi_title}
                            </p>

                        </div>

                    </div>
                );
            })}

            </div>
            )}
        </div>
        </>
    );
};

export default EkadaData;
