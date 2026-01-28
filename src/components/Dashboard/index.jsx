
import DashboardHeader from "./DashboardHeader"
import Packages from "./Packages"
import TicketBoard from "./TikectBoard"

const Dashboard = () => {
    return (
        <div className="min-h-screen w-[82%] bg-white flex flex-col justify-center items-center mt-15">
            <div className="min-h-screen w-[95%] bg-slate-50/80 mt-5 rounded-lg border-2 border-gray-200/60 px-6 py-4">
            <DashboardHeader/>
            <Packages/>
            <TicketBoard/>
            </div>

        </div>
    )
}

export default Dashboard