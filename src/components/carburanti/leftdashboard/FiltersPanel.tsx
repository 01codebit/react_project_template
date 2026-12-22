import { useEffect, useState } from 'react'
import axios from 'axios'
import { ImpiantiStats } from '../model/ImpiantiStats'
import { ErogatoriStats } from '../model/ErogatoriStats'

import FilterButton from "./FilterButton";

const erogatoriEndpoint = 'http://localhost:8080/v1/aggregati/comunale/count/erogatori';
const impiantiEndpoint = 'http://localhost:8080/v1/aggregati/comunale/count/impianti';

export default function FiltersPanel() {

    const [totals, setTotals] = useState<ImpiantiStats | null>(null);
    const [erogatoriStats, setErogatoriStats] = useState<ErogatoriStats | null>(null);
    
    useEffect(() => {
		axios.post(impiantiEndpoint,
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

		axios.post(erogatoriEndpoint,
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
                setErogatoriStats(response.data.response[0]);
            })
            .catch(error => {
                console.error('Error fetching totals:', error);
            });
    }, []);


    return (
        <div className="ml-4 w-full grid grid-cols-1 gap-2 items-center justify-center">
            <FilterButton name="Servizio" values={["Servito", "Self"]} totals={[erogatoriStats?.ServitoTotali ?? 0, erogatoriStats?.SelfTotali ?? 0]} />
            <FilterButton name="Carburante" values={["Benzina", "Diesel"]} totals={[erogatoriStats?.BenzinaTotali ?? 0, erogatoriStats?.GasolioTotali ?? 0]} />
            <FilterButton name="Copertura" values={["Autostrade", "Statali", "Altro"]} 
                totals={[totals?.AutostradaliTotali ?? 0, totals?.StradeStataliTotali ?? 0, totals?.AltroTotali ?? 0]} />
        </div>
    )
}
