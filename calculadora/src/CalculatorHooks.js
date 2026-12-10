import React, { useState } from "react";
import ButtonPanelHooks from "./components/ButtonPanelHooks";
import DisplayHooks from "./components/DisplayHooks";
import "./App.css";

function CalculatorHooks() {
  const [displayValue, setDisplayValue] = useState("0");
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const calculate = async (previous, next, operatorSymbol) => {
    const operatorMap = { "×": "*", x: "*", "÷": "/" };
    const expression = `${previous} ${operatorMap[operatorSymbol] || operatorSymbol} ${next}`;

    try {
      const response = await fetch(
        `https://api.mathjs.org/v4/?expr=${encodeURIComponent(expression)}`
      );

      if (!response.ok) {
        return "Error";
      }

      // La respuesta GET contiene el resultado como texto
      const result = Number(await response.text());
      if (!Number.isFinite(result)) {
        return "Error";
      }

      const formattedResult = Number.isInteger(result)
        ? result
        : parseFloat(result.toFixed(10));
      return String(formattedResult);
    } catch {
      return "Error";
    }
  };

  const handleClick = async (label) => {
    // Limpia la pantalla
    if (label === "AC") {
      setDisplayValue("0");
      setPreviousValue(null);
      setOperator(null);
      setWaitingForOperand(false);
      return;
    }

    // Añade el punto decimal
    if (label === ".") {
      if (waitingForOperand) {
        setDisplayValue("0.");
        setWaitingForOperand(false);
      } else if (!displayValue.includes(".")) {
        setDisplayValue(displayValue + ".");
      }
      return;
    }

    // Cambia el signo
    if (label === "+/-") {
      if (displayValue !== "0" && displayValue !== "Error") {
        setDisplayValue(await calculate(displayValue, "-1", "×"));
      }
      return;
    }

    // Convierte el valor actual a porcentaje
    if (label === "%") {
      if (displayValue !== "Error") {
        setDisplayValue(await calculate(displayValue, "100", "÷"));
      }
      return;
    }

    // Guarda el operador o calcula la operación pendiente antes de continuar
    if (["+", "-", "×", "x", "÷"].includes(label)) {
      if (operator && !waitingForOperand && previousValue !== null) {
        const result = await calculate(previousValue, displayValue, operator);
        setDisplayValue(result);
        setPreviousValue(result);
        setOperator(label);
        setWaitingForOperand(true);
      } else {
        setPreviousValue(displayValue);
        setOperator(label);
        setWaitingForOperand(true);
      }
      return;
    }

    // Calcula el resultado de la operación pendiente
    if (label === "=") {
      if (operator && previousValue !== null) {
        const result = await calculate(previousValue, displayValue, operator);
        setDisplayValue(result);
        setPreviousValue(null);
        setOperator(null);
        setWaitingForOperand(true);
      }
      return;
    }

    // Introduce un dígito en la pantalla
    if (!Number.isNaN(Number(label))) {
      if (waitingForOperand) {
        setDisplayValue(label);
        setWaitingForOperand(false);
      } else {
        setDisplayValue(displayValue === "0" ? label : displayValue + label);
      }
    }
  };

  return (
    <div className="calculator">
      <DisplayHooks value={displayValue} />
      <ButtonPanelHooks onButtonClick={handleClick} />
    </div>
  );
}

export default CalculatorHooks;
