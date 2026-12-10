import React from "react";
import ButtonHooks from "./ButtonHooks";

function ButtonPanelHooks({ onButtonClick }) {
  return (
    <div className="button-panel">
      <div className="button-row">
        <ButtonHooks label="AC" type="function" onClick={onButtonClick} />
        <ButtonHooks label="+/-" type="function" onClick={onButtonClick} />
        <ButtonHooks label="%" type="function" onClick={onButtonClick} />
        <ButtonHooks label="÷" type="operator" onClick={onButtonClick} />
      </div>
      <div className="button-row">
        <ButtonHooks label="7" type="number" onClick={onButtonClick} />
        <ButtonHooks label="8" type="number" onClick={onButtonClick} />
        <ButtonHooks label="9" type="number" onClick={onButtonClick} />
        <ButtonHooks label="×" type="operator" onClick={onButtonClick} />
      </div>
      <div className="button-row">
        <ButtonHooks label="4" type="number" onClick={onButtonClick} />
        <ButtonHooks label="5" type="number" onClick={onButtonClick} />
        <ButtonHooks label="6" type="number" onClick={onButtonClick} />
        <ButtonHooks label="-" type="operator" onClick={onButtonClick} />
      </div>
      <div className="button-row">
        <ButtonHooks label="1" type="number" onClick={onButtonClick} />
        <ButtonHooks label="2" type="number" onClick={onButtonClick} />
        <ButtonHooks label="3" type="number" onClick={onButtonClick} />
        <ButtonHooks label="+" type="operator" onClick={onButtonClick} />
      </div>
      <div className="button-row">
        <ButtonHooks label="0" type="number zero" onClick={onButtonClick} />
        <ButtonHooks label="." type="number" onClick={onButtonClick} />
        <ButtonHooks label="=" type="operator" onClick={onButtonClick} />
      </div>
    </div>
  );
}

export default ButtonPanelHooks;
