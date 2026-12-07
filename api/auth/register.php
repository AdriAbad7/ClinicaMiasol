<?php
// En este archivo procesamos los registros de los usuarios

header("Content-Type: application/json; charset=utf-8");

// Solo permitimos peticiones POST
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode([
        "success" => false,
        "message" => "Método no permitido."
    ]);
    exit;
}

// Con esto cargamos la conexión con la base de datos
require_once __DIR__ . "/../config/database.php";

// Ahora recogemos los datos del formulario con $_POST
$nombre = trim($_POST["nombre"] ?? "");
$apellidos = trim($_POST["apellidos"] ?? "");
$email = trim($_POST["email"] ?? "");
$telefono = trim($_POST["telefono"] ?? "");
$password = $_POST["password"] ?? "";
$confirmarPassword = $_POST["confirmar_password"] ?? "";
$privacidad = isset($_POST["privacidad"]);

// Función para devolver respuestas JSON
function responder($codigo, $datos) {
    http_response_code($codigo);
    echo json_encode($datos);
    exit;
}

// Comprobar que los campos obligatorios estén completos
if (
    $nombre === "" ||
    $apellidos === "" ||
    $email === "" ||
    $telefono === "" ||
    $password === "" ||
    $confirmarPassword === ""
) {
    responder(400, [
        "success" => false,
        "message" => "Todos los campos son obligatorios."
    ]);
}

// Valida el correo electrónico y comprueba que tenga un formato válido
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    responder(400, [
        "success" => false,
        "message" => "El correo electrónico no es válido."
    ]);
}

// Comprobar la longitud de la contraseña
if (strlen($password) < 8) {
        responder(400, [
            "success" => false,
            "message" => "La contraseña debe tener al menos 8 caracteres."
        ]);
}

// Comprobar que las contraseñas coinciden
if ($password !== $confirmarPassword) {
    responder(400, [
        "success" => false,
        "message" => "Las contraseñas no coinciden."
    ]);
}

// Comprobar la aceptación de la política de privacidad
if (!$privacidad) {
    responder(400, [
        "success" => false,
        "message" => "Debes aceptar la política de privacidad."
    ]);
}

try {
    // Creamos la conexión
    $database = new Database();
    $connection = $database->connect();

    // Comprobamos si el correo ya está registrado
    $sql = "SELECT id FROM usuarios WHERE email = :email";

    $stmt = $connection->prepare($sql);
    $stmt->execute([
        ":email" => $email
    ]);

    if($stmt->fetch()) {
        responder(409, [
            "success" => false,
            "message" => "Este correo electrónico ya está registrado."
        ]);
    }

    /* Ciframos la contraseña mediante un hash seguro.
    No se guarda la contraseña original, sino su hash */
    $passwordHash = password_hash($password, PASSWORD_DEFAULT);

    // Insertamos el nuevo usuario
    $sql = "INSERT INTO usuarios
            (nombre, apellidos, email, telefono, password)
            VALUES
            (:nombre, :apellidos, :email, :telefono, :password)";

    $stmt = $connection->prepare($sql);

    $stmt->execute([
        ":nombre" => $nombre,
        ":apellidos" => $apellidos,
        ":email" => $email,
        ":telefono" => $telefono,
        ":password" => $passwordHash
    ]);

    responder(201, [
        "success" => true,
        "message" => "¡Tu cuenta se ha creado correctamente!"
    ]);

} catch (PDOException $e) {
    error_log($e->getMessage());

    responder(500, [
        "success" => false,
        "message" => "Ha ocurrido un error al crear la cuenta."
    ]);

}

?>