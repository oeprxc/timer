import "./InfoBox.css"
import { type ReactNode } from "react";

type InfoBoxProps = {
  mode: "warning";
  children: ReactNode;
};

const InfoBox = ({ mode, children }: InfoBoxProps) => {
  return (
    <>
      <div className="infoBoxContainer">
        <div className="infoBox">
          <h2 style={{textTransform: "capitalize", textAlign: "center"}}>{mode}</h2>
          {children}
        </div>
      </div>
    </>
  );
};

export default InfoBox;
