import { useState } from "react"

const HOLIDAYS_TYPE = [
    {id:1,
        type:"Indian Holidays"
    },
    {
        id:2,
        type:"International Holidays"
    }
]

const DashboardHeader = () => {
    const [activeHolidatTab, setActiveHolidatTab] = useState(1)

    return (
        <header className="w-full mb-10">
            <ul className="flex flex-row justify-start items-center">
            {HOLIDAYS_TYPE.map(each => {
                const isActiveTab = each.id === activeHolidatTab
                const activeStyle = isActiveTab ? "bg-black px-4 py-2 rounded-md text-white" : "text-black cursor-pointer"
                return (
                <li className="flex flex-row justify-start items-center mt-2">
                <button type="button" onClick={() => setActiveHolidatTab(each.id)}
                className={`${activeStyle} font-semibold  text-[12px] mr-10`}>
                   {each.type}
                </button>
                </li>
                )
            })}
            </ul>
        </header>
    )
}

export default DashboardHeader