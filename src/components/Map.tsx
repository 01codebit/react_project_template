import '@/style/map.css';

import { useRef, useEffect, useState, useContext } from 'react';
import mapboxgl from 'mapbox-gl';
import geojsonValidation from 'geojson-validation';
import 'mapbox-gl/dist/mapbox-gl.css';
import axios from 'axios'
import type { Feature, FeatureCollection, GeoJsonProperties, Geometry } from 'geojson';
import type ImpiantoMarker from './carburanti/model/ImpiantoMarker';
import { ContextData, SelectedImpianto } from './carburanti/context/AppContext';
import { Button } from './ui/button';

//const markersEndpoint = 'http://localhost:8080/v1/anagrafica/impianti';
const markersEndpoint = 'http://localhost:8080/v1/aggregati/comunale/impianti/marker/tuple';

const mapStyles = [
	'mapbox://styles/mapbox/dark-v11',
	'mapbox://styles/mapbox/light-v11',
	'mapbox://styles/mapbox/standard',
];

const textColors = [
	{text: '#ffffff', halo: '#000000'},
	{text: '#000000', halo: '#ffffff'},
	{text: '#000000', halo: '#ffffff'},
];

const circleColors = [
	{normal: '#ffffff', alarmed: '#ff0000'},
	{normal: '#000000', alarmed: '#ff0000'},
	{normal: '#666666', alarmed: '#ff0000'}
];

const appStatus = 'prezzi';

function isValidFeatureCollection(geojsonString: string) {
	try {
		const geojson = JSON.parse(geojsonString);
		return geojsonValidation.isFeatureCollection(geojson);
	} catch (error) {
		console.log("Error parsing GeoJSON string: " + error);
    	return false;
	}
}

function MapGL() {
	
	const mapRef = useRef<mapboxgl.Map>(null!);
	const mapContainerRef = useRef<HTMLDivElement | null>(null)

	const startingZoom = 5.5;
	const focusZoom = 15;
	const startingCenter = [12.5, 41.00];
	const startingPitch = 40;

	const terrainEnabled = false;
	let styleIndex = 0;


	const selectedImpianto = useContext(SelectedImpianto);
//	const [selectedImpiantoState, setSelectedImpiantoState] = useState(selectedImpianto);

	const contextData = useContext(ContextData);

	useEffect(() => {
		if(selectedImpianto?.currentId)
			gotoId(selectedImpianto?.currentId);
	}, [selectedImpianto]);


	let [markers, setMarkers] = useState<ImpiantoMarker[]>([]);

	let markersList: mapboxgl.Marker[] = [];

	let markersGeojsonData = {};

	useEffect(() => {

		axios.post(markersEndpoint,
{
    "offset": 0,
    "limit": 0,
    "query": {
        "meseVendita": {
            "operator": "in",
            "value": [
                3
            ]
        },
        "annoVendita": {
            "operator": "in",
            "value": [
                2026
            ]
        },
        "fascia": {
            "operator": "in",
            "value": [
                1
            ]
        },
        "prezzo": {
            "operator": "gte_range_lte",
            "value": [
                0.5,
                2.5
            ]
        },
        "sogliaInf": {
            "operator": "lt",
            "value": -25
        },
        "sogliaSup": {
            "operator": "gt",
            "value": 25
        },
        "ggNoData": {
            "operator": "in",
            "value": [
                0,
                1,
                2
            ]
        }
    }
}
		)
			.then(response => {
				
				let marks = markers;
				marks.length = 0;
				let alarmed = 0;
				let ggNoData: number[] = [];
				for (let i = 0; i < 12; i++) ggNoData[i] = 0;
				response.data.response.map((element: any[]) => {
					/*
						0 - idImpianto,
						1 - cod_ditta,
						2 - affidabile,
						3 - storico_impianto,
						4 - meseAnnoVendita,
						5 - ErogatoriImpianto,
						6 - ErogatoriAllarmati,
						7 - Alerted
						8 - latitudineImpianto,
						9 - longitudineImpianto,
						10 - ggNoData
					*/

					let x = {
						IdImpianto: element[0],
						CodiceDitta: element[1],
						IndicatoreAffidabilita: element[2],
						StoricoImpianto: element[3],
						MeseAnno: element[4],
						ErogatoriTotali: element[5],
						ErogatoriAllarmati: element[6],
						Alarmed: element[7],
						Latitudine: element[8],
						Longitudine: element[9],
						GgNoData: element[10],
					}
					marks.push(x);

					if (x.Alarmed > 0) alarmed++;
					
					ggNoData[x.GgNoData % 10]++;
				});

				setMarkers(marks);

				console.log("[Map] Markers count: ", marks.length + " (alarmed: " + alarmed + ")");

				if (markers.length > 0) {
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
					// let myGeojsonData: FeatureCollection<Geometry, GeoJsonProperties>[] = [];
					// for (let j = 0; j < alarmedThreshold.length; j++) {

					markersGeojsonData = {
						type: 'FeatureCollection',
						features: markers.map((marker): Feature<Geometry, GeoJsonProperties> => ({
							type: "Feature",
							properties: {
								title: marker.IdImpianto,
								desc: marker.CodiceDitta,
								weight: marker.GgNoData,
								alarmed: marker.Alarmed,
								data: marker
							},
							geometry: {
								type: "Point",
								coordinates: [
									marker.Longitudine,
									marker.Latitudine
								]
							}
						}))
					};

					addLayers();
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
			center: [startingCenter[0], startingCenter[1]], // starting position [lng, lat]. Note that lat must be set between -90 and 90
			zoom: startingZoom, // starting zoom
			pitch: startingPitch,
			style: mapStyles[styleIndex],
			config: {
				basemap: {
					font: "Roboto Mono"
				}
			}
		});

		mapRef.current.on('zoom', () => {
			// updateMarkerVisibility();
			// console.log('[Map] zoom: ' + mapRef?.current.getZoom());
		});

		// Add source and layer whenever base style is loaded
		mapRef.current?.on('style.load', () => {
			console.log("[Map] on style.load");
			addLayers();
		});

		// Add source and layer whenever map is loaded
		mapRef.current?.on('load', () => {
			console.log("[Map] on load");
			// addLayers();
		});

		const nav = new mapboxgl.NavigationControl({
    		visualizePitch: true,
			showCompass: true,
			showZoom: true
		});
		mapRef.current?.addControl(nav, 'bottom-right');

		return () => {
			mapRef.current?.remove()
		}
	}, [contextData]);


	function addAlarmedHighlight() {

		for(const element of markers) {
			let m = element;
			if(m.Alarmed) {
				const el = document.createElement('div');
				el.className = 'alarmed-marker';
				// const marker = new mapboxgl.Marker({
				// 	color: "#FF0000",
				// 	element: el
				// })
				const marker = new mapboxgl.Marker({
					anchor: 'bottom',
					element: el
				})
				.setLngLat([m.Longitudine, m.Latitudine])
				.addTo(mapRef.current!);
			}
		}
	}

	function addLayers() {
		
		// console.log("[Map] Adding source and layers to the map... " + JSON.stringify(myGeojsonData));
	
		if (isValidFeatureCollection(JSON.stringify(markersGeojsonData))) {

			if (mapRef.current?.getSource('my-pointdata-source')) {
				mapRef.current?.removeLayer('circle-layer');
				mapRef.current?.removeLayer('symbol-layer');
				mapRef.current?.removeSource('my-pointdata-source');
			}
			mapRef.current?.removeInteraction('click-on-symbols');

			mapRef.current?.addSource('my-pointdata-source', {
				'type': 'geojson',
				'data': markersGeojsonData as FeatureCollection
			});

			if (appStatus === 'prezzi') {
				mapRef.current?.addLayer({
					'id': 'circle-layer',
					'type': 'circle',
					'source': 'my-pointdata-source',
					'paint': {
						"circle-radius": [
							"interpolate", ["linear"], ["zoom"],
							7, 1,
							// zoom is 5 (or less) -> circle radius will be 1px
							12, 3,
							// zoom is 10 (or greater) -> circle radius will be 5px
							15, 10,
							// 15, ["get", "weight"]
						],
						'circle-color': [
							'interpolate',
							['linear'],
							['get', 'alarmed'],
							0, circleColors[styleIndex].normal,
							1, circleColors[styleIndex].alarmed
						]
					}
				});
			}
			else {
				mapRef.current?.addLayer({
					'id': 'circle-layer',
					'type': 'circle',
					'source': 'my-pointdata-source',
					'paint': {
						"circle-radius": [
							"interpolate", ["linear"], ["zoom"],
							7, 1,
							// zoom is 5 (or less) -> circle radius will be 1px
							12, 3,
							// zoom is 10 (or greater) -> circle radius will be 5px
							15, 10,
							// 15, ["get", "weight"]
						],
						'circle-color': [
							'interpolate',
							['linear'],
							['get', 'weight'],
							0, '#666666',
							10, '#cccccc',
							20, '#ffff00',
							30, '#ff6600',
							40, '#ff3300',
							50, '#ff0000'
						]
					}
				});
			}

			mapRef.current?.addLayer({
				'id': 'symbol-layer',
				'type': 'symbol',
				'source': 'my-pointdata-source',
				minzoom: 12,
				maxzoom: 20,
				layout: {
					// Set the label content to the
					// feature's `title` property
					'text-field': ['get', 'title'],
					'text-anchor': 'bottom',
					'text-size': 14,
					"symbol-z-order": "auto"
				},
				paint: {
					'text-color': textColors[styleIndex].text,
					'text-halo-color': textColors[styleIndex].halo,
					'text-halo-width': 1,
					'text-translate': [0, -8]
				}
			});

			mapRef.current?.addInteraction(
				'click-on-symbols', {
				type: 'click',
				target: {
					layerId: 'symbol-layer'
				},
				handler: ({ feature }) => {
					if (feature?.properties.data) {
						let data = JSON.parse(feature?.properties.data as string) as ImpiantoMarker;
						console.log('Clicked on marker: ' + feature?.properties.data);

						selectedImpianto?.onSelect(data.IdImpianto);
					}
				}
			}
			);
		}

		if (terrainEnabled) {
			addTerrain();
		}

		addAlarmedHighlight();
	}

	function addTerrain() {
		mapRef.current.addSource('mapbox-dem', {
			type: 'raster-dem',
			url: 'mapbox://mapbox.mapbox-terrain-dem-v1',
			tileSize: 512,
			maxzoom: 14
		});
		
		mapRef.current.setTerrain({ source: 'mapbox-dem', exaggeration: 1.5 });
	}


	function updateMarkerVisibility() {
		const zoom = mapRef.current.getZoom();
		console.log("[Map] zoom: " + zoom)
		const visible = zoom >= 12; // Show at zoom 12 and closer

		console.log(markersList.length);
		markersList.forEach(marker => {
			marker.getElement().style.display = visible ? '' : 'none';
		});
	}

	function toggleMapStyle() {
		styleIndex++;
		if (styleIndex == mapStyles.length) styleIndex = 0;
		mapRef.current.setStyle(mapStyles[styleIndex]);
	}

	function resetMap() {
		goto(startingCenter[0], startingCenter[1]);
	}

	function gotoId(id?: string) {
		let i = markers.find((x) => x.IdImpianto == id);
		if (i) {
			goto(i.Longitudine, i.Latitudine, focusZoom);
		}
	}

	function goto(lng?: number, lat?: number, zoom?: number, pitch?: number) {

		if (!lng || !lat) return;

		mapRef.current.flyTo({
			center: [lng, lat],
			zoom: zoom ?? startingZoom,
			pitch: pitch ?? startingPitch,
			bearing: 0,
			speed: 2.0,
			curve: 1,
			easing(t) {
				return t;
			}
		});
	}

	return (
		<div id='map-container' ref={mapContainerRef}>
			<div className="absolute bottom-6 right-15 z-40">
				<Button className='border-1 border-red' onClick={resetMap}>Map Reset</Button>
				<Button className='border-1 border-red' onClick={toggleMapStyle}>Map Style</Button>
			</div>
		</div>
	)
}

export default MapGL