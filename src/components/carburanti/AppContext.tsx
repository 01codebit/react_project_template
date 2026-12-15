import { createContext, useCallback, useMemo, useState } from 'react';
import type { ImpiantoMarker } from './model/ImpiantoMarker';

// export interface SelectedImpiantoContext {
// 	currentSelectedImpianto: ImpiantoMarker | null;
// 	onSelectImpianto: (target: ImpiantoMarker) => void;
// }

export const SelectedImpianto = createContext<{
	currentSelectedImpianto: ImpiantoMarker | null;
	onSelectImpianto: (target: ImpiantoMarker | null) => void;
} | null>(null);

export function AppContext() {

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
		<SelectedImpianto value={selectedImpiantoContext} />
	)
}
