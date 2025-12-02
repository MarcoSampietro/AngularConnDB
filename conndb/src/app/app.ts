import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SpesaService } from './services/spesa-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  lista = signal<any[]>([]);
  nuovoElemento = signal('');

  constructor(private spesa: SpesaService) {}
  
  ngOnInit() {
    this.caricaLista();
  }

  caricaLista() {
    this.spesa.getLista().subscribe((dati: any) => {
    this.lista.set(dati);
    });
  }

  aggiungi() {
    const val = this.nuovoElemento().trim();
    if (!val) return;
    this.spesa.aggiungiElemento(val).subscribe(() => {
      this.nuovoElemento.set('');
      this.caricaLista();
    });
  }

  // ESERCIZIO 2: Funzione per il bottone elimina singolo
  elimina(id: number) {
    this.spesa.eliminaElemento(id).subscribe(() => {
      this.caricaLista(); // Ricarica la lista aggiornata
    });
  }

  // ESERCIZIO 3: Funzione per il bottone svuota tutto
  svuotaTutto() {
    if(confirm("Sei sicuro di voler cancellare tutto?")) { // Opzionale: conferma sicurezza
        this.spesa.svuotaLista().subscribe(() => {
          this.caricaLista();
        });
    }
  }
}