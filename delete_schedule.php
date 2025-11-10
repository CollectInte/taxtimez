<?php
// Show errors for debugging (disable in production)
ini_set('display_errors', 1);
error_reporting(E_ALL);

// CORS Headers (adjust for production)
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

// Handle preflight CORS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Validate Content-Type
$contentType = $_SERVER["CONTENT_TYPE"] ?? '';
if (stripos($contentType, 'application/json') === false) {
    http_response_code(400);
    echo json_encode(["message" => "Invalid Content-Type. Expected application/json."]);
    exit();
}

// Read and decode JSON body
$input = file_get_contents("php://input");
$data = json_decode($input, true);

// Validate required field
if (!isset($data['id'])) {
    http_response_code(400);
    echo json_encode(["message" => "Missing required field: id"]);
    exit();
}

// Database config
$host = '127.0.0.1:3306';
$db   = 'u938971153_taxtimez';
$user = 'u938971153_collectintelas';
$pass = 'Taxtimez@123';
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);

    $stmt = $pdo->prepare("DELETE FROM book_schedule WHERE id = :id");
    $stmt->execute([':id' => $data['id']]);

    if ($stmt->rowCount() > 0) {
        http_response_code(200);
        echo json_encode(["message" => "Schedule deleted successfully."]);
    } else {
        http_response_code(404);
        echo json_encode(["message" => "No schedule found with the given ID."]);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["message" => "Database error: " . $e->getMessage()]);
}
