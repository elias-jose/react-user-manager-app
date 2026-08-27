
"use client"

import Link from "next/link"


import { useState, useEffect } from "react"

import instance from "@/src/services/api"

import Menu from "@/src/components/Menu"

import DeleteButton from "@/src/components/DeleteButton"

import AlertMessage from "@/src/components/AlertMessage"

interface Users {
  id: number;
  name: string;
  email: string;
}

const List = () => {

  const [ users, setUsers ]   = useState<Users[]>([])

  const [ error, setError ]   = useState<string>("")
  
  const [ success, setSuccess ]   = useState<string>("")

  const [ isPending, setIsPending ] = useState<boolean>(false)

  const fetchUsers = async () => {
  
    setIsPending(true)

    try {

      let dados = { action: 'list' }

      const response = await instance.post("/", dados);

      //console.log(response.data.response)
      if (response.data.response) {
        setUsers(response.data[0])
      } else {
        setError(response.data.mensagem);
      }

      //setUsers(response.data[0])


    }catch(e: unknown){
      //console.log(e)
      setError("Erro ao obter dados")
    }

    setIsPending(false)

  } 

  const handleSuccessDelete = () => {
    fetchUsers()
  }

  useEffect(() => {
    
    //Receber mensagem se existir uma
    
    const message = localStorage.getItem("messageSuccess")
    
    if (message) {
      setSuccess(message)
      //Apagar a mensagem
      localStorage.removeItem("messageSuccess")
    }

    fetchUsers()
  }, [])
  
  return (
    <div className="h-full text-gray-900">
        <Menu title={ "Listar contas" }>
          <Link href={ "/users/create" } className="bg-[#000] text-white px-5 py-2 rounded-full text-md font-semibold hover:bg-gray-800 transition">Cadastrar</Link>
        </Menu>

        <section className="pt-32 pb-20 bg-gray-50">

          <div className="flex align-itens-center justify-center m-3">

            <AlertMessage type="error" message={error} />

            <AlertMessage type="success" message={success} />

            {isPending && <div className="text-yellow-500 block">A processar...</div>}
          </div>

          <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden m-5">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">
                <tr>
                  <th className="px-8 py-5">Id</th>
                  <th className="px-8 py-5">Nome</th>
                  <th className="px-8 py-5">E-mail</th>
                  <th className="px-8 py-5">Acções</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-md">
                { users.map((user) => (
                  <tr key={ user.id }>
                    <td className="px-8 py-5">{ user.id }</td>
                    <td className="px-8 py-5">{ user.nome }</td>
                    <td className="px-8 py-5">{ user.email }</td>
                    <td className="flex space-x-1 px-8 py-5">
                      <Link href={ `/users/${ user.id }` } className="bg-blue-600 text-white px-2 py-1 rounded-lg mr-1 text-md font-semibold hover:bg-blue-800 transition">Visualizar</Link> 
                      <Link href={ `/users/${ user.id }/edit` } className="bg-cyan-600 text-white px-2 py-1 rounded-lg mr-1 text-md font-semibold hover:bg-cyan-800 transition">Editar</Link> 
                      <DeleteButton 
                        id={String(user.id)}
                        route={ "delete" }
                        onSuccess={handleSuccessDelete}
                        setError={setError}
                        setSuccess={setSuccess}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
    </div>
  );
}


export default List;
