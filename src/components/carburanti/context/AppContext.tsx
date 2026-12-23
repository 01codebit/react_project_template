import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { getData, getDataList } from '../rest_client/Utils';

import type Impianto from '../model/Impianto';
import type PeriodoValidita from '../model/PeriodoValidita';
import type ContextDataContainer from './ContextDataContainer';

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

export const ContextData = createContext<ContextDataContainer | null>(null);

export function AppContext({ children }: Readonly<{ children: ReactNode }>) {

	const [currentSelectedImpianto, setCurrentSelectedImpianto] = useState<string | null>(null);

	const onSelectImpianto = useCallback((target: string | null) => {
		setCurrentSelectedImpianto(target);
	}, []);

	const [contextData, setContextData] = useState<ContextDataContainer | null>(null);

	const selectedImpiantoContext = useMemo(() => ({
			currentId: currentSelectedImpianto,
			onSelect: onSelectImpianto
		}),
		[currentSelectedImpianto, onSelectImpianto]
	);

	const contextDataCache = useMemo(() => (
			contextData
		),
		[contextData]
	);

	useEffect(() => {
		async function callLoad() {
			console.log("[AppContext] initialization...");

			let impianti: Impianto[] = [];
			impianti = await getDataList<Impianto>(impiantiEndpoint);
			// console.log("[AppContext] impianti: " + JSON.stringify(impianti));

			let periodoValidita: PeriodoValidita;
			periodoValidita = await getData<PeriodoValidita>(timespanEndpoint);
			console.log("[AppContext] periodo validità: start: " + periodoValidita.AnnoMeseStart + ", end: " + periodoValidita.AnnoMeseEnd);

			let end = periodoValidita.AnnoMeseEnd.toString();
			let year = Number.parseInt(end.slice(0, 4));
			let month = Number.parseInt(end.slice(4, 6));
			console.log("[AppContext] month: " + month + ", year: " + year);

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
			<SelectedImpianto value={selectedImpiantoContext}>
				{children}
			</SelectedImpianto>
		</ContextData>
	)
}