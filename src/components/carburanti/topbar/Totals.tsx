import { useEffect, useState } from 'react'
import axios from 'axios'

const endpoint = 'http://localhost:8080/v1/aggregati/comunale/count/impianti.json';

class ImpiantiStats {
  Totali!: number;
  TotaliAlarmed!: number;
  AlarmedUp!: number;
  AlarmedDown!: number;
  AltroTotali!: number;
  AltroAlarmed!: number
  AutostradaliTotali!: number;
  AutostradaliAlarmed!: number;
  StradeStataliTotali!: number
  StradeStataliAlarmed!: number;
  MeseAnnoVendita!: number;
}

export default function Totals() {

    const [totals, setTotals] = useState<ImpiantiStats | null>(null);

    useEffect(() => {
        axios.get(endpoint)
            .then(response => {
                console.log(response.data.response[0]);
                setTotals(response.data.response[0]);
            })
            .catch(error => {
                console.error('Error fetching totals:', error);
            });
    }, []);

    return (
        <div className="place-self-start grid grid-cols-1 gap-4 border-1 border-gray-300 rounded-lg px-4 py-1 bg-gray-100 ml-4 mt-4">
          <div className="grid grid-rows-3 grid-cols-2 gap-1 content-center">
            <span className="text-xs font-bold font-sans text-gray-700">IMPIANTI</span>
            <span className="text-left text-xs text-red-600 font-bold">{totals?.TotaliAlarmed}</span>
            <span className="text-left text-xs text-black">{totals?.Totali}</span>
          <div className="flex gap-2 content-center">
              <div className="w-2 h-2 border-red-600 
                        border-r-2 border-b-2 transform 
                        rotate-45">
              </div>
              <div className="text-left text-xs text-red-600">{totals?.AlarmedDown}</div>
              <div className="w-2 h-2 border-red-600 
                        border-r-2 border-b-2 transform 
                        rotate-225 border-green-600
                        translate-y-1">
              </div>
            <div className="text-left text-xs text-red-600">{totals?.AlarmedUp}</div>
            </div>
          </div>
        </div>
    )
}