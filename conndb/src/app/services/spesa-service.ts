import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })

export class SpesaService {
  private x = "https://vigilant-yodel-pj757vq654r739rxg-5000.app.github.dev/spesa";
  constructor(private http: HttpClient) {}

  getLista() {
    return this.http.get(this.x);
  }

  aggiungiElemento(elemento: string) {
    return this.http.post(this.x, { elemento });
  }
  
  // NUOVO: Chiama la route DELETE /spesa/ID
  eliminaElemento(id: number) {
    return this.http.delete(`${this.x}/${id}`);
  }

  // NUOVO: Chiama la route DELETE /spesa/svuota
  svuotaLista() {
    return this.http.delete(`${this.x}/svuota`);
  }
}