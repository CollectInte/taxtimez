<?php
// Show errors for debugging (disable in production)
ini_set('display_errors', 1);
error_reporting(E_ALL);

// CORS Headers (for development only, restrict in production)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    // Return OK with headers
    http_response_code(200);
    exit();
}
// Only allow POST
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["error" => "Only POST method is allowed"]);
    exit;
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

// Validate required fields
if (!isset($data['date']) || !isset($data['slots'])) {
    http_response_code(400);
    echo json_encode(["message" => "Missing required fields."]);
    exit();
}

// Database config
$host = 'localhost';
$db   = 'u938971153_taxtime';
$user = 'u938971153_taxtimez';
$pass = 'Collectintel@123';
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);

    $stmt = $pdo->prepare("INSERT INTO book_schedule (date, time_slots) VALUES (:date, :slots)");
    $stmt->execute([
        ':date' => $data['date'],
        ':slots' => json_encode($data['slots'])
    ]);

    http_response_code(200);
    echo json_encode(["message" => "Schedule added successfully."]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["message" => "Database error: " . $e->getMessage()]);
}
