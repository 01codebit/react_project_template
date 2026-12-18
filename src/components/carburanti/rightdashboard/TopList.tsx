import { useEffect, useState } from 'react'
import type { TopErogatori } from '../model/TopErogatori';
import { getDataList } from '../service/Utils';
import { Button } from '@/components/ui/button';
import TopListItem from './TopListItem';

const endpoint = 'http://localhost:8080/v1/aggregati/comunale/erogatori/top.json';

export default function TopList() {

    const [topErogatori, setTopErogatori] = useState<TopErogatori[] | null>([]);

    useEffect(() => {
        async function callLoad() {
            console.log("[AppContext] initialization...");

            let terog: TopErogatori[] = [];
            terog = await getDataList<TopErogatori>(endpoint);
            setTopErogatori(terog);
            console.log("[TopList] topErogatori: " + JSON.stringify(terog));
        }

        callLoad()
            .then((x) => console.log("Then: " + x))
            .catch(e => console.log("Catch error: " + e));
    }, []);

    function gotoPoi(id:number) {
        console.log("[TopList] goto impianto: " + id);
    }

    return (
        <div className="h-[300px] overflow-y-auto w-[90%] pointer-events-auto cursor-pointer scroll-smooth border-1 border-black">
			{topErogatori?.map((t) => (
				<div key={t._id} className="mb-2 w-full text-xs font-bold font-sans text-gray-700 px-5 mb-2 bg-sky-500">{t.MeseAnno} - {t.FasciaAllarme}
                {t.Erogatori?.map((e) => (
                    <TopListItem key={e._id} erogatore={e} />
                ))}
                </div>
            ))}
        </div>
    )
}