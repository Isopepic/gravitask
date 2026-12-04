<?php
// Author: Ismaël
// Written with an LLM (Claude): askLLM (sends the prompt to Gemini; our server has no curl).
require_once 'util.php';
require_once 'auth.php';
require_once 'db.php';

// One file per user: its time is the last question, its content the last answer.
function advisorFile($userId) {
    return sys_get_temp_dir() . '/gravitask_advisor_' . $userId;
}
function rateLimitOk($userId) {
    $file = advisorFile($userId);
    if (file_exists($file) && time() - filemtime($file) < 60) return false;
    touch($file); return true;
}
// Keeps the answer for the rest of the minute, then sends it.
function sendAdvice($userId, $advice) {
    file_put_contents(advisorFile($userId), $advice);
    jsonOut(['advice' => $advice, 'retryIn' => 60]);
}
function buildPrompt($events) {
    $list = [];
    foreach ($events as $e){
        $list[] = ['name' => $e['name'], 'type' => $e['type'], 'deadline' => date('l Y-m-d H:i', strtotime($e['deadline'])), 'weight' => $e['weight']];
    }
    $s = "You are a student advisor who reduces the student's stress and anxiety. Today's date and time: " . date('l Y-m-d H:i') . ". The events: " . json_encode($list) . ". In at most 3 short sentences, say what to do first and why. Calm and concrete.";
    return $s;
}
function askLLM($prompt) {
    $url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent';
    $body = json_encode(['contents' => [['parts' => [['text' => $prompt]]]]]);
    $options = ['http' => [
        'method' => 'POST',
        'header' => "Content-Type: application/json
x-goog-api-key: " . LLM_KEY,
        'content' => $body,
        'timeout' => 15
    ]];
    $reply = @file_get_contents($url, false, stream_context_create($options));
    if ($reply === false) { return null; }
    $data = json_decode($reply, true);
    return $data['candidates'][0]['content']['parts'][0]['text'] ?? null;
}
function fallbackTip($events) {
    if (!$events) return "You have nothing to do, maybe go touch some grass";
    $first = $events[0];
    return 'Start with "' . $first['name'] . '", it has the closest deadline (' . $first['deadline'] . ').';
}

$userId = requireUser();
if (!rateLimitOk($userId)) {
    $file = advisorFile($userId);
    $previous = file_get_contents($file);
    if (!$previous) {
        jsonError('wait a minute before asking again', 429);
    }
    jsonOut(['advice' => $previous, 'retryIn' => 60 - (time() - filemtime($file))]);
}
$events = listEvents($userId);
if (!$events) {
    sendAdvice($userId, fallbackTip($events));
}
$advice = askLLM(buildPrompt($events));
if (!$advice) {
    $advice = fallbackTip($events);
}
sendAdvice($userId, $advice);
