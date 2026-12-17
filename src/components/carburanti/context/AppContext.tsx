import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { ImpiantoMarker } from '../model/ImpiantoMarker';
import axios from 'axios';
import type { Impianto } from '../model/Impianto';
import type { PeriodoValidita } from '../model/PeriodoValidita';

// export interface SelectedImpiantoContext {
// 	currentSelectedImpianto: ImpiantoMarker | null;
// 	onSelectImpianto: (target: ImpiantoMarker) => void;
// }

const markersEndpoint = 'http://localhost:8080/v1/anagrafica/impianti.json';
const timespanEndpoint = 'http://localhost:8080/v1/anagrafica/timespan.json'

export const SelectedImpianto = createContext<{
	currentSelectedImpianto: ImpiantoMarker | null;
	onSelectImpianto: (target: ImpiantoMarker | null) => void;
} | null>(null);

export const ContextData = createContext<ContextDataObject | null>(null);

class ContextDataObject {
	impianti?: Impianto[];
	periodoValidita?: PeriodoValidita;
}

export function AppContext({ children }: Readonly<{ children: ReactNode }>) {

	const [currentSelectedImpianto, setCurrentSelectedImpianto] = useState<ImpiantoMarker | null>(null);

	const onSelectImpianto = useCallback((target: ImpiantoMarker | null) => {
		setCurrentSelectedImpianto(target);
	}, []);

	const [contextData, setContextData] = useState<ContextDataObject | null>(null);

	const selectedImpiantoContext = useMemo(() => ({
			currentSelectedImpianto,
			onSelectImpianto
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
			impianti = await getDataList<Impianto>(markersEndpoint);
			// console.log("[AppContext] impianti: " + JSON.stringify(impianti));

			let periodoValidita: PeriodoValidita;
			periodoValidita = await getData<PeriodoValidita>(timespanEndpoint);
			// console.log("[AppContext] periodo validità: start: " + periodoValidita.AnnoMeseStart + ", end: " + periodoValidita.AnnoMeseEnd);

			setContextData({
				impianti: impianti,
				periodoValidita: periodoValidita
			})
		}

		callLoad()
			.then((x) => console.log("Then: " + x))
			.catch(e => console.log("Catch error: " + e));
	}, []);

	return (
		<ContextData value={contextDataCache}>
			<SelectedImpianto value={selectedImpiantoContext}>
				{children}
			</SelectedImpianto>
		</ContextData>
	)
}

function getDataList<T>(endpoint: string) : Promise<T[]> {
	
	let results: T[] = [];

	return new Promise(resolve => {
		axios.get(endpoint)
			.then(response => {
				response.data.response.map((element: T) => {
					results.push(element);
				});

				console.log('[AppContext] parsed ' + results.length + ' results.');
			})
			.catch(error => {
				console.error('[AppContext] error fetching data from endpoint: \'' + endpoint + '\' - ERROR: ', error);
			})
			.finally(() => {
				resolve(results);
			})
	});
}

function getData<T>(endpoint: string) : Promise<T> {
	
	let result: T;

	return new Promise(resolve => {
		axios.get(endpoint)
			.then(response => {
				response.data.response.map((element: T) => {
					result = element;
				});
			})
			.catch(error => {
				console.error('[AppContext] error fetching data from endpoint: \'' + endpoint + '\' - ERROR: ', error);
			})
			.finally(() => {
				resolve(result);
			})
	});
}