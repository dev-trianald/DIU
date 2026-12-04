import ContadorHooks from './components/ContadorHooks';
import ContadorClase from './components/ContadorClase';
import './App.css';

function App() {
  return (
    <main className="App">
      <header className="page-header">
        <h1>Contador de pulsaciones</h1>
        <p>Dos formas de gestionar el estado en React: Hooks y componentes de clase.</p>
      </header>
      <div className="counters">
        <ContadorHooks />
        <ContadorClase />
      </div>
    </main>
  );
}

export default App;
