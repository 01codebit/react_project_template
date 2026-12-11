import { useRef, useEffect, useState } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css';
import useSupercluster from 'use-supercluster';
import axios from 'axios'
import type { Impianto } from './carburanti/model/Impianto';
import type { FeatureCollection } from 'geojson';

const markersEndpoint = 'http://localhost:8080/v1/anagrafica/impianti.json';

function MapGL() {
	
	const mapRef = useRef<mapboxgl.Map>(null!);
	const mapContainerRef = useRef<HTMLDivElement | null>(null)

	const startingZoom = 6;

	let [markers, setMarkers] = useState<Impianto[]>([]);

	let markersList: mapboxgl.Marker[] = [];

	useEffect(() => {

		axios.get(markersEndpoint)
			.then(response => {
				
				let marks = markers;
				// for (const element of response.data.response) {
				// 	let x = element as Impianto;
				// 	marks.push(x);
				// }

				response.data.response.map((element: Impianto) => marks.push(element as Impianto));

				setMarkers(marks);

				console.log("[Map] Markers data: ", marks.length);
				console.log("[Map] Markers status: ", markers.length);


				if (markers.length > 0) {
					console.log("[Map] Markers data:", markers.length);

					// // create a custom marker element
					// const el = document.createElement('div');
					// // add a class or style to the element
					// el.className = 'custom-marker';
					// el.style.backgroundImage = 'url(path/to/marker.png)';
					// el.style.width = '32px';
					// el.style.height = '32px';
					// el.style.cursor = 'pointer';
					// el.style.visibility = 'none';


					// if (markers.length > 0 && mapRef.current) {
					// 	markers.forEach(markerData => {
					// 		const marker = new mapboxgl.Marker({
					// 			//element: el
					// 			color: '#ff0000'
					// 		})
					// 			.setLngLat([markerData.Coordinate.coordinates[0], markerData.Coordinate.coordinates[1]])
					// 			.addTo(mapRef.current);

					// 		marker.getElement().style.display = 'none';
					// 		markersList.push(marker);
					// 	});
					// }

					let features = markers.map(marker => ({
						type: "Feature",
						properties: { 'title': marker.Nome },
						geometry: {
							type: "Point",
							coordinates: [
								marker.Coordinate.coordinates[0],
								marker.Coordinate.coordinates[1]
							]
						}
					}));

					const myGeojsonData = {
						type: 'FeatureCollection',
						features: features
					};

					console.log("[Map] myGeojsonData: " + JSON.stringify(myGeojsonData));

					// const bb = mapRef.current
					// 	.getBounds()
					// 	.toArray()
					// 	.flat();

					// const { clusters, supercluster } = useSupercluster({
					// 	points: features,
					// 	bounds: [
					// 		bb[0], bb[1], bb[2], bb[3]
					// 	],
					// 	zoom: startingZoom,
					// 	options: { radius: 75, maxZoom: 20 }
					// });

					// console.log("[Map] GeoJSON Data: ", myGeojsonData);
					// setGeoJsonData(myGeojsonData);


					mapRef.current?.on('load', function () {

						console.log("[Map] Adding source and layers to the map...");

						if (mapRef.current?.getSource('my-pointdata-source')) {
							mapRef.current?.removeLayer('circle-layer');
							mapRef.current?.removeLayer('symbol-layer');
							mapRef.current?.removeSource('my-pointdata-source');
						}
						mapRef.current?.addSource('my-pointdata-source', {
							'type': 'geojson',
							'data': myGeojsonData as FeatureCollection
						});

						// add a circle layer
						mapRef.current?.addLayer({
							'id': 'circle-layer',
							'type': 'circle',
							'source': 'my-pointdata-source',
							'paint': {
								'circle-radius': 3,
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


					mapRef.current.on('zoom', function () {
						updateMarkerVisibility();
					});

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
			zoom: startingZoom, // starting zoom
			pitch: 50,
			// style: 'mapbox://styles/mapbox/standard-satellite',
			style: 'mapbox://styles/mapbox/standard',
			config: {
				basemap: {
					font: "Roboto Mono"
				}
			}
		});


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

		return () => {
      		mapRef.current?.remove()
    	}
	}, []);

	// const marker = new mapboxgl.Marker({
	// 	color: "#FF0000",
	// })
	// 	.setLngLat([12.5, 42.00])
	// 	.addTo(mapRef.current!);

    // 	return () => {
    //   		mapRef.current?.remove()
    // 	}
	// }, [])

	function updateMarkerVisibility() {
		const zoom = mapRef.current.getZoom();
		console.log("[Map] zoom: " + zoom)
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
