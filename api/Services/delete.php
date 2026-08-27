<?php

function delete ($id) {
	try {

		if (isset($id) and !empty($id)) {
			
			$user = new User();

			if ($user->Delete($id)) {
				return (json_encode(["response" => true, "mensagem" => "Dados eliminados com sucesso"]));
			} else {
				return (json_encode(["response" => false, "mensagem" => "Erro ao processar os dados"]));
			}

		}

	} catch (Exception $e) {
		return (json_encode(["response" => false, "mensagem" => "Erro ao enviar dados para o servidor"]));
	}
}