import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Ronda {
  id: number;
  grupoId: number;
  rondaNumero: number;
  fecha: Date;
  usuarioRecibeId?: number;
  usuarioRecibe?: any;
  estado: string;
}

@Injectable({ providedIn: 'root' })
export class RondasService {
  private apiUrl = 'http://localhost:3000/rondas';
  constructor(private http: HttpClient) {}

  getRondas(): Observable<Ronda[]> { return this.http.get<Ronda[]>(this.apiUrl); }
  getRondasByGrupo(grupoId: number): Observable<Ronda[]> { return this.http.get<Ronda[]>(`${this.apiUrl}/grupo/${grupoId}`); }
  generarRondas(grupoId: number, miembrosIds: number[]): Observable<Ronda[]> { return this.http.post<Ronda[]>(`${this.apiUrl}/generar`, { grupoId, miembrosIds }); }
  realizarRonda(id: number): Observable<Ronda> { return this.http.put<Ronda>(`${this.apiUrl}/${id}/realizar`, {}); }
  asignarReceptor(id: number, usuarioId: number): Observable<Ronda> { return this.http.put<Ronda>(`${this.apiUrl}/${id}/receptor`, { usuarioId }); }
}