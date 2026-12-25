<?php
session_start();
include 'connect.php';

header('Content-Type: application/json');

if (!isset($_SESSION['user_id'])) {
    echo json_encode(["error" => "unauthorized"]);
    exit();
}

$user_id = $_SESSION['user_id'];

$response = [
    "songs" => [],
    "genres" => [],
    "total" => 0
];

// 🎵 Most Played Songs with names from songs table
$stmt = $conn->prepare("
    SELECT s.songName, s.subtitle, COUNT(*) as plays
    FROM listening_log l
    JOIN songs s ON l.song_id = s.id
    WHERE l.user_id = ?
    GROUP BY s.songName, s.subtitle
    ORDER BY plays DESC
    LIMIT 5
");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$res = $stmt->get_result();
while ($r = $res->fetch_assoc()) {
    $response["songs"][] = [
        "name" => $r["songName"],
        "artist" => $r["subtitle"],
        "plays" => $r["plays"]
    ];
}

// 🎧 Genre Counts
$stmt = $conn->prepare("
    SELECT genre, COUNT(*) as count 
    FROM listening_log 
    WHERE user_id = ? 
    GROUP BY genre 
    ORDER BY count DESC
");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$res = $stmt->get_result();
while ($r = $res->fetch_assoc()) {
    $response["genres"][] = [
        "genre" => $r["genre"],
        "count" => $r["count"]
    ];
}

// 🕒 Total Sessions
$stmt = $conn->prepare("
    SELECT COUNT(*) as total_sessions 
    FROM listening_log 
    WHERE user_id = ?
");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$res = $stmt->get_result();
$response["total"] = $res->fetch_assoc()['total_sessions'];

echo json_encode($response);
?>
