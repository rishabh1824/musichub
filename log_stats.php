<?php
session_start();

include 'connect.php';

if (!isset($_SESSION['user_id'])) {
    http_response_code(401); // Unauthorized
    echo json_encode(["status" => "error", "message" => "Not logged in"]);
    exit();
}

$user_id = $_SESSION['user_id'];
$song_id = $_POST['song_id'] ?? null;
$genre = $_POST['genre'] ?? null;

if ($song_id && $genre) {
    $stmt = $conn->prepare("INSERT INTO listening_log (user_id, song_id, genre, played_at) VALUES (?, ?, ?, NOW())");
    $stmt->bind_param("iis", $user_id, $song_id, $genre);
    if ($stmt->execute()) {
        echo json_encode(["status" => "success"]);
    } else {
        echo json_encode(["status" => "error", "message" => "DB Error"]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Missing data"]);
}
?>
