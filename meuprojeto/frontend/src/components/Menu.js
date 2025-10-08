import React from 'react';

const Menu = ({ activePage, setActivePage }) => {
  const menuItems = [
    { id: 'crud', label: 'Gerenciamento de Livros' },
    { id: 'quem-somos', label: 'Quem Somos' },
    { id: 'catalogo', label: 'Catálogo de Livros' },
    { id: 'eventos', label: 'Eventos/Cursos' },
    { id: 'contato', label: 'Contato' },
  ];

  return(
    <nav aria-label="Menu principal">
      {menuItems.map((item) => (
        <button
          key={item.id}
          className={activePage === item.id ? 'active' : ''}
          onClick={() => setActivePage(item.id)}
          aria-current={activePage === item.id ? 'page' : undefined}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
};

export default Menu;
