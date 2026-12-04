import FilterButton from "./FilterButton";

export default function FiltersPanel() {
    return (
        <div className="ml-4 w-full grid grid-cols-1 gap-2 items-center justify-center">
            <FilterButton name="Servizio" values={["Servito", "Self"]} totals={[10, 15]} />
            <FilterButton name="Carburante" values={["Benzina", "Diesel"]} totals={[20, 25]} />
            <FilterButton name="Copertura" values={["Autostrade", "Provinciali", "Altro"]} totals={[30, 35, 40]} />
        </div>
    )
}
