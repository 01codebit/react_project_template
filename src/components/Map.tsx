import { useRef, useEffect, useState } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css';
import axios from 'axios'
import type { Impianto } from './carburanti/model/Impianto';

// import L from 'leaflet';

const markersEndpoint = 'http://localhost:8080/v1/anagrafica/impianti.json';

function MapGL() {
	
	const mapRef = useRef<mapboxgl.Map>(null!);
	const mapContainerRef = useRef<HTMLDivElement | null>(null)

	let [markers, setMarkers] = useState<Impianto[]>([]);
	let [geoJsonData, setGeoJsonData] = useState<{ type: string; features: any[] } | null>(null);

	let markersList: mapboxgl.Marker[] = [];

	useEffect(() => {

		axios.get(markersEndpoint)
			.then(response => {
				
				let marks = markers;
				for (const element of response.data.response) {
					let x = element as Impianto;
					marks.push(x);
				}
				setMarkers(marks);

				console.log("[Map] Markers data: ", marks.length);
				console.log("[Map] Markers status: ", markers.length);


				if (markers.length > 0) {
					console.log("[Map] Markers data:", markers.length);

					// create a custom marker element
					const el = document.createElement('div');
					// add a class or style to the element
					el.className = 'custom-marker';
					el.style.backgroundImage = 'url(path/to/marker.png)';
					el.style.width = '32px';
					el.style.height = '32px';
					el.style.cursor = 'pointer';
					el.style.visibility = 'none';


					if (markers.length > 0 && mapRef.current) {
						markers.forEach(markerData => {
							const marker = new mapboxgl.Marker({
								//element: el
								color: '#ff0000'
							})
								.setLngLat([markerData.Coordinate.coordinates[0], markerData.Coordinate.coordinates[1]])
								.addTo(mapRef.current);

							marker.getElement().style.display = 'none';
							markersList.push(marker);
						});
					}




					// let features: any[] = [];
					// for (const element of markers) {
					// 	const markerData = element;
					// 	features.push({
					// 		'type': 'Feature',
					// 		'geometry': {
					// 			'type': 'Point',
					// 			'coordinates': [markerData.Coordinate.coordinates[1], markerData.Coordinate.coordinates[0]]
					// 		},
					// 		'properties': {
					// 			'title': markerData.Nome
					// 		}
					// 	});
					// }

					// const myGeojsonData = {
					// 	'type': 'FeatureCollection',
					// 	'features': features
					// };
					// console.log("[Map] GeoJSON Data: ", myGeojsonData);
					// setGeoJsonData(myGeojsonData);
				}
				else
					console.log("[Map] No markers data available.");

			})
			.catch(error => {
				console.error('Error fetching markers:', error);
			});

		mapRef.current = new mapboxgl.Map({
			accessToken: import.meta.env.VITE_MAPBOX_TOKEN,
			container: mapContainerRef.current!,
			center: [12.5, 42.00], // starting position [lng, lat]. Note that lat must be set between -90 and 90
			zoom: 6, // starting zoom
			pitch: 50,
			// style: 'mapbox://styles/mapbox/standard-satellite',
			style: 'mapbox://styles/mapbox/standard',
			config: {
				basemap: {
					font: "Roboto Mono"
				}
			}
		});

		// mapRef.current = L.map('map').setView([12.5, 42.00], 6);




		mapRef.current.on('zoom', updateMarkerVisibility);
		updateMarkerVisibility();

		return () => {
      		mapRef.current?.remove()
    	}
	}, []);

	mapRef.current?.on('style.load', function () {

		console.log("[Map] Adding source and layers to the map...");

		mapRef.current?.addSource('my-pointdata-source', {
			'type': 'geojson',
			'data': geoJsonData
		});

		// add a circle layer
		mapRef.current?.addLayer({
			'id': 'circle-layer',
			'type': 'circle',
			'source': 'my-pointdata-source',
			'paint': {
				'circle-radius': 6,
				'circle-color': '#007cbf'
			}
		});

		// add a symbol layer
		mapRef.current?.addLayer({
			'id': 'symbol-layer',
			'type': 'symbol',
			'source': 'my-pointdata-source',
			'layout': {
				'icon-image': 'my-icon',
				'icon-size': 1.5
			}
		});
	});

	// const marker = new mapboxgl.Marker({
	// 	color: "#FF0000",
	// })
	// 	.setLngLat([12.5, 42.00])
	// 	.addTo(mapRef.current!);

	// Terrain ----------------------------------------------------------------------------
	if (mapRef.current) {
		mapRef.current.on('style.load', () => {
			mapRef.current.addSource('mapbox-dem', {
				type: 'raster-dem',
				url: 'mapbox://mapbox.mapbox-terrain-dem-v1',
				tileSize: 512,
				maxzoom: 14
			});
			mapRef.current.setTerrain({ source: 'mapbox-dem', exaggeration: 1.5 });
		});
	}
    // ------------------------------------------------------------------------------------

    // 	return () => {
    //   		mapRef.current?.remove()
    // 	}
	// }, [])

	function updateMarkerVisibility() {
		const zoom = mapRef.current.getZoom();
		console.log("PORCODDIO zoom: " + zoom)
		const visible = zoom >= 12; // Show at zoom 12 and closer

		console.log(markersList.length);
		markersList.forEach(marker => {
			marker.getElement().style.display = visible ? '' : 'none';
		});
	}


	return (<div id='map-container' ref={mapContainerRef} />)
}

export default MapGL


function ConvertDataToGeoJSON(markers: Impianto[]) {
	let features: any[] = [];
	for (const element of markers) {
		const markerData = element;
		features.push({
			'type': 'Feature',
			'geometry': {
				'type': 'Point',
				'coordinates': [markerData.Coordinate.coordinates[0], markerData.Coordinate.coordinates[1]]
			},
			'properties': {
				'title': markerData.Nome
			}
		});
	}

	const myGeojsonData = {
		'type': 'FeatureCollection',
		'features': features
	};

	return myGeojsonData;
}
