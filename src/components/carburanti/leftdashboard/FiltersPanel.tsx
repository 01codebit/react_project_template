import { useEffect, useState } from 'react'
import axios from 'axios'
import { ImpiantiStats } from '../model/ImpiantiStats'
import { ErogatoriStats } from '../model/ErogatoriStats'

import FilterButton from "./FilterButton";

const erogatoriEndpoint = 'http://localhost:8080/v1/aggregati/comunale/count/erogatori.json';
const impiantiEndpoint = 'http://localhost:8080/v1/aggregati/comunale/count/impianti.json';

export default function FiltersPanel() {

    const [totals, setTotals] = useState<ImpiantiStats | null>(null);
    const [erogatoriStats, setErogatoriStats] = useState<ErogatoriStats | null>(null);
    
    useEffect(() => {
        axios.get(impiantiEndpoint)
            .then(response => {
                console.log(response.data.response[0]);
                setTotals(response.data.response[0]);
            })
            .catch(error => {
                console.error('Error fetching totals:', error);
            });

        axios.get(erogatoriEndpoint)
            .then(response => {
                console.log(response.data.response[0]);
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
