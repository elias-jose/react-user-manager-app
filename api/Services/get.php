<?php

function getDetail ($id) { 

	try {

		$user = new User();

		$users = $user->GetDetail($id);

		$aux = ["response" => true];

		if (is_array($users) != true) {
			$data_to_show = json_encode(["response" => false, "mensagem" => "Usuário não encontrado no sistema."]);
		} else {
			$data_to_show = (json_encode($users[0]));
		}

		return ($data_to_show);
		
	} catch (Exception $e) {
		return (json_encode(["response" => false, "mensagem" => "Erro ao obter dados do banco de dados"]));
	}

}