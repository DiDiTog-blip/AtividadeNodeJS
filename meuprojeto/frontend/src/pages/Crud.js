import React, { useState, useEffect } from 'react';
import './Crud.css';

const Crud = () => {
  const [livros, setLivros] = useState([]);
  const [formData, setFormData] = useState({
    id: '',
    titulo: '',
    autor: '',
    isbn: '',
    ano_publicacao: '',
    genero: ''
  });
  const [editando, setEditando] = useState(false);

  const API_URL = 'http://localhost/meuprojeto/backend/index.php ';

  const fetchLivros = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Erro na requisição: ' + response.status);
      }
      const data = await response.json();
      setLivros(data);
    } catch (error) {
      console.error('Erro ao buscar livros:', error);
      alert('Erro ao buscar livros: ' + error.message);
    }
  };

  useEffect(() => {
    fetchLivros();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const method = editando ? 'PUT' : 'POST';
    
    try {
      const response = await fetch(API_URL, {
        method: method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          ano_publicacao: parseInt(formData.ano_publicacao, 10)
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.erro || `Erro na requisição: ${response.status}`);
      }

      fetchLivros();
      limparFormulario();
      alert(editando ? 'Livro atualizado com sucesso!' : 'Livro adicionado com sucesso!');
      
    } catch (error) {
      console.error('Erro ao enviar dados:', error);
      alert('Erro: ' + error.message);
    }
  };

  const handleEditar = (livro) => {
    setFormData({
      id: livro.id,
      titulo: livro.titulo,
      autor: livro.autor,
      isbn: livro.isbn,
      ano_publicacao: livro.ano_publicacao.toString(),
      genero: livro.genero
    });
    setEditando(true);
  };

  const handleExcluir = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir este livro?')) {
      try {
        const response = await fetch(API_URL, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ id })
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.erro || `Erro ao excluir: ${response.status}`);
        }

        fetchLivros();
        alert('Livro excluído com sucesso!');
      } catch (error) {
        console.error('Erro ao excluir livro:', error);
        alert('Erro: ' + error.message);
      }
    }
  };

  const limparFormulario = () => {
    setFormData({
      id: '',
      titulo: '',
      autor: '',
      isbn: '',
      ano_publicacao: '',
      genero: ''
    });
    setEditando(false);
  };

  return (
    <section className="crud-container">
      <h1>Gerenciamento de Livros</h1>
      
      <form onSubmit={handleSubmit} className="livro-form">
        <input type="hidden" name="id" value={formData.id} />
        
        <div className="form-group">
          <label>Título:</label>
          <input 
            type="text" 
            name="titulo" 
            value={formData.titulo} 
            onChange={handleChange} 
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Autor:</label>
          <input 
            type="text" 
            name="autor" 
            value={formData.autor} 
            onChange={handleChange} 
            required 
          />
        </div>
        
        <div className="form-group">
          <label>ISBN:</label>
          <input 
            type="text" 
            name="isbn" 
            value={formData.isbn} 
            onChange={handleChange} 
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Ano de Publicação:</label>
          <input 
            type="number" 
            name="ano_publicacao" 
            value={formData.ano_publicacao} 
            onChange={handleChange} 
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Gênero:</label>
          <input 
            type="text" 
            name="genero" 
            value={formData.genero} 
            onChange={handleChange} 
            required 
          />
        </div>
        
        <div className="form-buttons">
          <button type="submit" className="btn-salvar">
            {editando ? 'Atualizar Livro' : 'Adicionar Livro'}
          </button>
          
          {editando && (
            <button 
              type="button" 
              onClick={limparFormulario}
              className="btn-cancelar"
            >
              Cancelar Edição
            </button>
          )}
        </div>
      </form>

      <h2>Catálogo de Livros</h2>
      <div className="livros-container">
        {livros.length > 0 ? (
          <table className="livros-table">
            <thead>
              <tr>
                <th>Título</th>
                <th>Autor</th>
                <th>ISBN</th>
                <th>Ano</th>
                <th>Gênero</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {livros.map(livro => (
                <tr key={livro.id}>
                  <td>{livro.titulo}</td>
                  <td>{livro.autor}</td>
                  <td>{livro.isbn}</td>
                  <td>{livro.ano_publicacao}</td>
                  <td>{livro.genero}</td>
                  <td className="acoes">
                    <button 
                      onClick={() => handleEditar(livro)}
                      className="btn-editar"
                    >
                      Editar
                    </button>
                    <button 
                      onClick={() => handleExcluir(livro.id)}
                      className="btn-excluir"
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>Nenhum livro cadastrado.</p>
        )}
      </div>
    </section>
  );
};

export default Crud;