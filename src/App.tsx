import './App.css'

import MapGL from './components/Map'
import UILayer from './components/carburanti/layers/UILayer'
import PanelsLayer from './components/carburanti/layers/PanelsLayer'
import { createContext, useCallback, useMemo, useState } from 'react';
import type { ImpiantoMarker } from './components/carburanti/model/ImpiantoMarker';

// export interface SelectedImpiantoContext {
// 	currentSelectedImpianto: ImpiantoMarker | null;
// 	onSelectImpianto: (target: ImpiantoMarker) => void;
// }

export const SelectedImpianto = createContext<{
	currentSelectedImpianto: ImpiantoMarker | null;
	onSelectImpianto: (target: ImpiantoMarker | null) => void;
} | null>(null);

function App() {

	const [currentSelectedImpianto, setCurrentSelectedImpianto] = useState<ImpiantoMarker | null>(null);

	const onSelectImpianto = useCallback((target: ImpiantoMarker | null) => {
		setCurrentSelectedImpianto(target);
	}, []);

	const selectedImpiantoContext = useMemo(() => ({
			currentSelectedImpianto,
			onSelectImpianto
		}),
		[currentSelectedImpianto, onSelectImpianto]
	);

	return (
		<SelectedImpianto value={selectedImpiantoContext}>
			<MapGL />
			<UILayer />
			<PanelsLayer />
		</SelectedImpianto>
	)
}

export default App