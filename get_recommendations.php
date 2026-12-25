<?php
session_start();
header('Content-Type: application/json');

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['error' => 'User not logged in']);
    exit();
}

$user_id = $_SESSION['user_id'];
$url = "https://music-recommend-api.onrender.com/recommend?user_id=$user_id";

$response = file_get_contents($url);
if ($response === FALSE) {
    echo json_encode(['error' => 'Recommendation engine failed']);
} else {
    echo $response;
}
?>
