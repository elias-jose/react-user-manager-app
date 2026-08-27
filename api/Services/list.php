<?php

function listar () {  

	try {

		$user = new User();

		$users = $user->Listar();

		$aux = ["response" => true];

		if (is_array($users) != true) {
			$data_to_show = json_encode(["response" => false, "mensagem" => "Sem usuários cadastrados no sistema"]);
		} else {
			array_push($aux, $users);

			$data_to_show = (json_encode($aux));
		}

		return ($data_to_show);
		
	} catch (Exception $e) {
		return (json_encode(["response" => false, "mensagem" => "Erro ao obter dados do banco de dados"]));
	}

}