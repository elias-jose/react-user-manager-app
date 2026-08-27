
import React from 'react'
import Link from "next/link"

interface Props {
  title: string;
  children: React.ReactNode;
}

const Menu = ( { title, children }: Props) => {

  return (
    <div>
      <header className="fixed w-full z-50 bg-[#F5F5F5] backdrop-blur-md shadow-sm">
          <div className="container mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center space-x-2">
                <h1 className="text-2xl font-bold tracking-tight"> { title } </h1>
            </div>

            <nav className="hidden md:flex space-x-8 font-medium">
                  <Link href={ "/" }>Pratica 2</Link>
            </nav>

            <div className="flex items-center space-x-4">
               { children }
            </div>
          </div>
        </header>
    </div>
  );
}


export default Menu;