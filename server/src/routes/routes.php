<?php
//#1.
//require _once to check if the file has already loaded. Example:
//require_once __DIR__ . '/../config/config.php';

//#2.
//use origins colleciotns:
// $allowedOrigins = [
//     'http://localhost:5173', // Default Vite dev server port
//     'http://localhost:5500', // Your specified port
//     'http://127.0.0.1:5173',
//     'http://127.0.0.1:5500',
// ];
//And then:
// $origin = $_SERVER['HTTP_ORIGIN'] ?? '';

// if (in_array($origin, $allowedOrigins)) {
//     header('Access-Control-Allow-Origin: ' . $origin);
// }

//#3. 
//Instead of switch case do:
//     $routes = [
//     'GET' => [
//         '/roll' => fn() => roll($symbols),
//         '/cashOut' => fn() => cashOut(),
//         '/reset' => function () use ($defaultCredits) {
//             session_unset();
//             session_destroy();
//             session_start(); // Start a new session
//             $_SESSION['credits'] = $defaultCredits;
//             return json_encode(['credits' => $defaultCredits, 'result' => []]);
//         },
//     ],
// ];

// if (isset($routes[$requestMethod][$requestUri])) {
//     header('Content-Type: application/json');
//     echo $routes[$requestMethod][$requestUri]();
// } else {
//     http_response_code(404);
//     echo json_encode(['error' => 'Endpoint not found']);
// }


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