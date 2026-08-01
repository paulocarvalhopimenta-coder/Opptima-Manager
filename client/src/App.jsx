import React, { useEffect, useState } from 'react';
import './styles/App.css';

function App() {
  const [status, setStatus] = useState('Conectando...');

  useEffect(() => {
    fetch('http://localhost:3001/api/health')
      .then(res => res.json())
      .then(data => setStatus(`Conectado: ${data.message}`))
      .catch(err => setStatus(`Erro: ${err.message}`));
  }, []);

  return (
    <div className="App">
      <header>
        <h1>🏢 Opptima Manager</h1>
        <p>Sistema de Gestão Integrada</p>
      </header>

      <main>
        <section className="status">
          <p>{status}</p>
        </section>

        <section className="modules">
          <h2>Módulos Disponíveis</h2>
          <div className="module-grid">
            <div className="module-card">
              <h3>💰 Controle Financeiro</h3>
              <p>Gerencie receitas, despesas e fluxo de caixa</p>
              <button>Em Desenvolvimento</button>
            </div>
            <div className="module-card">
              <h3>🏠 Gestão de Imóveis</h3>
              <p>Cadastre e acompanhe suas propriedades</p>
              <button disabled>Em Breve</button>
            </div>
            <div className="module-card">
              <h3>📊 Negócios (Opptima)</h3>
              <p>Gerencie clientes, projetos e orçamentos</p>
              <button disabled>Em Breve</button>
            </div>
            <div className="module-card">
              <h3>📅 Agenda Pessoal</h3>
              <p>Tarefas, saúde e objetivos pessoais</p>
              <button disabled>Em Breve</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
