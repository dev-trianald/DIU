import { Component } from 'react';

class ContadorClase extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  increment = () => {
    this.setState(({ count }) => ({ count: count + 1 }));
  };

  decrement = () => {
    this.setState(({ count }) => ({ count: Math.max(0, count - 1) }));
  };

  reset = () => {
    this.setState({ count: 0 });
  };

  render() {
    const { count } = this.state;

    return (
      <section className="container-counter" aria-labelledby="class-title">
        <h2 className="counter-title" id="class-title">Contador con clase</h2>
        <output className="counter" aria-live="polite">{count}</output>
        <div className="buttons">
          <button
            className="incButton"
            type="button"
            aria-label="Incrementar"
            onClick={this.increment}
          >
            +1
          </button>
          <button
            className="decButton"
            type="button"
            aria-label="Decrementar"
            disabled={count === 0}
            onClick={this.decrement}
          >
            -1
          </button>
          <button
            className="resetButton"
            type="button"
            aria-label="Reiniciar"
            onClick={this.reset}
          >
            Reiniciar
          </button>
        </div>
      </section>
    );
  }
}

export default ContadorClase;
