import TimeLine from './TimeLine';

export default function BottomBar() {
    return (
        <div className="absolute bottom-0 w-full h-[4rem] bg-blue-900/50 grid grid-cols-3 gap-4">
            <div> </div>
            <TimeLine />
            <div> </div>
        </div>
    )
}