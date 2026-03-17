import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Rapportino } from '../../models/rapportino';
import { RapportinoService } from '../../services/rapportino';

@Component({
  selector: 'app-rapportino-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './rapportino-form.html',
  styleUrl: './rapportino-form.css'
})
export class RapportinoFormComponent {
  
  // Titolo dinamico: "Rapportino Marzo 2026"
  titoloMese: string = new Intl.DateTimeFormat('it-IT', { month: 'long', year: 'numeric' }).format(new Date());
  
  // Data unica per tutti i cantieri della giornata
  dataSelezionata: string = new Date().toISOString().split('T')[0];

  // Lista di cantieri da inviare
  listaCantieri: Rapportino[] = [
    { nomeCantiere: '', dataIntervento: '', oreLavorate: 0, descrizioneLavori: '' }
  ];

  constructor(private rapportinoService: RapportinoService) {}

  aggiungiCantiere() {
    this.listaCantieri.push({ nomeCantiere: '', dataIntervento: '', oreLavorate: 0, descrizioneLavori: '' });
  }

  rimuoviCantiere(index: number) {
    this.listaCantieri.splice(index, 1);
  }

salvaGiornata() {
  let successi = 0;
  let errori = 0;
  const totale = this.listaCantieri.length;

  this.listaCantieri.forEach((cantiere) => {
    cantiere.dataIntervento = this.dataSelezionata;

    this.rapportinoService.inviaRapportino(cantiere).subscribe({
      next: (res) => {
        successi++;
        if (successi + errori === totale) this.mostraEsito(successi, errori);
      },
      error: (err) => {
        errori++;
        if (successi + errori === totale) this.mostraEsito(successi, errori);
      }
    });
  });
}

private mostraEsito(s: number, e: number) {
  if (e === 0) {
    alert(`Ottimo! Salvati correttamente tutti e ${s} i cantieri.`);
    this.listaCantieri = [{ nomeCantiere: '', dataIntervento: '', oreLavorate: 0, descrizioneLavori: '' }];
  } else {
    alert(`Attenzione: ${s} salvati, ma ${e} invii sono falliti. Controlla la console!`);
  }
}
}