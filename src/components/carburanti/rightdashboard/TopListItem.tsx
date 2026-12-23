import { useContext } from 'react';
import type { Erogatore } from '../model/Erogatore';
import { SelectedImpianto } from "../context/AppContext";

export default function TopListItem({ erogatore, fascia }: Readonly<{ erogatore: Erogatore, fascia: number}>) {

	const selectedImpianto = useContext(SelectedImpianto);
	
    function gotoPoi(id:number) {
		console.log("[TopList] goto impianto: " + id);

		if(id) selectedImpianto?.onSelect('' + id);
    }

    let tipoImp;
    if( erogatore.TipoImpianto == 0)
        tipoImp = 'Altro';
    else if( erogatore.TipoImpianto == 1)
        tipoImp = 'Strada statale';
    else if(erogatore.TipoImpianto == 2)
        tipoImp = 'Autostradale';
    else 
        tipoImp = 'Sconosciuto';


    return (
        <button
            type="button"
            onClick={() => gotoPoi(erogatore.IdImpianto)}
            className="w-full text-left text-xs font-bold font-sans text-gray-500 px-3 py-2 my-2 bg-gradient-to-b from-gray-700/90 to-gray-900/90 border-1 border-black"
        >
            <span className="block">{erogatore.IdErogatore} - {erogatore.Bandiera}</span>
            <span className="block">{erogatore.Comune} ({erogatore.SiglaProvincia})</span>
			<span className="flex flex-row gap-1">
				<span>{erogatore.IdImpianto}</span>
				<span>{erogatore.IsSelf ? 'Self' : 'Servito'}</span>
				<span>{erogatore.TipoCarburante == 0 ? 'Benzina' : 'Gasolio'}</span>
			</span>
			<span className="block text-red-500">{ fascia==2 ? '+' + Math.floor(erogatore.PercMax) : Math.floor(erogatore.PercMin)}%</span>
			{/* <span>{tipoImp}</span> */}
        </button>
    )
}