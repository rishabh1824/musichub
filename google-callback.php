<?php
require_once __DIR__ . '/vendor/autoload.php';
require_once __DIR__ . '/connect.php';
session_start();
$_SESSION['name'] = trim($firstName . ' ' . $lastName);


// Setup Google Client
$client = new Google_Client();
$client->setClientId('902942063972-s2tbe4p8oe03l3l2e3mv75vtnci1im32.apps.googleusercontent.com');
$client->setClientSecret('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');
$client->setRedirectUri('http://localhost/Spotify/google-callback.php');
$client->addScope(['email', 'profile']);

// Step 1: Ensure "code" is present
if (!isset($_GET['code'])) {
    exit(' No "code" parameter returned by Google.');
}

// Step 2: Exchange code for access token
$token = $client->fetchAccessTokenWithAuthCode($_GET['code']);
if (isset($token['error'])) {
    exit('Token error: ' . htmlspecialchars($token['error_description']));
}

$client->setAccessToken($token);

// Step 3: Fetch user info from Google
$oauth2 = new Google_Service_Oauth2($client);
$userInfo = $oauth2->userinfo->get();

$email     = $userInfo->email ?? '';
$firstName = $userInfo->givenName ?? '';
$lastName  = $userInfo->familyName ?? '';
$picture   = $userInfo->picture ?? ''; // <-- Profile image

// Step 4: Insert or get user from database
$stmt = $conn->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
$stmt->bind_param('s', $email);
$stmt->execute();
$stmt->bind_result($userId);
$userExists = $stmt->fetch();
$stmt->close();

if (!$userExists) {
    $ins = $conn->prepare(
        'INSERT INTO users (firstName, lastName, email, password) VALUES (?, ?, ?, "")'
    );
    $ins->bind_param('sss', $firstName, $lastName, $email);
    $ins->execute();
    $userId = $ins->insert_id;
    $ins->close();
}

// Step 5: Store session
$_SESSION['user_id']  = $userId;
$_SESSION['email']    = $email;
$_SESSION['picture']  = $picture;

// Step 6: Redirect to dashboard/home
header('Location: welcome.php');
exit;
