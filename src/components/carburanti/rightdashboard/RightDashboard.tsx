import TopList from "./TopList";

// backdrop-blur-xs backdrop-grayscale

export default function RightDashboard() {
    return (
        <>
            <div className="absolute top-0 right-0 h-full w-[12rem] flex items-center">
                {/* <span className="text-center w-full">RIGHTDASHBOARD</span> */}
            </div>
            <TopList />
        </>
    )
}