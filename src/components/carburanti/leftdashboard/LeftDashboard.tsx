import FiltersPanel from "./FiltersPanel";

export default function LeftDashboard() {
    return (
        <div className="absolute top-0 left-0 h-full w-[12rem] flex items-center border-3 border-red-300">
            <FiltersPanel />
        </div>
    )
}
