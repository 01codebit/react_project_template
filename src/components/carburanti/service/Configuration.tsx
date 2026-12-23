import { createContext, useEffect, useState, type ReactNode } from "react";
import { getData } from "./Utils";

const configurationEndpoint = 'http://localhost:8080/v1/client/configuration';

class ConfigurationDataContainer {
	keep_alive?: {
		base_url: string,
		keep_alive_url: string,
		registration_url: string,
		stop_url: string
	};
	rest_api?: {
		url: string,
		v1: {
			"bandiere": string,
			"comuni": string,
			"count_impianti": string,
			"erogatori-com": string,
			"erogatori-naz": string,
			"erogatori-prov": string,
			"erogatori-reg": string,
			"erogatori-stats-com": string,
			"erogatori-stats-naz": string,
			"erogatori-stats-prov": string,
			"erogatori-stats-reg": string,
			"impianti": string,
			"impianti-marker-tuple-com": string,
			"impianti-marker-tuple-naz": string,
			"impianti-marker-tuple-prov": string,
			"impianti-marker-tuple-reg": string,
			"impianti-stats-com": string,
			"impianti-stats-naz": string,
			"impianti-stats-prov": string,
			"impianti-stats-reg": string,
			"impianti-tuple": string,
			"impianti_details_no_invii": string,
			"impianti_details_no_invii_report": string,
			"impianti_tipo_carburante": string,
			"impianti_tipo_carburante_report": string,
			"periodo-validita": string,
			"province": string,
			"regioni": string,
			"storico-ditta": string,
			"storico-giornaliero-erogatori-com": string,
			"storico-giornaliero-erogatori-naz": string,
			"storico-giornaliero-erogatori-prov": string,
			"storico-giornaliero-erogatori-reg": string,
			"storico-mensile-erogatori-com": string,
			"storico-mensile-erogatori-naz": string,
			"storico-mensile-erogatori-prov": string,
			"storico-mensile-erogatori-reg": string,
			"top-erogatori-com": string,
			"top-erogatori-naz": string,
			"top-erogatori-prov": string,
			"top-erogatori-reg": string,
			"top_no_data": string,
			"user_info": string,
			"worst-case-com": string,
			"worst-case-naz": string,
			"worst-case-prov": string,
			"worst-case-reg": string,
		}
	}
};

export const ConfigurationData = createContext<ConfigurationDataContainer | null>(null);

export function Configuration({ children }: Readonly<{ children: ReactNode }>) {

	const [configuration, setConfiguration] = useState<ConfigurationDataContainer | null>(null);

	// const configurationCache = useMemo(() => ({
	// 		configuration
	// 	}),
	// 	[configuration]
	// );
	
	useEffect(() => {
		async function callLoad() {
			console.log("[Configuration] initialization...");

			const conf = await getData<ConfigurationDataContainer>(configurationEndpoint);
			console.log("[Configuration] data: " + conf);
			setConfiguration(conf);
		}

		callLoad().catch(e => console.log("Catch error: " + e));
	}, []);

	return (
		<ConfigurationData value={configuration}>
			{children}
		</ConfigurationData>
	)
}