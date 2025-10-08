CREATE TABLE livros(
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    autor VARCHAR(255) NOT NULL,
    isbn VARCHAR(20) UNIQUE NOT NULL,
    ano_publicacao INT NOT NULL,
    genero VARCHAR(100) NOT NULL
);

INSERT INTO livros (titulo, autor, isbn, ano_publicacao, genero) 
VALUES 
('O Senhor dos Anéis', 'J.R.R. Tolkien', '9788533613379', 1954, 'Fantasia'),
('Dom Quixote', 'Miguel de Cervantes', '9788563560328', 1605, 'Romance');