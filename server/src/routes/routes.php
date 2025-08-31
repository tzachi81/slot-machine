<?php

require '../src/config/config.php';
require '../src/functions/functions.php';

error_reporting(0);
ini_set('display_errors', 0);

if (isset($_SERVER['HTTP_ORIGIN']) && preg_match('/^http:\/\/(localhost|127\.0\.0\.1):[0-9]+$/', $_SERVER['HTTP_ORIGIN'])) {
    header('Access-Control-Allow-Origin: ' . $_SERVER['HTTP_ORIGIN']);
} else {
    header('Access-Control-Allow-Origin: *');
}
header('Access-Control-Allow-Credentials: true');
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header('Content-Type: application/json');

$requestUri = $_SERVER['REQUEST_URI'];
$requestMethod = $_SERVER['REQUEST_METHOD'];

//Added this to handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($requestMethod === 'GET') {
    switch ($requestUri) {
        case '/roll':
            echo roll($symbols);
            break;

        case '/cashOut':
            echo cashOut();
            break;
            
        case '/reset':
            session_unset();
            session_destroy();
            //It resets with default credits from SESSION
            echo json_encode(['credits' => $_SESSION['credits'] = $defaultCredits, 'result' => []]);
            break;

        default:
            http_response_code(404);
            echo json_encode(['error' => 'Endpoint not found']);
            break;
    }
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
}
?>