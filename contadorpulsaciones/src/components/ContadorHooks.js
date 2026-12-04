import { useState } from 'react';

function ContadorHooks() {
  const [count, setCount] = useState(0);

  return (
    <section className="container-counter" aria-labelledby="hooks-title">
      <h2 className="counter-title" id="hooks-title">Contador con Hooks</h2>
      <output className="counter" aria-live="polite">{count}</output>
      <div className="buttons">
        <button
          className="incButton"
          type="button"
          aria-label="Incrementar"
          onClick={() => setCount((currentCount) => currentCount + 1)}
        >
          +1
        </button>
        <button
          className="decButton"
          type="button"
          aria-label="Decrementar"
          disabled={count === 0}
          onClick={() => setCount((currentCount) => Math.max(0, currentCount - 1))}
        >
          -1
        </button>
        <button
          className="resetButton"
          type="button"
          aria-label="Reiniciar"
          onClick={() => setCount(0)}
        >
          Reiniciar
        </button>
      </div>
    </section>
  );
}

export default ContadorHooks;
