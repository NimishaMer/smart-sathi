import React from "react";
import { useParams } from "react-router-dom";
import { useGhadiyaLogic } from "../../utils/Ghadiyo.logic";
import { ColorArray } from "../../config/ColorArray";
import "./Ghadia.css";
import SectionDivider from "../../common/SectionDivider";


const Ghadiya = () => {
  const { num } = useParams();
  const { table, speak } = useGhadiyaLogic(Number(num));

  return (
    <>
      <SectionDivider title={`${num} નો ઘડિયો`} />
      <div className="gh-main">
        {table.map((line, i) => {
          const color = ColorArray[i % ColorArray.length]?.color2;
          return (
            <div key={i} className="gh-row" style={{ color }} onClick={() => speak(line)}>
              {line}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Ghadiya;
