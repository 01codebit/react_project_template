export default class Impianto {
    _id: number;
    Bandiera: string;
    CodiceComune: string;
    CodiceProvincia: string;
    CodiceRegione: number;
    Comune: string;
    Coordinate: {
        coordinates: [number, number];
        type: "Point";
    };
    Gestore: string;
    Indirizzo: string;
    Nome: string;
    SiglaProvincia: string;
    TipoImpianto: number;

    constructor(data: any) {
        this._id = data._id;
        this.Bandiera = data.Bandiera;
        this.CodiceComune = data.CodiceComune;
        this.CodiceProvincia = data.CodiceProvincia;
        this.CodiceRegione = data.CodiceRegione;
        this.Comune = data.Comune;
        this.Coordinate = data.Coordinate;
        this.Gestore = data.Gestore;
        this.Indirizzo = data.Indirizzo;
        this.Nome = data.Nome;
        this.SiglaProvincia = data.SiglaProvincia;
        this.TipoImpianto = data.TipoImpianto;
    }
}
