import { MdCompareArrows,  MdTrendingFlat} from "react-icons/md";
import { FaRupeeSign } from "react-icons/fa";
import Card from "./Card"



const CARD_DUMMY_CONTENT = [ 
    {
    id:1,
    logo:"https://tse3.mm.bing.net/th/id/OIP.payHZm8mA5ehkAlUK78bswAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
    name:"Air India Express",
    number:"IX 2879 TC",
    deparature:"HYD",
    depTime:"12:05",
    arrival:"GOI",
    arriveTime:"13:30",
    ammountA:"13,300.00",
    ammountB:"13,300.00",
    ammountC:"29,144.00",

},

    {
    id:2,
    logo:"https://tse3.mm.bing.net/th/id/OIP.payHZm8mA5ehkAlUK78bswAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
    name:"Air India Express",
    number:"IX 2879 TC",
    deparature:"HYD",
    depTime:"12:05",
    arrival:"GOI",
    arriveTime:"13:30",
    ammountA:"13,300.00",
    ammountB:"13,300.00",
    ammountC:"29,144.00",

},
    {
    id:3,
    logo:"https://tse3.mm.bing.net/th/id/OIP.payHZm8mA5ehkAlUK78bswAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
    name:"Air India Express",
    number:"IX 2879 TC",
    deparature:"HYD",
    depTime:"12:05",
    arrival:"GOI",
    arriveTime:"13:30",
    ammountA:"13,300.00",
    ammountB:"13,300.00",
    ammountC:"29,144.00",

},
    {
    id:4,
    logo:"https://tse3.mm.bing.net/th/id/OIP.payHZm8mA5ehkAlUK78bswAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
    name:"Air India Express",
    number:"IX 2879 TC",
    deparature:"HYD",
    depTime:"12:05",
    arrival:"GOI",
    arriveTime:"13:30",
    ammountA:"13,300.00",
    ammountB:"13,300.00",
    ammountC:"29,144.00",

},


]


const TicketBoard = () => {

    return (
        <div className="h-full w-full rounded-md border border-slate-300 pb-10">
        <div className="flex flex-row justify-between items-center mb-4">
            {/* From address */}
            <section className="h-15 border-b border-r rounded-md border-slate-300 flex flex-row justify-between items-center  px-4 py-2">
                <section className="flex flex-col justify-center items-start mr-10">
                    <label className="text-slate-400 text-[12px] font-semibold">From</label>
                    <label className="text-slate-600 text-sm font-semibold">Rajiv Gandi International Airport(HYD), Hyderabad, India</label>
                </section>

                <section className="flex flex-col justify-center items-start px-4 border-l-2 border-slate-400">
                    <label className="text-slate-400 text-[12px] font-semibold">Depature Date</label>
                    <label className="text-slate-600 text-sm font-semibold">Tue, Mar 12, 2025</label>
                </section>
            </section>
                    <button className="border border-slate-600 px-1 py-0.5 rounded-lg cursor-pointer">
                        <MdCompareArrows size={20} />
                    </button>
            {/* To address */}
            <section className="h-15 border-b border-l rounded-md border-slate-300 flex flex-row justify-between items-center  px-4 py-2">
                <section className="flex flex-col justify-center items-start mr-10">
                    <label className="text-slate-400 text-[12px] font-semibold">To</label>
                    <label className="text-slate-600 text-sm font-semibold">Mopa Airport, India(GOX), Goa, India</label>
                </section>

                <section className="flex flex-col justify-center items-start px-4 border-l-2 border-slate-400">
                    <label className="text-slate-400 text-[12px] font-semibold">Return Date</label>
                    <label className="text-slate-600 text-sm font-semibold">Sun, Mar 17, 2025</label>
                </section>
            </section>

        </div>
         {/* Blue Card */}   
        <div className="h-22 mx-2 bg-linear-to-r from-blue-950 via-blue-900 to-blue-600 border-b border-l rounded-md border-slate-300 flex flex-row justify-start items-center  px-4 py-4">
            
            <section className="text-white flex flex-col justify-center items-start border-r border-slate-300">
                <h2 className="font-semibold mb-1">Depature.Air India</h2>
                <section className="flex flex-row justify-between items-center mr-10">
                <h2 className="font-bold">11:30</h2>
                < MdTrendingFlat className="mr-2 ml-2" size={24} />
                <h2 className="font-bold">18:55</h2>
                <h2 className="flex flex-row justify-center items-center font-bold text-lg">
                    <FaRupeeSign className="ml-10" size={15} />105,300.00
                </h2>
                </section>
            </section>

                            
            <section className="text-white flex flex-col justify-center items-start border-r border-slate-300 ml-5">
                <h2 className="font-semibold mb-1">Return.Air India</h2>
                <section className="flex flex-row justify-start items-center mr-10">
                    <h2 className="font-bold">00:50</h2>
                    < MdTrendingFlat className="mr-2 ml-2" size={24} />
                    <h2 className="font-bold">01:55</h2>
                    <h2 className="flex flex-row justify-center text-lg items-center font-bold">
                        <FaRupeeSign className="ml-10" size={15} />105,300.00
                    </h2>
                </section>
            </section>

            <section className="text-white flex flex-col justify-center items-end ml-auto">
                <h2 className="font-semibold mb-1">for 2 adult, 2 children</h2>
                <section className="flex flex-row justify-end items-center">
                <h2 className="font-semibold">Toatal Roud fare</h2>
                <h2 className="flex flex-row justify-center items-center font-bold text-xl">
                    <FaRupeeSign className="ml-5" size={15} />201,600.00
                </h2>
                </section>
            </section>

            

        </div>

        <div className="h-10 mx-2 flex flex-row justify-between items-center">

            <section className="w-[48%] text-[12px] font-medium text-slate-600 flex flex-row justify-between items-center shadow-lg rounded-md px-2 py-2">
                <p>Outbound: Hyderabad(HYD)</p>
                <section className="flex flex-row justify-start items-center">
                    <p className="mr-4 pr-5 border-r border-slate-600">Depature</p>
                    <p className="mr-4 pr-5 border-r border-slate-600">Duration</p>
                    <p className="pr-2 ml-auto">Arrival</p>
                </section>
            </section>

            <section className="w-[48%] text-[12px] font-medium text-slate-600 flex flex-row justify-between items-center shadow-lg rounded-md px-2 py-2">
                <p>Outbound: Hyderabad(HYD)</p>
                <section className="flex flex-row justify-start items-center">
                    <p className="mr-4 pr-5 border-r border-slate-600">Depature</p>
                    <p className="mr-4 pr-5 border-r border-slate-600">Duration</p>
                    <p className="pr-2 ml-auto">Arrival</p>
                </section>
            </section>


        </div> 

        <ul className="w-full flex flex-row justify-between items-start flex-wrap overflow-y-scroll">
            {CARD_DUMMY_CONTENT.map((each) => <Card cardDetails={each}/>)}
        </ul>
        </div>
        
    )
} 

export default TicketBoard