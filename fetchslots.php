<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    header('Content-Type: application/json');
    echo json_encode(['success' => false, 'error' => 'Only POST allowed']);
    exit;
}

header('Content-Type: application/json');

$input = json_decode(file_get_contents('php://input'), true);
$date = $input['date'] ?? null;

if (!$date) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Date is required']);
    exit;
}

try {
    $pdo = new PDO(
        'mysql:host=localhost;dbname=u938971153_taxtime;charset=utf8',
        'u938971153_taxtimez',
        'Collectintel@123',
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    $stmt = $pdo->prepare("SELECT time_slots FROM book_schedule WHERE date = :date");
    $stmt->execute([':date' => $date]);
    $result = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($result) {
        $slots = json_decode($result['time_slots'], true);

        // Debug logs (check PHP error log)
        error_log("Date requested: $date");
        error_log("Raw DB slots: " . $result['time_slots']);
        error_log("Decoded slots: " . print_r($slots, true));

        if (!is_array($slots)) {
            echo json_encode(['success' => false, 'error' => 'Invalid timeslot format in DB']);
        } else {
            echo json_encode(['success' => true, 'slots' => $slots]);
        }
    } else {
        echo json_encode(['success' => true, 'slots' => []]);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'DB error: ' . $e->getMessage()]);
}
