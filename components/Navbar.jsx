"use client";
import Link from "next/link"
import { usePathname } from "next/navigation"

const navbar = [
    {path:"/" , title:"Home"},
    {path:"/about" , title:"About"},
    {path:"/contact" , title:"Contact"},
    {path:"/login" , title:"Login"},
    {path:"/products" , title:"Products"},
    {path:"/csr" , title:"CSR"},
    {path:"/ssr" , title:"SSR"},
    {path:"/ssg" , title:"SSG"},
    {path:"/isr" , title:"ISR"},
    {path:"/todos" , title:"Todos"},
    {path:"/todos/add" , title:"AddTodos"},
]

function Navbar() {
 const pathName =   usePathname();
  return (
    <ul className="flex justify-center item-center gap-22 p-5 bg-neutral-200">
        {navbar.map((link)=> {
           return( <li key={link.title}>
                <Link href={link.path} className={link.path === pathName ?"text-red-500":""}>{link.title}</Link>
            </li>
            )
        })}
    </ul>
  )
}

export default Navbar