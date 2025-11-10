<?php
header('Content-Type: application/json');
$data = json_decode(file_get_contents('php://input'), true);
foreach (['name','phone','service','date','timeslot'] as $f) {
    if (empty($data[$f])) {
        http_response_code(400);
        echo json_encode(['success'=>false,'error'=>"Missing $f"]);
        exit;
    }
}
$name = htmlspecialchars($data['name']);
$phone = htmlspecialchars($data['phone']);
$service = htmlspecialchars($data['service']);
$date = htmlspecialchars($data['date']);
$timeslot = htmlspecialchars($data['timeslot']);

$to = 'you@example.com';
$subject = 'New Booking Request';
$message = "
Name: $name
Phone: $phone
Service: $service
Date: $date
Time Slot: $timeslot
";
$headers = "From: no-reply@yourdomain.com\r\n";

if (mail($to, $subject, $message, $headers)) {
    echo json_encode(['success'=>true]);
} else {
    http_response_code(500);
    echo json_encode(['success'=>false,'error'=>'Mail failed']);
}
