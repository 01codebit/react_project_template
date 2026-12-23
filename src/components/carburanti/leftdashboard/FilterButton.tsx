import { Button } from "@base-ui/react/button";
import { useState } from "react";

export default function FilterButton({name, values, totals}: Readonly<{name?: string; values?: string[]; totals?: number[] }>) {
    
    const [active, setActive] = useState(new Array(values?.length || 0).fill(true));

    function handleFilterClick(index: number) {
        const newActive = [...active];
        newActive[index] = !newActive[index];
        setActive(newActive);
    }

    return (
        <div className="flex flex-col gap-1 my-1 p-2 border-1 border-gray-900 rounded-xs bg-gradient-to-b from-gray-700/90 to-gray-900/90 rounded-mdhover:bg-gray-100 cursor-pointer">
            <div className="mx-1 font-features-['smcp'] font-bold text-sm text-gray-500">{name?.toUpperCase() || "FILTER"}</div>
            <div className="mx-1 flex flex-col gap-1">
                {values?.map((value, index) => (
                    <Button key={value}  className={`pointer-events-auto grid grid-cols-2 gap-10 ${active[index] ? "border-l-6 border-l-gray-400 bg-gray-600 hover:bg-gray-700" : "border-l-6 border-l-transparent bg-gray-700 hover:bg-gray-800"} rounded-xs`} onClick={() => handleFilterClick(index)}>
                    <div className="pl-2 py-2 text-xs text-black text-left">
                        {value}
                    </div>
                    <div className="pr-2 py-2 text-xs text-black font-bold text-right">
                        {totals?.[index] || 0}
                    </div>
                    </Button>
                ))}
            </div>
        </div>
    )
}
