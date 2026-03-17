export interface Rapportino {
    id?: number;              // L'ID lo mette il database MySQL
    nomeCantiere: string;
    dataIntervento: string;   // Arriverà come stringa nel formato "yyyy-MM-dd"
    oreLavorate: number;
    descrizioneLavori: string;
}
