import type Impianto from "../model/Impianto";
import type PeriodoValidita from "../model/PeriodoValidita";

export default class ContextDataContainer {
	impianti?: Impianto[];
	periodoValidita?: PeriodoValidita;
	currentMonth?: number;
	currentYear?: number;
}
