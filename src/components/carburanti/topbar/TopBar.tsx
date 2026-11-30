import DateTime from '@/components/carburanti/topbar/DateTime'
import Totals from './Totals'
import UserInfo from './UserInfo'

export default function TopBar() {
  return (
    <div className="absolute top-0 w-full h-[4rem] grid grid-cols-3 gap-4">
      <Totals />
      <DateTime />
      <UserInfo />
    </div>
  )
}
