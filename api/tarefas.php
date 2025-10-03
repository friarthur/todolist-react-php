<?php 
header("Access-Control-Allow-Origin *");
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: GET, POST");
header("Access-Control-Allow-Headers: Content-Type");
$tarefas = [
    ["id" => 1, "titulo" => "Estudar React", "feito" => false],
    ["id" => 2, "titulo" => "Aprender PHP", "feito" => true],
];
echo json_encode($tarefas);