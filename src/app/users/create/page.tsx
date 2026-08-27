
"use client"

import Link from "next/link"

import React, { useState } from "react"

import instance from "@/src/services/api"

import Menu from "@/src/components/Menu"

import AlertMessage from "@/src/components/AlertMessage"

const Create = () => {

  const [ name, setName ]   = useState<string>("")

  const [ email, setEmail ] = useState<string>("")

  const [ error, setError ]   = useState<string>("")

  const [ success, setSuccess ]   = useState<string>("")
  
  const [ isPending, setIsPending ] = useState<boolean>(false)

  const handleSubmit = async (evt: React.FormEvent) => {
    evt.preventDefault()

    setIsPending(true)

    setError("")

    try {

      let dados = { action: 'create', name: name, email: email }
      
      setName("")
      setEmail("")

      const response = await instance.post("/", dados);

      if (response.data.response) {        
        setSuccess(response.data.mensagem)
      } else {
        setError("Erro ao efectuar cadastro")
      }


    }catch(e: any){
      //console.log(e)
      setError("Erro ao salvar dados")
    }

    setIsPending(false)

  }
  
  return (
    <div className="h-full text-gray-900 bg-gray-50">
      <Menu title={ "Cadastrar conta" }>
          <Link href={ "/users/list" } className="bg-[#000] text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-gray-800 transition">Listar</Link>
      </Menu>
      
      <section className="pt-32 pb-20">

        <div className="flex align-itens-center justify-center m-3"> 
          <AlertMessage type="error" message={error} />

          <AlertMessage type="success" message={success} />

          {isPending && <div className="text-yellow-500 block">A cadastrar...</div>}
       </div>

       <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden m-5">
        <div className="max-w-6xl m-5">
          <form className="mt-10 ml-5 md:w-1/2" onSubmit={handleSubmit}>
            <div className="m-2">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nome: </label>
              <input id="name" value={ name } name="name" placeholder="Nome completo" className="input-focus pl-10 w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-gray-500 transition duration-300" onChange={(e)=> setName(e.target.value)}/>
            </div>
             <div className="m-2">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">E-mail: </label>
              <input id="email" value={ email } name="email" placeholder="E-mail" className="input-focus pl-10 w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-gray-500 transition duration-300" onChange={(e)=> setEmail(e.target.value)}/>
            </div>
            <div className="m-2">
              <button type="submit" className="cursor-pointer btn-hover w-full bg-blue-500 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-300 transform"> Cadastrar </button>
             
            </div>
          </form>
         </div>
        </div>
      </section>
    </div>
  );
}


export default Create;
