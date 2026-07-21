import React, { useState } from "react";
import LightSwitch from "./LightSwitch";

function Room() {

  const [isLightOn, setIsLightOn] = useState(false);

  const changeLight = () => {
    setIsLightOn(!isLightOn);
  };

  return (
    <div>

      <h2>
        {isLightOn ? "The room is bright" : "The room is dark"}
      </h2>

      <LightSwitch
        isLightOn={isLightOn}
        changeLight={changeLight}
      />

    </div>
  );
}

export default Room;