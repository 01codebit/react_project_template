import { useRef, useEffect } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css';
import type { Impianto } from './carburanti/model/Impianto';

function MapGL({ markers }: Readonly<{ markers: Impianto[] }>) {
	const mapRef = useRef<mapboxgl.Map>(null)
	const mapContainerRef = useRef<HTMLDivElement | null>(null)

	useEffect(() => {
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

		return () => {
      		mapRef.current?.remove()
    	}

	}, []);


	if (markers.length > 0) {
		console.log("Markers data:", markers.length);
		
		// if (markers.length > 0 && mapRef.current) {
		// 	markers.forEach(markerData => {
		// 		const marker = new mapboxgl.Marker({
		// 			color: "#FFFFFF"
		// 		})
		// 			.setLngLat([markerData.Coordinate.coordinates[0], markerData.Coordinate.coordinates[1]])
		// 			.addTo(mapRef.current);
		// 	});
		// }

		console.log("Markers: ", markers);
		let features: any[] = [];
		for (let i = 0; i < markers.length; i++) {
			const markerData = markers[i];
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
			// 	{
			// 		'type': 'Feature',
			// 		'geometry': {
			// 			'type': 'Point',
			// 			'coordinates': [-74.0060, 40.7128]
			// 		},
			// 		'properties': {
			// 			'title': 'New York City'
			// 		}
			// 	},
			// ]
		};
		console.log("GeoJSON Data: ", myGeojsonData);

		mapRef.current?.on('style.load', function () {

			mapRef.current?.addSource('my-pointdata-source', {
				'type': 'geojson',
				'data': myGeojsonData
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

		const marker = new mapboxgl.Marker({
			color: "#FFFFFF"
		})
			.setLngLat([8.539889430024687, 39.30872652618175])
			.addTo(mapRef.current!);
	}
    // Terrain ----------------------------------------------------------------------------
	/*
		mapRef.current.on('style.load', () => {
		mapRef.current.addSource('mapbox-dem', {
			type: 'raster-dem',
			url: 'mapbox://mapbox.mapbox-terrain-dem-v1',
			tileSize: 512,
			maxzoom: 14
		});
		mapRef.current.setTerrain({ source: 'mapbox-dem', exaggeration: 1.5 });
		});
	*/
    // ------------------------------------------------------------------------------------

    // 	return () => {
    //   		mapRef.current?.remove()
    // 	}
	// }, [])

  	return (<div id='map-container' ref={mapContainerRef}/>)
}

export default MapGL