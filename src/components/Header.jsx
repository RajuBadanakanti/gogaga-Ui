import { useEffect, useState } from "react"
import {FaBars, FaUser } from "react-icons/fa";

const Header = () => {
    const [scroll, setScroll] = useState(false)

    useEffect(() => {
        const handleHeaderScroll = () => {
        if(window.scrollY > 100){
            setScroll(true)
        } else {
            setScroll(false)
        }
    }
        window.addEventListener("scroll", handleHeaderScroll)
        return () => window.removeEventListener("scroll", handleHeaderScroll)

    }, [])

    return (
        <header className={`h-14 w-screen top-0 left-0 z-50 fixed bg-gray-50 shadow-sm flex flex-row justify-between items-center
        transition-all duration-300  py-2
         ${scroll && `bg-white backdrop-blur-lg shadow-md`}`}>

        <section className="w-[18%] flex flex-row justify-between items-center border-r-2 px-4 border-r-gray-200/60">
                <h1 className="text-red-600 font-extrabold text-xl">
                    <span className="text-sky-600">g</span>
                    <span className="text-sky-600">o</span>
                    <span className="text-green-500">g</span>
                    <span className="text-blue-500">a</span>
                    <span className="text-green-500">g</span>
                    <span className="text-blue-500">a</span>
                </h1>
                <button className="bg-transparent border-none outline-0 cursor-pointer"><FaBars className="text-slate-600" size={15}/></button>
        </section>

        <section className="flex flex-row justify-between items-center px-4">
            <FaUser className="text-slate-600" size={20}/>
        </section>

        </header>
    )
}

export default Header