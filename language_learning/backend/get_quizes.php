<?php
header("Content-Type: application/json");
include("db.php");

$language = $_GET['language'] ?? '';

if (!$language) {
    echo json_encode(["error" => "No language specified"]);
    exit;
}

// Fetch final quiz questions (lesson_id is NULL)
$stmt = $conn->prepare("SELECT * FROM quizzes WHERE language = ? AND (lesson_id IS NULL OR lesson_id = 0)");
$stmt->bind_param("s", $language);
$stmt->execute();
$result = $stmt->get_result();

$quizzes = [];
while ($row = $result->fetch_assoc()) {
    $quizzes[] = $row;
}

echo json_encode($quizzes);
?>
