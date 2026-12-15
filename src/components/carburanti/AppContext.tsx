import { createContext, useCallback, useMemo, useState, type ReactNode } from 'react';
import type { ImpiantoMarker } from './model/ImpiantoMarker';

// export interface SelectedImpiantoContext {
// 	currentSelectedImpianto: ImpiantoMarker | null;
// 	onSelectImpianto: (target: ImpiantoMarker) => void;
// }

export const SelectedImpianto = createContext<{
	currentSelectedImpianto: ImpiantoMarker | null;
	onSelectImpianto: (target: ImpiantoMarker | null) => void;
} | null>(null);

export function AppContext({ children }: { children: ReactNode }) {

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
			{children}
		</SelectedImpianto>
	)
}
