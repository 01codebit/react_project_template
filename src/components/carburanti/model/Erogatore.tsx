export class Erogatore {
    _id: number;
    IdErogatore: number;
    IdImpianto: number;
    TipoCarburante: number;
    IsSelf: boolean;
    PrezzoMinMensile: number;
    PrezzoMaxMensile: number;
    PercMin: number;
    PercMax: number;
    MeseVendita: number;
    AnnoVendita: number;
    MeseAnnoVendita: number;
    Alarmed: true;
    MediaConfronto: number;
    Comune: string;
    SiglaProvincia: string;
    TipoImpianto: number;
    Bandiera: string;
    CodiceDitta: string;
    IndicatoreAffidabilita: number;
    Coordinate: {
        coordinates: [number, number];
        type: "Point";
    };

    constructor(data: any) {
        this._id = data._id;
        this.IdErogatore = data.IdErogatore;
        this.IdImpianto = data.IdImpianto;
        this.TipoCarburante = data.TipoCarburante;
        this.IsSelf = data.IsSelf;
        this.PrezzoMinMensile = data.PrezzoMinMensile;
        this.PrezzoMaxMensile = data.PrezzoMaxMensile;
        this.PercMin = data.PercMin;
        this.PercMax = data.PercMax;
        this.MeseVendita = data.MeseVendita;
        this.AnnoVendita = data.AnnoVendita;
        this.MeseAnnoVendita = data.MeseAnnoVendita;
        this.Alarmed = data.Alarmed;
        this.MediaConfronto = data.MediaConfronto;
        this.Comune = data.Comune;
        this.SiglaProvincia = data.SiglaProvincia;
        this.TipoImpianto = data.TipoImpianto;
        this.Bandiera = data.Bandiera;
        this.CodiceDitta = data.CodiceDitta;
        this.IndicatoreAffidabilita = data.IndicatoreAffidabilita;
        this.Coordinate = data.Coordinate;
    }
}