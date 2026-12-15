import './App.css'

import MapGL from './components/Map'
import UILayer from './components/carburanti/layers/UILayer'
import PanelsLayer from './components/carburanti/layers/PanelsLayer'
import { AppContext } from './components/carburanti/AppContext'
import { Button } from './components/ui/button'

function App() {
	return (
		<AppContext>
			<MapGL />
			<UILayer />
			<PanelsLayer />
		</AppContext>
	)
}

export default App