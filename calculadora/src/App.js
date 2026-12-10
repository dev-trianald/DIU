import React, { Component } from "react";
import Display from "./components/Display";
import ButtonPanel from "./components/ButtonPanel";
import { evaluate } from "mathjs";
import "./App.css";

class App extends Component {
  constructor() {
    super();
    this.state = {
      displayValue: "0",
      previousValue: null,
      operator: null,
      waitingForOperand: false,
    };
  }

  calculate = (prev, next, operator) => {
    // Mapeo de símbolos visuales → operadores JS
    const opMap = { "×": "*", "÷": "/" };
    const op = opMap[operator] || operator; // + y - se quedan igual
    try {
      // evaluate construye y calcula la expresión
      const result = evaluate(`${prev} ${op} ${next}`);
      if (!isFinite(result)) {
        return "Error";
      }
      // Limitar decimales largos
      return Number.isInteger(result) ? result : parseFloat(result.toFixed(10));
    } catch (error) {
      return "Error";
    }
  };

  handleClick = (label) => {
    const { displayValue, previousValue, operator, waitingForOperand } =
      this.state;

    // Limpiar todo
    if (label === "AC") {
      this.setState({
        displayValue: "0",
        previousValue: null,
        operator: null,
        waitingForOperand: false,
      });
      return;
    }

    // Punto decimal
    if (label === ".") {
      if (waitingForOperand) {
        this.setState({
          displayValue: "0.",
          waitingForOperand: false,
        });
      } else if (!String(displayValue).includes(".")) {
        this.setState({
          displayValue: displayValue + ".",
        });
      }
      return;
    }

    // Cambiar el signo
    if (label === "+/-") {
      if (displayValue !== "0" && displayValue !== "Error") {
        const result = this.calculate(displayValue, "-1", "×");
        this.setState({
          displayValue: result,
        });
      }
      return;
    }

    // Operadores en una misma linea
    if (["+", "-", "x", "×", "÷"].includes(label)) {
      if (operator && !waitingForOperand && previousValue !== null) {
        // Si ya habia operacion
        const result = this.calculate(previousValue, displayValue, operator);
        this.setState({
          displayValue: result,
          previousValue: result,
          operator: label,
          waitingForOperand: true,
        });
      } else {
        this.setState({
          previousValue: displayValue,
          operator: label,
          waitingForOperand: true,
        });
      }
      return;
    }

    // Btn porcentaje
    if (label === "%") {
      if (displayValue !== "Error") {
        const result = this.calculate(displayValue, "100", "÷");
        this.setState({
          displayValue: String(result),
        });
      }
      return;
    }

    // Btn igual
    if (label === "=") {
      if (operator && previousValue !== null) {
        const result = this.calculate(previousValue, displayValue, operator);
        this.setState({
          displayValue: result,
          previousValue: null,
          operator: null,
          waitingForOperand: true,
        });
      }
      return;
    }

    if (!isNaN(label)) {
      if (waitingForOperand) {
        this.setState({
          displayValue: label,
          waitingForOperand: false,
        });
      } else {
        this.setState({
          displayValue: displayValue === "0" ? label : displayValue + label,
        });
      }
      return;
    }
  };

  render() {
    return (
      <div className="calculator">
        <Display value={this.state.displayValue} />
        <ButtonPanel onButtonClick={this.handleClick} />
      </div>
    );
  }
}

export default App;
