import { useState } from "react";

import motor from "./tools-images/motor.jpg";
import afr from "./tools-images/AFR.jpg";
import downHoleScreen from "./tools-images/down-hole-screen.jpg";
import floatSub from "./tools-images/float-sub.jpg";
import flowTube from "./tools-images/flow-tube.jpg";
import geospanKit from "./tools-images/geospan-kit.jpg";
import geospanUnit from "./tools-images/geospan-unit.jpg";
import hangOffCollar from "./tools-images/hang-of-collar.jpg";
import icruse from "./tools-images/icruse.jpg";
import lwdKit from "./tools-images/LWD-Kit.jpg";
import mwdKit from "./tools-images/MWD-Kit.jpg";
import pulser from "./tools-images/pulser.jpg";
import sm from "./tools-images/SM-الحمرا تقريبا.jpg";
import stabilizer from "./tools-images/stabilizer-img.jpg";
import unit from "./tools-images/Unit-img.jpg";
import wantedList from "./tools-images/wanted-list.jpg";
import workshop from "./tools-images/workshop.jpg";

function App() {
  const tools = {
    motor: {
      describtion: "Stan Motor",
      img: motor,
    },
    afr: {
      describtion: "AFR",
      img: afr,
    },
    downHoleScreen: {
      describtion: "Down Hole Screen",
      img: downHoleScreen,
    },
    floatSub: {
      describtion: "Float Sub",
      img: floatSub,
    },
    flowTube: {
      describtion: "Flow Tube",
      img: flowTube,
    },
    geospanKit: {
      describtion: "Geospan Kit",
      img: geospanKit,
    },
    geospanUnit: {
      describtion: "Geospan Unit",
      img: geospanUnit,
    },
    hangOffCollar: {
      describtion: "Hang Off Collar",
      img: hangOffCollar,
    },
    icruse: {
      describtion: "Icruse",
      img: icruse,
    },
    lwdKit: {
      describtion: "LWD Kit",
      img: lwdKit,
    },
    mwdKit: {
      describtion: "MWD Kit",
      img: mwdKit,
    },
    pulser: {
      describtion: "Pulser",
      img: pulser,
    },
    stabilizer: {
      describtion: "Stabilizer",
      img: stabilizer,
    },
    unit: {
      describtion: "Unit",
      img: unit,
    },
    sm: {
      describtion: "SM",
      img: sm,
    },
    wantedList: {
      describtion: "Wanted List",
      img: wantedList,
    },
    workshop: {
      describtion: "Workshop",
      img: workshop,
    },
  };
  const [tool, setTool] = useState("");
  const [desc, setDesc] = useState();
  const [img, setImg] = useState();
  console.log(tool);

  const searchFun = () => {
    setDesc(tools[tool].describtion);
    setImg(tools[tool].img);
  };
  return (
    <>
      <h2>Sperry Tools</h2>
      <input
        type="text"
        placeholder="Enter Tool Name"
        onChange={(e) => setTool(e.target.value)}
      />
      <button onClick={searchFun}>Enter</button>
      <div>
        <h3>Describtion : {desc}</h3>
        <div>
          <img src={img} alt="" />
        </div>
      </div>
    </>
  );
}

export default App;
