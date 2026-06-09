import React, { useState, useEffect } from "react";
import AbcdData from "../../utils/AbcdData";
import { imageUrl } from "../../utils/imageUrl";
import { ColorArray } from "../../config/ColorArray";   // ✅ ADD THIS
import "./AbcdData.css";
import SectionDivider from "../../common/SectionDivider";
import Loader from "../../common/Loader";

const EnglishAbcd = () => {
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
        <SectionDivider title="અંગ્રેજી એબીસીડી" />
        <div className="abcd-container">
            {loading ? (
                <Loader />
            ) : (
                <div className="abcd-grid">
                {AbcdData.map((item, index) => {
                    const textColor = ColorArray[index % ColorArray.length]?.color2;

                    return (
                        <div className="abcd-card" key={index}>

                            {/* LEFT */}
                            <div className="abcd-left">
                                <span
                                    className="abcd-letter"
                                    style={{ color: textColor }}
                                >
                                    {item.axar}
                                </span>

                                <span
                                    className="abcd-word"
                                    style={{ color: textColor }}
                                >
                                    {item.title}
                                </span>
                            </div>

                            {/* RIGHT */}
                            <div className="abcd-right">
                                {item.image ? (
                                    <img
                                        src={imageUrl(item.image)}
                                        className="abcd-img"
                                        alt=""
                                        onError={(e) => (e.target.style.display = "none")}
                                    />
                                ) : (
                                    <span className="abcd-emoji">{item.img}</span>
                                )}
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

export default EnglishAbcd;
