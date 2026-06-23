<?php
$con = mysqli_connect('localhost', 'root', '');

if (!$con) {
    die("❌ Failed to connect to MySQL: " . mysqli_connect_error());
}

$db = mysqli_select_db($con, 'login');

if (!$db) {
    die("❌ Failed to select database 'login': " . mysqli_error($con));
}


?>
