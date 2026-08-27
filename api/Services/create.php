<?php

function create ($name, $email) {
	try { 

		if (isset($name) and isset($email) 
			and !empty($name) and !empty($email)) {
			
			$user   =   new User();

			if ($user->verifyEmail($email)) {
				return (json_encode(["response" => false, "mensagem" => "Erro ao salvar dados. O E-mail inserido já está em uso"]));
			}

			if ($user->Create($name, $email)) {
				return (json_encode(["response" => true, "mensagem" => "Dados salvos com sucesso"]));
			} else {
				return (json_encode(["response" => false, "mensagem" => "Erro ao salvar os dados"]));
			}

		} else {
			return (json_encode(["response" => false, "mensagem" => "Erro ao receber dados"]));
		}
		
	} catch (Exception $e) {
		return (json_encode(["response" => false, "mensagem" => "Erro ao enviar dados para o servidor"]));
	}

}