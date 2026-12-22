import { useEffect, useState } from 'react'
import axios from 'axios'
import { ImpiantiStats } from '../model/ImpiantiStats'

const endpoint = 'http://localhost:8080/v1/aggregati/comunale/count/impianti';

export default function Totals() {

    const [totals, setTotals] = useState<ImpiantiStats | null>(null);

    useEffect(() => {
		axios.post(endpoint, 
			{
				"offset": 0,
				"limit": 0,
				"query": {
					"meseVendita": {
						"operator": "in",
						"value": [
							1
						]
					},
					"annoVendita": {
						"operator": "in",
						"value": [
							2026
						]
					},
					"isSelf": {
						"operator": "in",
						"value": [
							0,
							1
						]
					},
					"tipoCarburante": {
						"operator": "in",
						"value": [
							0,
							1
						]
					},
					"codiceTipoImpianto": {
						"operator": "in",
						"value": [
							0,
							1,
							2
						]
					},
					"fascia": {
						"operator": "in",
						"value": [
							1,
							2
						]
					},
					"prezzo": {
						"operator": "gte_range_lte",
						"value": [
							0.5,
							2.5
						]
					},
					"sogliaInf": {
						"operator": "lt",
						"value": -25
					},
					"sogliaSup": {
						"operator": "gt",
						"value": 25
					}
				}
			}			
		)
            .then(response => {
                setTotals(response.data.response[0]);
            })
            .catch(error => {
                console.error('Error fetching totals:', error);
            });
    }, []);

    return (
        <div className="place-self-start grid grid-cols-1 gap-4 border-1 border-gray-900 rounded-xs px-4 py-1 ml-4 mt-4 bg-gradient-to-b from-gray-700/90 to-gray-900/90">
          	<div className="grid grid-rows-2 grid-cols-2 gap-1 content-center">
				<span className="text-md font-bold font-sans text-black">IMPIANTI</span>
            	<span className="m-1 text-left text-xs text-red-600 font-bold">{totals?.TotaliAlarmed}</span>
            	<span className="text-left text-md text-black">{totals?.Totali}</span>
				<div className="m-1 flex gap-2 content-center">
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