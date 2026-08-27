import Link from "next/link"
import Menu from "@/src/components/Menu"

const Home = () => {
  
  return (
    <div className="h-full text-gray-900">
      <Menu title={ "Home - Cadastro e listar" }>
        <ul>
          <li><Link href={ "/users/list" } className="bg-[#000] text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-gray-800 transition mb-1">Listar</Link></li>
          <li><Link href={ "/users/create" } className="bg-[#000] text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-gray-800 transition mt-1">Cadastrar</Link></li>
        </ul>
      </Menu>
    </div>
  );
}


export default Home;
