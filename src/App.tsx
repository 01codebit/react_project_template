import './App.css'

import MapGL from './components/Map'
import { CardDemo } from './components/CardDemo'
import GetRequestDemo from './components/GetRequestDemo'
import { Toaster } from "@/components/ui/toast"
import ToastDemo from './components/ToastDemo'

function App() {
  return (
    <>
      <MapGL />
      <div id="UI_Layer" className="absolute top-0 left-0 h-full w-full pointer-events-none">
        <div className="absolute top-0 left-0 h-full w-[12rem] bg-yellow-500/50 flex items-center">
          <span className="text-center w-full">LEFTDASHBOARD</span>
        </div>
        <div className="absolute top-0 right-0 h-full w-[12rem] bg-pink-500/50 flex items-center backdrop-blur-xs backdrop-grayscale">
          <span className="text-center w-full">RIGHTDASHBOARD</span>
        </div>
        <div className="absolute bottom-0 w-full h-[4rem] bg-blue-900/50 flex items-center">
          <span className="text-center w-full">BOTTOMBAR</span>
        </div>
        <div className="absolute top-0 w-full h-[4rem] bg-blue-900/50 flex items-center">
          <span className="text-center w-full">TOPBAR</span>
        </div>
      </div>
      <div id="Panels_Layer"  className="absolute top-0 left-0 h-full w-full pointer-events-none">
        <CardDemo />
        <GetRequestDemo />
        <ToastDemo />
      </div>
        <Toaster />
    </>
  )
}

export default App