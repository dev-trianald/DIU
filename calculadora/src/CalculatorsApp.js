import React from "react";
import CalculatorClass from "./App";
import CalculatorHooks from "./CalculatorHooks";

function CalculatorsApp() {
  return (
    <main className="calculators-page">
      <header className="calculators-header">
      </header>
      <div className="calculators-grid">
        <section
          className="calculator-version"
          aria-label="Calculadora con clases"
        >
          <h2>Versión con clases</h2>
          <CalculatorClass />
        </section>
        <section
          className="calculator-version"
          aria-label="Calculadora con Hooks y API REST"
        >
          <h2>Versión con Hooks y API REST</h2>
          <CalculatorHooks />
        </section>
      </div>
    </main>
  );
}

export default CalculatorsApp;
