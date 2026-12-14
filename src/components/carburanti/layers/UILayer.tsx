import TopBar from '../topbar/TopBar'
import BottomBar from '../bottombar/BottomBar'
import RightDashboard from '../rightdashboard/RightDashboard'
import LeftDashboard from '../leftdashboard/LeftDashboard'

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
