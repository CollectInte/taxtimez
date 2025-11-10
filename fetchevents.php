<?php
ini_set('display_errors', 0); // disable displaying errors
ini_set('log_errors', 1);     // log instead
error_reporting(E_ALL);


header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *'); 
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["error" => "Only POST method is allowed"]);
    exit;
}

$DB_HOST = 'localhost';
$DB_USER = 'u938971153_taxtimez'; // ✅ no space here
$DB_PASS = 'Collectintel@123';
$DB_NAME = 'u938971153_taxtime';

$conn = new mysqli($DB_HOST, $DB_USER, $DB_PASS, $DB_NAME);

if ($conn->connect_error) {
  http_response_code(500);
  echo json_encode(['error' => 'Database connection failed: ' . $conn->connect_error]);
  exit();
}

$data = json_decode(file_get_contents("php://input"), true);

if (!$data || !isset($data['selected_date'])) {
  http_response_code(400);
  echo json_encode(['error' => 'Invalid or missing selected_date']);
  exit();
}

$selected_date = $data['selected_date'];
$dateObj = date_create($selected_date);

if (!$dateObj) {
  http_response_code(400);
  echo json_encode(['error' => 'Invalid date format']);
  exit();
}

$month = date_format($dateObj, 'm');
$year = date_format($dateObj, 'Y');

$dayQuery = "SELECT title, description,news_date FROM dashboard_news WHERE news_date = ?";
$dayStmt = $conn->prepare($dayQuery);
$dayStmt->bind_param('s', $selected_date);
$dayStmt->execute();
$dayResult = $dayStmt->get_result();
$dayEvents = $dayResult->fetch_all(MYSQLI_ASSOC);

$monthQuery = "SELECT title, description,news_date FROM dashboard_news WHERE MONTH(news_date) = ? AND YEAR(news_date) = ?";
$monthStmt = $conn->prepare($monthQuery);
$monthStmt->bind_param('ss', $month, $year);
$monthStmt->execute();
$monthResult = $monthStmt->get_result();
$monthEvents = $monthResult->fetch_all(MYSQLI_ASSOC);

$yearQuery = "SELECT title, description,news_date FROM dashboard_news WHERE YEAR(news_date) = ?";
$yearStmt = $conn->prepare($yearQuery);
$yearStmt->bind_param('s', $year);
$yearStmt->execute();
$yearResult = $yearStmt->get_result();
$yearEvents = $yearResult->fetch_all(MYSQLI_ASSOC);

$response = json_encode([
  'day' => $dayEvents,
  'month' => $monthEvents,
  'year' => $yearEvents
]);

header('Content-Length: ' . strlen($response));
echo $response;

$dayStmt->close();
$monthStmt->close();
$yearStmt->close();
$conn->close();
?>
