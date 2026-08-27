
import { useEffect } from "react"

import Swal from "sweetalert2"

interface AlertMessageProps {
	type: "success" | "error";
	message: string;
}

const AlertMessage = ({ type, message }: AlertMessageProps) => {

	useEffect(() => {

		if (message) {
			Swal.fire({
				icon: type,
				title: type === "success" ? "Sucesso" : "Erro",
				text: message,
				confirmButtonColor: type === "success" ? "#3085d6" : "#d33"
			})
		}


	}, [type, message])
	
	return null
}

export default AlertMessage