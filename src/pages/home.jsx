import { useState } from "react"
import Sidebar from "../components/Sidebar"
import StationList from "../components/StationList"
import Player from "../components/Player"
import Chat from "../components/Chat"
import { stations } from "../data/stations"

export default function Home(){
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentStation,setCurrentStation] = useState(stations[0])

  return(
    <div className="flex flex-col md:flex-row text-white min-h-screen">

      {/* Hamburger button HP */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 text-white bg-gray-800 rounded"
        onClick={() => setSidebarOpen(true)}
      >
        ☰
      </button>

      {/* Sidebar */}
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      {/* main content */}
      <div className="flex-1 p-4 flex flex-col gap-6">

        <StationList onSelect={setCurrentStation}/>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <Player station={currentStation}/>
          </div>
          <Chat/>
        </div>

        {/* FOOTER */}
        <footer className="text-center text-sm p-3 border-t border-gray-700">
          © 2026 Radio Web App — Created by 
          <span className="text-cyan-400"> ImamSyah</span>
        </footer>

      </div>

    </div>
  )
}