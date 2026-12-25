<?php
session_start();
include 'connect.php';

$user_id = $_SESSION['user_id'] ?? null;
$song_id = $_POST['song_id'] ?? null;
$genre   = $_POST['genre'] ?? '';

if ($user_id && $song_id) {
   $stmt = $conn->prepare("INSERT INTO listening_log (user_id, song_id, genre, played_at) VALUES (?, ?, ?, NOW())");
    $stmt->bind_param("iis", $user_id, $song_id, $genre);
    $stmt->execute();
    echo "Logged";
} else {
    echo "Invalid data";
}
?>
