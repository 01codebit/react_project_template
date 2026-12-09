import './App.css'

import MapGL from './components/Map'
import UILayer from './components/layers/UILayer'
import PanelsLayer from './components/layers/PanelsLayer'
import { useState, useEffect } from 'react'
import axios from 'axios'
import type { Impianto } from './components/carburanti/model/Impianto'

const markersEndpoint = 'http://localhost:8080/v1/anagrafica/impianti.json';

function App() {

	let [markers, setMarkers] = useState<Impianto[]>([]);

	useEffect(() => {
		axios.get(markersEndpoint)
            .then(response => {
                console.log(response.data.response[0]);
                setMarkers(response.data.response[0]);
            })
            .catch(error => {
                console.error('Error fetching markers:', error);
            });

	}, []);

	return (
		<>
			<MapGL markers={markers} />
			<UILayer />
			<PanelsLayer />
		</>
	)
}

export default App