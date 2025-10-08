<?php

class Livro {
    private $id;
    private $titulo;
    private $autor;
    private $isbn;
    private $ano_publicacao;
    private $genero;

    public function getId() { return $this->id; }
    public function setId($id) { $this->id = $id; }

    public function getTitulo() { return $this->titulo; }
    public function setTitulo($titulo) { $this->titulo = $titulo; }

    public function getAutor() { return $this->autor; }
    public function setAutor($autor) { $this->autor = $autor; }

    public function getIsbn() { return $this->isbn; }
    public function setIsbn($isbn) { $this->isbn = $isbn; }

    public function getAnoPublicacao() { return $this->ano_publicacao; }
    public function setAnoPublicacao($ano_publicacao) { $this->ano_publicacao = $ano_publicacao; }

    public function getGenero() { return $this->genero; }
    public function setGenero($genero) { $this->genero = $genero; }
}
?>
