import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { getData, getDataList } from '../rest_client/Utils';

import type Impianto from '../model/Impianto';
import type PeriodoValidita from '../model/PeriodoValidita';
import type ContextDataContainer from './ContextDataContainer';
import { postDataList } from '../service/Utils';

// export interface SelectedImpiantoContext {
// 	currentSelectedImpianto: ImpiantoMarker | null;
// 	onSelectImpianto: (target: ImpiantoMarker) => void;
// }

const impiantiEndpoint = 'http://localhost:8080/v1/anagrafica/impianti';
const timespanEndpoint = 'http://localhost:8080/v1/anagrafica/timespan'

export const SelectedImpianto = createContext<{
	currentId: string | null;
	onSelect: (target: string | null) => void;
} | null>(null);

export const SelectedFascia = createContext<{
	currentValue: number;
	onSelect: (value: number) => void;
} | null>(null);

export const ContextData = createContext<ContextDataContainer | null>(null);

export function AppContext({ children }: Readonly<{ children: ReactNode }>) {

	const [currentSelectedImpianto, setCurrentSelectedImpianto] = useState<string | null>(null);
	const [currentSelectedFascia, setCurrentSelectedFascia] = useState<number>(2);

	const onSelectImpianto = useCallback((target: string | null) => {
		setCurrentSelectedImpianto(target);
	}, []);

	const [contextData, setContextData] = useState<ContextDataContainer | null>(null);

	const selectedImpiantoCache = useMemo(() => ({
			currentId: currentSelectedImpianto,
			onSelect: onSelectImpianto
		}),
		[currentSelectedImpianto, onSelectImpianto]
	);

	const onSelectFascia = useCallback((value: number) => {
		setCurrentSelectedFascia(value);
	}, []);

	const contextDataCache = useMemo(() => (
			contextData
		),
		[contextData]
	);

	const selectedFasciaCache = useMemo(() => ({
			currentValue: currentSelectedFascia,
			onSelect: onSelectFascia
		}),
		[currentSelectedFascia, onSelectFascia]
	);

	useEffect(() => {
		async function callLoad() {
			console.log("[AppContext] initialization...");

			const data = {
				"limit": 0,
				"offset": 0,
				"query": {}
			};

			let impianti: Impianto[] = [];
			impianti = await postDataList<Impianto>(impiantiEndpoint, data);
			// console.log("[AppContext] impianti: " + JSON.stringify(impianti));

			let periodoValidita: PeriodoValidita;
			periodoValidita = await getData<PeriodoValidita>(timespanEndpoint);
			console.log("[AppContext] periodo validità: start: " + periodoValidita.AnnoMeseStart + ", end: " + periodoValidita.AnnoMeseEnd);

			let end = periodoValidita.AnnoMeseEnd.toString();
			let year = Number.parseInt(end.slice(0, 4));
			let month = Number.parseInt(end.slice(4, 6));
			console.log("[AppContext] month: " + month + ", year: " + year);

			console.log("[AppContext] setContextData: impianti: " + impianti.length + ", periodo validità: start: "
				+ periodoValidita.AnnoMeseStart + ", end: " + periodoValidita.AnnoMeseEnd
				+ ", currentMonth: " + month + ", currentYear: " + year);
			setContextData({
				impianti: impianti,
				periodoValidita: periodoValidita,
				currentMonth: month,
				currentYear: year
			})
		}

		callLoad().catch(e => console.log("Catch error: " + e));
	}, []);

	return (
		<ContextData value={contextDataCache}>
			<SelectedFascia value={selectedFasciaCache}>
				<SelectedImpianto value={selectedImpiantoCache}>
					{children}
				</SelectedImpianto>
			</SelectedFascia>
		</ContextData>
	)
}