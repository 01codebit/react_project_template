import type { Erogatore } from "./Erogatore";

export class TopErogatori {
    _id: number;
	MeseAnno!: number;
	FasciaAllarme!: number;
    Erogatori!: Erogatore[]

    constructor(data: any) {
        this._id = data._id;
        this.MeseAnno = data.MeseAnno;
        this.FasciaAllarme = data.FasciaAllarme;
        this.Erogatori = data.Erogatori;
    }
}