"use client"

import instance from "@/src/services/api"

import Swal from "sweetalert2"

interface DeleteButtonProps {
	id: string;
	route: string;
	onSuccess: () => void;
	setError?: (message: string) => void;
	setSuccess?: (message: string) => void;
}

const DeleteButton = ({ id, route, onSuccess, setError, setSuccess }: DeleteButtonProps) => {

	const handleClick = async () => {
		const confirmAlert = await Swal.fire({
			icon: 'warning',
			title: 'Deseja proceder com esta acção?',
			text: 'Esta acção não pode ser desfeita!',
			cancelButtonColor: '#3085d6',
			confirmButtonColor: '#d33',
			showCancelButton: true,
			confirmButtonText: 'Sim, excluir',
			cancelButtonText: 'Cancelar',
		})

		if (!confirmAlert.isConfirmed) return;

		setError("")

		setSuccess("")

		try {

			const config = { action: route, id: id }

			const response = await instance.post("/", config)

			//Exibir mensagem de sucesso ou erro
			if (response.data.response) {
				setSuccess( response.data.mensagem || "Registro apagado com sucesso" )
			} else {
				setError( response.data.mensagem || "Erro ao apagar o registro" )
			}
			//Chamar funcao de sucesso 
			if (onSuccess) {
				onSuccess()
			}
			

		}catch (err: any) {
			console.log(err)
			setError( "Erro ao apagar o registro" )
		}
	}
	
	return (

		<div>
			<button onClick={handleClick} className="bg-red-600 text-white px-2 py-1 rounded-lg text-md font-semibold hover:bg-red-800 cursor-pointer transition">Apagar</button>
		</div>

	)
}

export default DeleteButton