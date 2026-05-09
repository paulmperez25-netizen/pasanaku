import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PagosService {
  private apiUrl = 'http://localhost:3000/pagos';
  constructor(private http: HttpClient) {}

  registrarPago(usuarioId: number, rondaId: number, monto: number): Observable<any> {
    return this.http.post(`${this.apiUrl}`, { usuarioId, rondaId, monto });
  }
  getDeudoresPorRonda(rondaId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/deudores/${rondaId}`);
  }
}