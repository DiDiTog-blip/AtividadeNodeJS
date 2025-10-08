<?php
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Credentials: true");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

require_once __DIR__ . '/classes/Livro.php';
require_once __DIR__ . '/classes/LivroService.php';

try {
    $metodo = $_SERVER['REQUEST_METHOD'];
    $service = new LivroService();

    switch ($metodo) {
        case 'GET':
            $livros = $service->buscarTodos();
            echo json_encode($livros);
            break;

        case 'POST':
            $dados = json_decode(file_get_contents('php://input'), true);

            $livro = new Livro();
            $livro->setTitulo($dados['titulo']);
            $livro->setAutor($dados['autor']);
            $livro->setIsbn($dados['isbn']);
            $livro->setAnoPublicacao($dados['ano_publicacao']);
            $livro->setGenero($dados['genero']);

            $id = $service->criar($livro);
            http_response_code(201);
            echo json_encode(['mensagem' => 'Livro criado com sucesso', 'id' => $id]);
            break;

        case 'PUT':
            $dados = json_decode(file_get_contents('php://input'), true);

            $livro = new Livro();
            $livro->setId($dados['id']);
            $livro->setTitulo($dados['titulo']);
            $livro->setAutor($dados['autor']);
            $livro->setIsbn($dados['isbn']);
            $livro->setAnoPublicacao($dados['ano_publicacao']);
            $livro->setGenero($dados['genero']);

            $service->atualizar($livro);
            echo json_encode(['mensagem' => 'Livro atualizado com sucesso']);
            break;

        case 'DELETE':
            $dados = json_decode(file_get_contents('php://input'), true);
            $service->excluir($dados['id']);
            echo json_encode(['mensagem' => 'Livro excluído com sucesso']);
            break;

        default:
            http_response_code(405);
            echo json_encode(['erro' => 'Método não permitido']);
            break;
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['erro' => $e->getMessage()]);
}
?>
