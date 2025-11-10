<?php
// Show errors for debugging (disable in production)
ini_set('display_errors', 1);
error_reporting(E_ALL);

// CORS Headers (adjust as needed for production)
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');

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

    $stmt = $pdo->query("SELECT * FROM book_schedule ORDER BY date ASC");
    $data = $stmt->fetchAll();

    http_response_code(200);
    echo json_encode($data);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["message" => "Database error: " . $e->getMessage()]);
}
