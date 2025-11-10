<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'phpmailer/src/PHPMailer.php';
require 'phpmailer/src/SMTP.php';
require 'phpmailer/src/Exception.php';
// Set headers for CORS and content type
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Allow only POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Only POST method is allowed']);
    exit;
}

// DB credentials (update accordingly)
$host = "localhost";
$user = "u938971153_taxtimez";
$password = "Collectintel@123";
$database = "u938971153_taxtime";

// Connect to the database
$conn = new mysqli($host, $user, $password, $database);

// Check DB connection
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database connection failed']);
    exit;
}

// Read JSON input
$data = json_decode(file_get_contents("php://input"), true);

// Sanitize & validate inputs
$name = trim($data['name'] ?? '');
$phone = trim($data['phone'] ?? '');
$service = trim($data['service'] ?? '');
$date = trim($data['date'] ?? '');
$timeslot = trim($data['timeslot'] ?? '');

if (!$name || !$phone || !$service || !$date || !$timeslot) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'All fields are required']);
    $conn->close();
    exit;
}

// Check if the time slot is already booked
$stmt = $conn->prepare("SELECT id FROM bookings WHERE date = ? AND timeslot = ?");
$stmt->bind_param("ss", $date, $timeslot);
$stmt->execute();
$stmt->store_result();

if ($stmt->num_rows > 0) {
    echo json_encode(['success' => false, 'message' => 'This time slot is already booked']);
    $stmt->close();
    $conn->close();
    exit;
}
$stmt->close();

// Insert booking
$stmt = $conn->prepare("INSERT INTO bookings (name, phone, service, date, timeslot) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param("sssss", $name, $phone, $service, $date, $timeslot);

if ($stmt->execute()) {
    echo json_encode(['success' => true, 'message' => 'Booking successful']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to book the slot']);
}

$stmt->close();
$conn->close();
?>
