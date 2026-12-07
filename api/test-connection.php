<?php

// Importamos la clase Database
require_once __DIR__ . "/config/database.php";

// Creamos un objeto de conexión
$database = new Database();

// Intentamos conectar con MySQL
$connection = $database->connect();

// Comprobamos la conexión
if ($connection) {
    echo "¡Conexión con la base de datos MiaSol establecida correctamente!";
}

?>