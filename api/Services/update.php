<?php

function update ($id, $name, $email) {

	try {

		if (isset($id) and isset($name) and isset($email) 
			and !empty($id) and !empty($name) and !empty($email)) {
			
			$user = new User();

			if (!$user->verifyID($id)) {
				return (json_encode(["response" => false, "mensagem" => "Usuários não encontrado."]));
			}

			if ($user->Update($id, $name, $email)) {
				return (json_encode(["response" => true, "mensagem" => "Dados actualizados com sucesso"]));
			} else {
				return (json_encode(["response" => false, "mensagem" => "Erro ao actualizar os dados"]));
			}

		}
		
		
	} catch (Exception $e) {
		return (json_encode(["response" => false, "mensagem" => "Erro ao enviar dados para o servidor"]));
	}

}