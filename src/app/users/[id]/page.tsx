
"use client"

import Link from "next/link"

import { useState, useEffect } from "react"

import { useParams, useRouter } from "next/navigation"

import instance from "@/src/services/api"

import Menu from "@/src/components/Menu"

import DeleteButton from "@/src/components/DeleteButton"

import AlertMessage from "@/src/components/AlertMessage"


interface User {
  id: number;
  name: string;
  email: string;
  created_at: string;
}

const UserDetail = () => {
  //Obter id enviado 
  const { id } = useParams()

  const router = useRouter()

  const [user, setUser] = useState<User | null>(null)

  const [ error, setError ]   = useState<string>("")
  
  const [ success, setSuccess ]   = useState<string>("")

  const [ isPending, setIsPending ] = useState<boolean>(false)

  const fetchUser = async (userid: string) => {
  
    setIsPending(true)

    try {

      let dados = { action: 'detail', id: userid }

      const response = await instance.post("/", dados);

      //console.log(response.data)
      
      if (response.data.id) {
        setUser(response.data)
      } else {
        setError(response.data.mensagem);
      }

      //setUser(response.data[0])


    }catch(e: unknown){
      console.log(e)
      setError("Erro ao obter dados")
    }

    setIsPending(false)

  } 

  const handleSuccessDelete = () => {
    //Enviar mensagem de sucesso
    localStorage.setItem("messageSuccess", success || "Registro apagado com sucesso.")
    //Redirecionar para a pagina de listagem
    router.push("/users/list")
  }

  useEffect(() => {
    if (id) {
    
      const uid = Array.isArray(id) ? id[0] : id

      fetchUser(id)
    }
  }, [id])
  
  return (
    <div className="h-full text-gray-900 bg-gray-50">
        <Menu title={ "Detalhes do usuário" }>
          <Link href={ "/users/list" } className="bg-[#000] text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-gray-800 transition">Listar</Link>
        </Menu>

        <section className="pt-32 pb-20">

          <div className="flex align-itens-center justify-center m-3"> 
            <AlertMessage type="error" message={error} />

            {isPending && <div className="text-yellow-600 block">A processar...</div>}
          </div>

          { user && !error && (
            <div>

              <div className="flex justify-end align-itens-center m-3">
                <DeleteButton 
                    id={String(user.id)}
                    route={ "delete" }
                    onSuccess={handleSuccessDelete}
                    setError={setError}
                    setSuccess={setSuccess}
                  />
              </div>

              <div className="m-1">
                <div className="bg-white m-2 shabow-md rounded-lg p-5">
                  <div>
                    <h1 className="font-bold">Informações do usuário</h1>
                  </div>
                  <div className="text-gray-900">
                    <div> 
                      <span className="font-bold mb-1">Id: </span> { user.id }
                    </div>
                     <div> 
                      <span className="font-bold mb-1">Nome: </span> { user.nome }
                    </div>
                     <div> 
                      <span className="font-bold mb-1">E-mail: </span> { user.email }
                    </div>
                     <div> 
                      <span className="font-bold mb-1">Criado em: </span> { new Date(user.created_at).toLocaleString() }
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </section>
    </div>
  );
}


export default UserDetail
