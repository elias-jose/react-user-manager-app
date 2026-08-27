<?php 

// Liberar o CORS
header("Access-Control-Allow-Origin: http://localhost:3000"); 
header("Access-Control-Allow-Methods: POST, GET, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Credentials: true");
header("Content-Type:application/json");

require_once './Database/Conexao.php';
require_once './Database/User.php';

// Lidar com a requisição OPTIONS que o navegador manda primeiro
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

if (isset($_POST['action']) and !empty($_POST['action'])) {

	//Requisições...
	$id = isset($_POST['id']) ? $_POST['id'] : 0;
	$name = isset($_POST['name']) ? $_POST['name'] : '';
	$email = isset($_POST['email']) ? $_POST['email'] : '';

	//echo(json_encode(["mensagem" => $name + " " + $email]));

	require_once "Services/{$_POST['action']}.php";

	if ($_POST['action'] == 'list') {
		echo listar();
	} elseif ($_POST['action'] == 'create') {
		echo create($name, $email);
	} elseif ($_POST['action'] == 'delete') {
		echo delete($id);
	} elseif ($_POST['action'] == 'update') {
		echo update($id, $name, $email);
	} elseif ($_POST['action'] == 'detail') {
		echo detail($id);
	} elseif ($_POST['action'] == 'get') {
		echo getDetail($id);
	} 
	

} else {
	die(header("HTTP/1.0 401 Dados invalidos!"));
}
