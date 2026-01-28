import Header from './components/Header'
import SideBar from './components/SideBar'
import Dashboard from './components/Dashboard'
import './App.css'

const App = () => {
  return (
    <div className='min-h-screen w-screen flex flex-col justify-start items-start'>
    <Header/>
    <div className='min-h-screen w-full flex flex-row justify-start items-start'>
          <SideBar/>
          <Dashboard/>
    </div>
    </div>
  )
}

export default App
