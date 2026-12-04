import ContadorHooks from './components/ContadorHooks';
import ContadorClase from './components/ContadorClase';
import './App.css';

function App() {
  return (
    <main className="App">
      <header className="page-header">
        <h1>Contador de pulsaciones</h1>
      </header>
      <div className="counters">
        <ContadorHooks />
        <ContadorClase />
      </div>
    </main>
  );
}

export default App;
