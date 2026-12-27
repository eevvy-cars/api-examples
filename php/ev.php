<?php
$routes = json_decode(file_get_contents(__DIR__ . '/../requests.json'), true);
$name = $argv[1] ?? 'usage';
$key = getenv('EEVVY_KEY');
if (!$key || !isset($routes[$name])) {
    fwrite(STDERR, "Set EEVVY_KEY and choose a request from requests.json\n");
    exit(1);
}

$client = curl_init('https://api.eevvy.co.uk' . $routes[$name]);
curl_setopt_array($client, [
    CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . $key],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 15,
    CURLOPT_FOLLOWLOCATION => false,
]);
$body = curl_exec($client);
$status = curl_getinfo($client, CURLINFO_HTTP_CODE);
if ($body === false || $status < 200 || $status >= 300) {
    fwrite(STDERR, "Request failed (HTTP $status)\n");
    exit(1);
}
echo json_encode(json_decode($body, true, 512, JSON_THROW_ON_ERROR), JSON_PRETTY_PRINT), PHP_EOL;
