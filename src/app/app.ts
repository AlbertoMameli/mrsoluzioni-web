import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// Importiamo il tuo form (controlla che il percorso sia giusto)
import { RapportinoFormComponent } from './components/rapportino-form/rapportino-form'; 

@Component({
  selector: 'app-root',
  standalone: true,
  // Diciamo ad Angular di caricare il tuo componente
  imports: [RouterOutlet, RapportinoFormComponent], 
  templateUrl: './app.html', // Qui Angular cercherà il tuo file HTML
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'mrsoluzioni-web';
}