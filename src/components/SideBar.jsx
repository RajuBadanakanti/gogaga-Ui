import { useState } from "react";
import { FaFilter} from "react-icons/fa";

import {
    // MENU
 MdHome,
  MdLocationOn,
  MdCloud,
  MdConfirmationNumber,
  MdCalculate,
  MdAssessment,
  MdSupportAgent ,

  // User Control
  MdSettings,
  MdAccountTree,
  MdBadge,
  MdApartment,
  MdGroups,

  // Participants 
  MdStore,
  MdBusiness,

} from "react-icons/md";

import {HiChevronRight,  HiChevronDown,} from "react-icons/hi";


const SideBar = () => {
    const [leadsOpen, setLeadsOpen] = useState(false)
    const [itinerariesOpen, setItinerariesOpen] = useState(false)
    const[vouchersOpen, setVouchersOpen] = useState(false)

const renderMenu = () => (
            <div className="w-full flex flex-col justify-start items-start mb-5">
            <h1 className="text-slate-800 font-bold text-[12px] mb-5">MENU</h1>

            {/* Dashboard */}
            <a href="#dashboard" className="flex flex-row justify-center items-center mb-5 cursor-pointer
            hover:text-blue-800 transition-colors">
            <MdHome className="text-blue-900 mr-4" size={20}/>
            <h2 className="text-blue-900 font-semibold">Dashboard</h2>
            </a>

            {/* Leads */}
            <button type="button" className="w-full flex flex-row justify-between items-center mb-5 cursor-pointer
            hover:text-blue-800 transition-colors"
            vlaue={leadsOpen} onClick={() => setLeadsOpen(prev => !prev)}>
            <section className="flex flex-row justify-between items-center">
            <FaFilter className={`${leadsOpen ? `text-blue-900 mr-4` : `text-gray-500 mr-4`}`} size={20}/>
            <h2 className={` font-semibold ${leadsOpen ? `text-blue-900` : `text-gray-500`}`}>Leads</h2>
            </section>
            {leadsOpen ? <HiChevronDown className="text-blue-800" size={20}/> : <HiChevronRight  className="text-gray-500" size={20}/>}
            </button>

            {leadsOpen && 
            <section className="w-full flex flex-row justify-center items-center mb-5">
            <div className="w-full flex flex-row justify-center items-center">
            <FaFilter className="text-blue-900 mr-4" size={20}/>
            <h2 className="text-blue-900 font-semibold">Leads</h2>
            </div>
            <p className="bg-emerald-100 text-[12px] text-emerald-400 font-semibold px-2 rounded-lg">30434</p>
            </section>}

            {/* Itinaraties */}
            <button type="button" className="w-full flex flex-row justify-between items-center mb-5 cursor-pointer  hover:text-blue-800 transition-colors"
            vlaue={itinerariesOpen} onClick={() => setItinerariesOpen(prev => !prev)}>
            <section className="flex flex-row justify-between items-center">
            <MdLocationOn className={`mr-4 ${itinerariesOpen ? `text-blue-800` : `text-gray-500` }`} size={20}/>
            <h2 className={`font-semibold ${itinerariesOpen ? `text-blue-800` : `text-gray-500` }`} >Itineraries</h2>
            </section>
            {itinerariesOpen ? <HiChevronDown  className="text-blue-800" size={20}/> : <HiChevronRight className="text-gray-500" size={20}/>}
            </button>

            {itinerariesOpen && 
            <section className="w-full flex flex-row justify-center items-center mb-5">
            <p className="bg-emerald-100 text-[12px] text-emerald-400 font-semibold px-2 rounded-lg">content</p>
            </section>}

            {/* GoogleReviews */}
            <a href="#googleReviews" className="flex flex-row justify-center items-center mb-5 text-gray-500 cursor-pointer
            hover:text-blue-800 transition-colors">
            <MdCloud className="mr-4" size={20}/>
            <h2 className=" font-semibold">Google Reviews</h2>
            </a>

            {/* Vouchers */}
            <button type="button" className="w-full flex flex-row justify-between items-center mb-5 text-gray-500 cursor-pointer
             hover:text-blue-800 transition-colors"
            vlaue={vouchersOpen} onClick={() => setVouchersOpen(prev => !prev)}>
            <section className="flex flex-row justify-between items-center">
            <MdConfirmationNumber className=" mr-4" size={20}/>
            <h2 className=" font-semibold">Vouchers</h2>
            </section>
            {vouchersOpen ? <HiChevronDown size={20}/> : <HiChevronRight  size={20}/>}
            </button>

            {/* Acounts */}
            <button type="button" className="w-full flex flex-row justify-between items-center mb-5 text-gray-500 cursor-pointer 
            hover:text-blue-800 transition-colors">
            <section className="flex flex-row justify-between items-center">
            <MdCalculate className=" mr-4" size={20}/>
            <h2 className=" font-semibold">Accounts</h2>
            </section>
            <HiChevronRight size={20}/>
            </button>

            {/* Reports */}
            <button type="button" className="w-full flex flex-row justify-between items-center mb-5 text-gray-500 cursor-pointer
            hover:text-blue-800 transition-colors">
            <section className="flex flex-row justify-between items-center">
            <MdAssessment className=" mr-4" size={20}/>
            <h2 className="font-semibold">Reports</h2>
            </section>
            <HiChevronRight  size={20}/>
            </button>

            {/* Customer Support */}
            {/* Dashboard */}
            <a href="#customer" className="flex flex-row justify-center items-center mb-5 text-gray-500 cursor-pointer
            hover:text-blue-800 transition-colors">
            <MdSupportAgent className="mr-4" size={20}/>
            <h2 className="font-semibold">Customer Support</h2>
            </a>

        </div>
)

const renderUserControl = () => (
                <div className="w-full flex flex-col justify-start items-start mb-5">
            <h1 className="text-slate-800 font-bold text-[12px] mb-5">USER CONTROL</h1>

            {/* User Settings */}
            <button type="button" className="w-full flex flex-row justify-between items-center mb-5 text-gray-500 cursor-pointer
             hover:text-blue-800 transition-colors">
            <section className="flex flex-row justify-between items-center">
            <MdSettings className="mr-4" size={20}/>
            <h2 className="font-semibold">User Settings</h2>
            </section>
            <HiChevronRight  size={20}/>
            </button>

            {/* Masters Settings */}
            <button type="button" className="w-full flex flex-row justify-between items-center mb-5 text-gray-500 cursor-pointer
            hover:text-blue-800 transition-colors">
            <section className="flex flex-row justify-between items-center">
            <MdAccountTree className="mr-4" size={20}/>
            <h2 className="font-semibold">Masters Settings</h2>
            </section>
            <HiChevronRight  size={20}/>
            </button>


            {/* HRM */}
            <button type="button" className="w-full flex flex-row justify-between items-center mb-5 text-gray-500 cursor-pointer
             hover:text-blue-800 transition-colors">
            <section className="flex flex-row justify-between items-center">
            <MdBadge className=" mr-4" size={20}/>
            <h2 className=" font-semibold">HRM</h2>
            </section>
            <HiChevronRight size={20}/>
            </button>

            {/* Asessts Managements */}
            <button type="button" className="w-full flex flex-row justify-between items-center mb-5 text-gray-500 cursor-pointer
             hover:text-blue-800 transition-colors">
            <section className="flex flex-row justify-between items-center">
            <MdApartment className="mr-4" size={20}/>
            <h2 className="font-semibold">Asessts Managements</h2>
            </section>
            <HiChevronRight  size={20}/>
            </button>


        </div>
)

const renderParticipants = () => (
            <div className="w-full flex flex-col justify-start items-start mb-5">
            <h1 className="text-slate-800 font-bold text-[12px] mb-5">PARTICIPANTS</h1>

            {/* Itinerary Customers */}
            <button type="button" className="w-full flex flex-row justify-between items-center mb-5 text-gray-500 cursor-pointer
             hover:text-blue-800 transition-colors">
            <section className="flex flex-row justify-between items-center">
            <MdGroups className="mr-4" size={20}/>
            <h2 className="font-semibold">Itinerary Customers</h2>
            </section>
            <HiChevronRight size={20}/>
            </button>

            {/* Patners */}
            <button type="button" className="w-full flex flex-row justify-between items-center mb-5 text-gray-500 cursor-pointer
            hover:text-blue-800 transition-colors">
            <section className="flex flex-row justify-between items-center">
            <MdStore className=" mr-4" size={20}/>
            <h2 className="font-semibold">Partners</h2>
            </section>
            <HiChevronRight size={20}/>
            </button>


            {/*  Suppliers */}
            <button type="button" className="w-full flex flex-row justify-between items-center mb-5 text-gray-500 cursor-pointer
            hover:text-blue-800 transition-colors">
            <section className="flex flex-row justify-between items-center">
            <MdBusiness className="mr-4" size={20}/>
            <h2 className="font-semibold">Suppliers</h2>
            </section>
            <HiChevronRight size={20}/>
            </button>



        </div>
)

    return (
        <div className="w-[18%] bg-slate-50 px-4 mt-15 py-5 flex flex-col justify-start items-start border-r-2 border-slate-200/60">
        
        {renderMenu()}
        {renderUserControl()}
        {renderParticipants()}

        <div className="w-full flex flex-col justify-start items-start mb-5">
        <h1 className="text-slate-800 font-bold text-[12px] mb-5">MISCELLANOUS</h1></div>

        </div>
    )
}

export default SideBar