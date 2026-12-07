<?php
// Este archivo define los datos necesarios para acceder a MySQL
/* PDO (PHP Data Objets) es la herramienta que utilizamos desde PHP para comunicarnos con MySQL.
Cuando un usuario se registre en MiaSol, PHP utilizará PDO para enviar sus datos a MySQL y
guardarlos en la tabla usuarios */

class Database {
    private $host = "localhost";
    private $db_name = "miasol_db";
    private $username = "root";
    private $password = "";

    // Uso try/catch para controlar errores y excepciones durante la ejecución si no hay conexión
    public function connect() {
        try {
            $connection = new PDO(
                "mysql:host=" . $this->host .
                ";dbname=" . $this->db_name .
                ";charset=utf8mb4",
                $this->username,
                $this->password
            );

            $connection->setAttribute(
                PDO::ATTR_ERRMODE,
                PDO::ERRMODE_EXCEPTION
            );

            return $connection;

        // die detiene la ejecución del programa
        } catch (PDOException $e) {
            die("Error de conexión: " . $e->getMessage());
        }
    }
}