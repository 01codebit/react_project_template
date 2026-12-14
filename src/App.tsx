import './App.css'

import MapGL from './components/Map'
import UILayer from './components/carburanti/layers/UILayer'
import PanelsLayer from './components/carburanti/layers/PanelsLayer'

function App() {

	return (
		<>
			<MapGL />
			<UILayer />
			<PanelsLayer />
		</>
	)
}

export default App