"use client"
import { useState } from "react";


export default function DateTime() {

  const [time, setTime] = useState(new Date());
  setInterval(function () {setTime(new Date())}, 1000);

  return (
    <div className="place-self-center grid grid-cols-2 gap-4 border-2 border-gray-300 rounded-lg px-4 py-1 bg-gray-100/80">
      <div className="grid grid-rows-2 gap-0 content-center">
        <span className="text-xl font-bold font-sans text-right pt-[4px] text-gray-700">{("0" + time.getHours()).slice(-2) + ":" + ("0" + time.getMinutes()).slice(-2)}</span>
        <span className="text-right text-xs text-gray-700">{time.toLocaleDateString('it-IT')}</span>
      </div>
      <div className="grid grid-rows-2 gap-0">
        <span className="text-xl font-bold font-sans text-left pt-[4px] text-blue-500">MAGGIO</span>
        <span className="text-left text-xs text-left">mese selezionato</span>
      </div>
    </div>
  )
}
