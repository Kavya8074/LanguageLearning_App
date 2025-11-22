<?php
include "db.php";
$lang = $_GET['language'];

$sql = "SELECT * FROM lessons WHERE language=?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $lang);
$stmt->execute();
$result = $stmt->get_result();

$lessons = [];
while ($row = $result->fetch_assoc()) {
    $lessons[] = $row;
}
echo json_encode($lessons);
?>
