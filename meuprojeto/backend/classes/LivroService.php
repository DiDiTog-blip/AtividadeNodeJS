<?php

require_once __DIR__ . '/../db/conexao.php';
require_once __DIR__ . '/Livro.php';

class LivroService {
    private $conn;

    public function __construct() {
        $this->conn = Conexao::conectar();
    }

    public function buscarTodos() {
        $stmt = $this->conn->prepare("SELECT * FROM livros");
        $stmt->execute();
        $livros = $stmt->fetchAll(PDO::FETCH_ASSOC);
        return $livros;
    }

    public function criar(Livro $livro) {
        $stmt = $this->conn->prepare(
            "INSERT INTO livros (titulo, autor, isbn, ano_publicacao, genero) VALUES (:titulo, :autor, :isbn, :ano_publicacao, :genero)"
        );

        $stmt->execute([
            ':titulo' => $livro->getTitulo(),
            ':autor' => $livro->getAutor(),
            ':isbn' => $livro->getIsbn(),
            ':ano_publicacao' => $livro->getAnoPublicacao(),
            ':genero' => $livro->getGenero()
        ]);

        return $this->conn->lastInsertId();
    }

    public function atualizar(Livro $livro) {
        $stmt = $this->conn->prepare(
            "UPDATE livros SET titulo = :titulo, autor = :autor, isbn = :isbn, ano_publicacao = :ano_publicacao, genero = :genero WHERE id = :id"
        );

        $stmt->execute([
            ':titulo' => $livro->getTitulo(),
            ':autor' => $livro->getAutor(),
            ':isbn' => $livro->getIsbn(),
            ':ano_publicacao' => $livro->getAnoPublicacao(),
            ':genero' => $livro->getGenero(),
            ':id' => $livro->getId()
        ]);
    }

    public function excluir($id) {
        $stmt = $this->conn->prepare("DELETE FROM livros WHERE id = :id");
        $stmt->execute([':id' => $id]);
    }
}
?>
