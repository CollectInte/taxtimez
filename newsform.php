<?php
// Allow CORS for development (adjust this in production)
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

// Get POST data
$data = json_decode(file_get_contents("php://input"), true);

// Validate data
if (!isset($data['title'], $data['description'], $data['date'])) {
    http_response_code(400);
    echo json_encode(["error" => "Missing required fields"]);
    exit;
}

// Sanitize input
$title = htmlspecialchars($data['title']);
$description = htmlspecialchars($data['description']);
$date = $data['date'];

// DB connection
$host = 'localhost';
$dbname = 'u938971153_taxtimez';
$username = 'u938971153_taxtimez';
$password = 'Collectintel@123';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $stmt = $pdo->prepare("INSERT INTO dashboard_news (title, description, news_date) VALUES (:title, :description, :news_date)");
    $stmt->execute([
        ':title' => $title,
        ':description' => $description,
        ':news_date' => $date
    ]);

    echo json_encode(["message" => "News submitted successfully"]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["error" => "Database error: " . $e->getMessage()]);
}
?>
