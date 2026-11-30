import TopBar from '../carburanti/topbar/TopBar'
import BottomBar from '../carburanti/bottombar/BottomBar'
import RightDashboard from '../carburanti/rightdashboard/RightDashboard'
import LeftDashboard from '../carburanti/leftdashboard/LeftDashboard'

export default function UILayer() {
    return (
        <div id="UI_Layer" className="absolute top-0 left-0 h-full w-full pointer-events-none">
            <LeftDashboard />
            <RightDashboard />
            <BottomBar />
            <TopBar />
        </div>
    )
}