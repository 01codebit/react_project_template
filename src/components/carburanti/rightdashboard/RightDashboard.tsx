import TopList from "./TopList";

export default function RightDashboard() {
    return (
        <>
            <div className="absolute top-0 right-0 h-full w-[12rem] bg-pink-500/50 flex items-center backdrop-blur-xs backdrop-grayscale">
                <span className="text-center w-full">RIGHTDASHBOARD</span>
            </div>
            <TopList />
        </>
    )
}