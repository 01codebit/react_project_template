import { useContext, useEffect, useState } from 'react'
import type { TopErogatori } from '../model/TopErogatori';
import { postDataList } from '../service/Utils';
import TopListItem from './TopListItem';
import { ContextData, SelectedFascia } from '../context/AppContext';

const endpoint = 'http://localhost:8080/v1/aggregati/comunale/erogatori/top';

export default function TopList({ fascia }: Readonly<{ fascia?: number; }>) {

	const [topErogatori, setTopErogatori] = useState<TopErogatori[] | null>([]);

	const contextData = useContext(ContextData);
	const selectedFascia = useContext(SelectedFascia);

	useEffect(() => {

		async function callLoad() {
			console.log("[AppContext] initialization...");

			if (contextData == null) return;

			const data = {
				"offset": 0,
				"limit": 0,
				"query": {
					"meseVendita": {
						"operator": "in",
						"value": [
							contextData.currentMonth
						]
					},
					"annoVendita": {
						"operator": "in",
						"value": [
							contextData.currentYear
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
					},
					"ggNoData": {
						"operator": "in",
						"value": [
							0,
							1,
							2
						]
					}
				}
			};

			let terog: TopErogatori[] = [];
			terog = await postDataList<TopErogatori>(endpoint, data);
			setTopErogatori(terog);
			// console.log("[TopList] topErogatori: " + JSON.stringify(terog));
		}

		callLoad().catch(e => console.log("Catch error: " + e));
	}, [contextData]);

	return (
		<div className="h-[60vh] overflow-y-auto w-[90%] pointer-events-auto cursor-pointer scroll-smooth border-1 border-gray-900 bg-gradient-to-b from-gray-700/90 to-gray-900/90">
			{topErogatori?.map((t) => (
				<div key={t._id} className="px-2 m-0 w-full bg-gradient-to-b from-gray-700/90 to-gray-900/90">
					{/* <div className="py-2 text-xs font-bold font-sans text-gray-300">{t.MeseAnno} - {t.FasciaAllarme}</div> */}
					{t.FasciaAllarme == fascia && t.Erogatori?.map((e) => (
						<TopListItem key={e._id} erogatore={e} fascia={fascia} />
					))}
				</div>
			))}
		</div>
    )
}