import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Rapportino } from '../models/rapportino';

@Injectable({
  providedIn: 'root'
})
export class RapportinoService {

  // L'URL del tuo controller Spring Boot
  private apiUrl = 'http://localhost:8080/api/rapportini';

  constructor(private http: HttpClient) { }

  // Metodo per inviare i dati al database
  inviaRapportino(rapportino: Rapportino): Observable<Rapportino> {
    console.log("Invio dati al server Java...", rapportino);
    return this.http.post<Rapportino>(`${this.apiUrl}/invia`, rapportino);
  }
}