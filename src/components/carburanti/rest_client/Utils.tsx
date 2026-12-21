import axios from "axios";

export function getDataList<T>(endpoint: string) : Promise<T[]> {
	
	let results: T[] = [];

	return new Promise(resolve => {
		axios.get(endpoint)
			.then(response => {
				response.data.response.map((element: T) => {
					results.push(element);
				});

				console.log('[Utils.getDataList] parsed ' + results.length + ' results.');
			})
			.catch(error => {
				console.error('[Utils.getDataList] error fetching data from endpoint: \'' + endpoint + '\' - ERROR: ', error);
			})
			.finally(() => {
				resolve(results);
			})
	});
}

export function getData<T>(endpoint: string) : Promise<T> {
	
	let result: T;

	return new Promise(resolve => {
		axios.get(endpoint)
			.then(response => {
				response.data.response.map((element: T) => {
					result = element;
				});
			})
			.catch(error => {
				console.error('[Utils.getData] error fetching data from endpoint: \'' + endpoint + '\' - ERROR: ', error);
			})
			.finally(() => {
				resolve(result);
			})
	});
}