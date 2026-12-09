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
        <div className="flex flex-col gap-1 my-1 p-2 border-1 border-gray-300 rounded-lg bg-gray-100 dark:bg-blue-900 rounded-mdhover:bg-gray-100 dark:hover:bg-neutral-800 cursor-pointer">
            <div>{name || "FILTER"}</div>
            <div className="mx-1 flex flex-col gap-1">
                {values?.map((value, index) => (
                    <Button key={value}  className={`pointer-events-auto grid grid-cols-2 gap-10 ${active[index] ? "bg-blue-500/50 dark:bg-blue-900/50 hover:bg-blue-500/70 dark:hover:bg-blue-900/70" : "bg-gray-500/50 dark:bg-gray-900/50 hover:bg-gray-500/70 dark:hover:bg-gray-900/70"} rounded-md`} onClick={() => handleFilterClick(index)}>
                    <div className="pl-2 py-2 text-xs text-neutral-600 dark:text-neutral-400 text-left">
                        {value}
                    </div>
                    <div className="pr-2 py-2 text-xs text-neutral-600 dark:text-neutral-400 font-bold text-right">
                        {totals?.[index] || 0}
                    </div>
                    </Button>
                ))}
            </div>
        </div>
    )
}
