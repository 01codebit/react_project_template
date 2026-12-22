import type { Erogatore } from '../model/Erogatore';


export default function TopListItem({erogatore}: Readonly<{erogatore: Erogatore}>) {

    function gotoPoi(id:number) {
        console.log("[TopList] goto impianto: " + id);
    }

    let tipoImp = 'Altro';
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
            <div className="w-full text-xs font-bold font-sans text-gray-700 px-5 mb-2 bg-sky-500 border-1 border-black">
                <div>{erogatore.IdErogatore} - {erogatore.IdImpianto}</div>
                <div>{erogatore.Bandiera}</div>
                <div>{erogatore.Comune} ({erogatore.SiglaProvincia})</div>
                <div>{erogatore.IsSelf ? 'Self' : 'Servito'}</div>
                <div>{erogatore.TipoCarburante==0 ? 'Benzina' : 'Gasolio'}</div>
                <div>{tipoImp}</div>

            </div>
        </div>
    )
}