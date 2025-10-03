<?php 
$host = "localhost";
$user = "root";
$pass = "admin";
$dbase = "todolistreact";

$conn = new mysqli($host, $user, $pass, $dbase);

if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}
echo "Connected successfully";
