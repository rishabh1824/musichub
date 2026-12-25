<?php
session_start();
include 'connect.php';

// JSON output
header('Content-Type: application/json');

if (!isset($_SESSION['user_id'])) {
    echo json_encode([]);
    exit();
}

$user_id = $_SESSION['user_id'];

$sql = "
    SELECT 
        s.id             AS song_id,       -- give us the ID
        s.songName       AS name,
        s.subtitle       AS artist,
        s.audioSrc       AS audioSrc,      -- if you store the URL in the DB
        l.genre,
        l.played_at
    FROM listening_log l
    JOIN songs s ON l.song_id = s.id
    WHERE l.user_id = ?
    ORDER BY l.played_at DESC
    LIMIT 10
";

$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $user_id);
$stmt->execute();
$res = $stmt->get_result();

$data = [];
while ($r = $res->fetch_assoc()) {
    $data[] = [
        "id"        => (int)   $r["song_id"],
        "name"      =>         $r["name"],
        "artist"    =>         $r["artist"],
        "audioSrc"  =>         $r["audioSrc"],
        "genre"     =>         $r["genre"],
        "played_at" =>         $r["played_at"],
    ];
}

echo json_encode($data);
