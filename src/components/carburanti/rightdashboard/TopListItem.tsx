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
        <div onClick={() => gotoPoi(erogatore.IdImpianto)}>
            <div className="w-full text-xs font-bold font-sans text-gray-500 px-3 py-2 my-2 bg-gradient-to-b from-gray-700/90 to-gray-900/90 border-1 border-black">
                <div>{erogatore.IdErogatore} - {erogatore.Bandiera}</div>
                <div>{erogatore.Comune} ({erogatore.SiglaProvincia})</div>
				<div className="flex flex-row gap-1">
					<div>{erogatore.IdImpianto}</div>
					<div>{erogatore.IsSelf ? 'Self' : 'Servito'}</div>
					<div>{erogatore.TipoCarburante == 0 ? 'Benzina' : 'Gasolio'}</div>
				</div>
					<div className="text-red-500">{ fascia==2 ? '+' + Math.floor(erogatore.PercMax) : Math.floor(erogatore.PercMin)}%</div>
				{/* <div>{tipoImp}</div> */}
            </div>
        </div>
    )
}