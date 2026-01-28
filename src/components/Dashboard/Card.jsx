import { useState } from "react"

const Card = ({cardDetails}) => {
    const [selectCard, setSelectCard] = useState(0)
    const { id, logo, name, number, deparature, depTime, arrival, arriveTime, ammountA, ammountB, ammountC } = cardDetails

    console.log(selectCard)
    return (

        <li key={id} onClick={() => setSelectCard(id)} className="w-[46%] flex flex-col justify-between rounded-lg shadow-md items-center ml-2 mr-4 px-2 py-2 mt-2 mb-10">
          {/* top */}  
         <section className="w-full flex flex-row justify-between items-start font-semibold pb-4">
            <img src={logo} className="h-10 w-12"/>
            <section className="flex flex-col justify-start items-start mr-24">
                 <h2>{name}</h2>
                 <p className=" text-[12px] text-slate-500">{number}</p>
            </section>
            <section className="flex flex-col justify-start items-start">
                 <h2>{depTime}</h2>
                 <p className=" text-[12px] text-slate-500">{deparature}</p>
            </section>
            <p>{"------>"}</p>
            <section className="flex flex-col justify-start items-start">
                 <h2>{arriveTime}</h2>
                 <p className=" text-[12px] text-slate-500">{arrival}</p>
            </section>
         </section>
         <hr className="w-full text-slate-300"/>
         {/* middle */}
         <section className="w-full flex flex-row justify-between items-center mt-1 pt-2 pb-3">

         <section className="flex flex-row justify-between items-center  text-slate-600 mr-2">
            <input type="checkbox" className="h-4 w-4 accent-black mr-2"/>
            <label className="text-[12px] font-semibold mr-2">{ammountA}</label>
            <p className="text-[10px] px-2 rounded-sm bg-sky-200 text-slate-900 mr-2">Publish</p>
         </section>

         <section className="flex flex-row justify-between items-center text-slate-600 m2-2">
            <input type="checkbox" className="h-4 w-4 accent-black mr-2"/>
            <label className="text-[12px] font-semibold mr-2">{ammountB}</label>
            <p className="text-[10px] px-2 rounded-sm bg-purple-200 text-slate-900 mr-2">Flex</p>
         </section>

        <section className="flex flex-row justify-between items-center m2-2">
            <input type="checkbox" className="h-4 w-4 accent-black mr-2"/>
            <label className="text-[12px] font-semibold mr-2">{ammountC}</label>
            <p className="text-[10px] px-2 rounded-sm bg-rose-200 text-slate-900 mr-2">XpressBiz</p>
         </section>


         </section>
         <hr className="w-full text-slate-300"/>

        </li> 
    )
}

export default Card