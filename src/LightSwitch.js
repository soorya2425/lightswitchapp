import React from "react";

function LightSwitch(props) {

  return (
    <div>

      <button onClick={props.changeLight}>
        {props.isLightOn ? "Turn OFF" : "Turn ON"}
      </button>

    </div>
  );
}

export default LightSwitch;