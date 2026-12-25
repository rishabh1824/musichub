<?php
require_once __DIR__ . '/vendor/autoload.php';
session_start();

$client = new Google_Client();
$client->setClientId('902942063972-s2tbe4p8oe03l3l2e3mv75vtnci1im32.apps.googleusercontent.com');
$client->setClientSecret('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');
$client->setRedirectUri('http://localhost/Spotify/google-callback.php');
$client->addScope(['email', 'profile']);
$client->setAccessType('online');           // or 'offline' if you need refresh tokens
$client->setPrompt('select_account');       // optional UX helper

header('Location: ' . $client->createAuthUrl());
exit;
