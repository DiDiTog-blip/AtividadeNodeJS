<?php

class Conexao {
    private static $host = "localhost";
    private static $db = "test";
    private static $user = "root";
    private static $pass = "";
    private static $conn = null;

    public static function conectar() {
        if (self::$conn == null) {
            try {
                $dsn = "mysql:host=" . self::$host . ";dbname=" . self::$db . ";charset=utf8";
                self::$conn = new PDO($dsn, self::$user, self::$pass);
                self::$conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            } catch (PDOException $e) {
                die("Erro na conexão: " . $e->getMessage());
            }
        }
        return self::$conn;
    }

    public static function desconectar() {
        self::$conn = null;
    }
}
?>
