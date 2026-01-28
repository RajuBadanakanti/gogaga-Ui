import { useState } from "react"

import {HiChevronDown } from "react-icons/hi";
import { Search, Star } from "lucide-react";

const PACKAGES_TYPES = [
    {
        id:1,
        type:"Packages With Flights"
    },
    {
        id:2,
        type:"Packages Without Flights"
    },
]

const Packages = () => {
    const [activePackageTab, setActivePackageTab] = useState(1)
    return (
        <div className="w-full mb-10">
           <ul className="flex flex-row mb-5">
            {PACKAGES_TYPES.map(each => {
                const isActive = each.id === activePackageTab
                const activeStyles = isActive ?  " border-b-3 border-black font-bold " : "cursor-pointer"
            return (
            <li key={each.id} className="flex flex-row">
            <button type="button" onClick={() =>setActivePackageTab(each.id)}
            className={`${activeStyles} mr-10 text-black text-sm tracking-wide pb-1`}>
                {each.type}
            </button>
            </li>
           )}
           )}
           </ul>
        {/* Inputs content */}   
        <div className="flex flex-row justify-between items-center mb-4">
           {/* Destination */}
            <section type="text" className="h-16 w-140 text-slate-600 border-2 flex flex-row justify-center items-center
             border-slate-300 rounded-lg px-4 py-4 outline-0 mr-5">

                <section className="mr-10 flex flex-col justify-center items-start">
                    <label className="text-xs font-semibold">Destination</label>
                    <label className="text-base">City</label>
                </section>

                <input className="h-16 w-full outline-0 text-slate-900 font-semibold"/>
            </section>

           {/* Trip Date */}
            <section type="text" className="h-16 w-36 text-slate-600 border-2 flex flex-col justify-center items-start
             border-slate-300 rounded-lg px-4 py-4 outline-0 mr-5">        
                    <label className="text-xs font-semibold mb-1">Trip Start Date</label>
                    <label className="text-xs font-bold text-black">Thus, Mar 12</label>           
            </section>

            
           {/* Passengers */}
            <section type="text" className="h-16 w-62 text-slate-600 border-2 flex flex-row justify-between items-center
             border-slate-300 rounded-lg px-4 py-4 outline-0 mr-5">
                <section className="flex flex-col justify-center items-start"> 
                    <label className="text-xs font-semibold mb-1">No, of Passengers</label>
                    <label className="text-xs font-bold text-black">2 Adults, 2 Children</label>   
                </section>
                <HiChevronDown size={20}/>             
            </section>

           {/* Search Button */}
            <button type="button" className="h-16 w-20 bg-black text-white border-2 flex flex-col justify-center items-center
             border-slate-300 rounded-lg px-4 py-4 outline-0 mr-5 cursor-pointer">
                <Search  size={30} />
            </button>
        </div>
        {/*  Filters */}
            <div type="text" className="w-140 flex flex-row justify-between items-center">
                <section className="flex flex-row justify-center items-center text-black">
                    <h2 className="text-sm font-semibold tracking-wide mr-4">Hotel Standard</h2>

                    <button className="h-6 w-10 text-[12px] font-bold flex flex-row justify-center border items-center rounded-sm px-2 py-0.5 mr-1">
                        3<Star size={12}/>
                    </button>

                    <button className=" h-6 w-10 text-[12px] font-bold flex flex-row justify-center border items-center rounded-sm px-2 py-0.5 mr-1">
                        4<Star size={12}/>

                    </button>

                    <button className="h-6 w-10 text-[12px] text-white bg-black font-bold flex flex-row justify-center items-center rounded-sm px-2 py-0.5 mr-1">
                        5<Star size={12}/>
                    </button>

                </section>

                <div className="flex flex-row justify-center items-center">
                    {/* Check box */}
                    <section className="flex flex-row justify-center items-center font-semibold text-black mr-5">
                        <label className="text-black text-sm mr-2">Add Lunch</label>
                        <input type="checkbox" className="h-4 w-4 accent-black"/>
                    </section>

                    <section className="flex flex-row justify-center  items-center font-semibold text-black">
                        <label className="text-black text-sm mr-2">Add Dinner</label>
                        <input type="checkbox" className="h-4 w-4 accent-black"/>
                    </section>
                </div>

            </div>
        </div>
    )
}
export default Packages