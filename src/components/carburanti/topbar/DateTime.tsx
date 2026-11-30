"use client"

export default function DateTime() {
  return (
    <div className="place-self-center grid grid-cols-2 gap-4 bg-blue-300">
      <div className="grid grid-rows-1 gap-0 content-center">
        <span className="text-xl font-bold font-sans text-right pt-[4px] text-gray-700">15:40</span>
        <span className="text-right">30 nov 2026</span>
      </div>
      <div className="grid grid-rows-1 gap-0">
        <span className="text-xl font-bold font-sans text-left pt-[4px]">MAGGIO</span>
        <span className="text-left text-xs border pb-3">mese selezionato</span>
      </div>
    </div>
  )
}
