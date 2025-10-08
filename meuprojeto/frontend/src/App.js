import React, { useState } from 'react';
import Menu from './components/Menu';
import './App.css';

import Crud from './pages/Crud';
import QuemSomos from './pages/QuemSomos';
import Catalogo from './pages/Catalogo';
import Eventos from './pages/Eventos';
import Contato from './pages/Contato';

const App = () => {
  const [activePage, setActivePage] = useState('crud');

  const renderContent = () => {
    switch (activePage) {
      case 'crud':
        return <Crud />;
      case 'quem-somos':
        return <QuemSomos />;
      case 'catalogo':
        return <Catalogo />;
      case 'eventos':
        return <Eventos />;
      case 'contato':
        return <Contato />;
      default:
        return <p>Página não encontrada.</p>;
    }
  };

  return(
    <>
      <header>
        <Menu activePage={activePage} setActivePage={setActivePage} />
      </header>
      <main>
        {renderContent()}
      </main>
    </>
  );
};

export default App;
