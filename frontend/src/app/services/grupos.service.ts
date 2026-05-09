import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Grupo {
  id: number;
  nombre: string;
  montoAporte: number;
  frecuencia: string;
  fechaInicio: Date;
  activo: boolean;
  descripcion?: string;
}

@Injectable({ providedIn: 'root' })
export class GruposService {
  private apiUrl = 'http://localhost:3000/grupos';
  constructor(private http: HttpClient) {}

  getGrupos(): Observable<Grupo[]> { return this.http.get<Grupo[]>(this.apiUrl); }
  getGrupo(id: number): Observable<Grupo> { return this.http.get<Grupo>(`${this.apiUrl}/${id}`); }
  createGrupo(data: Partial<Grupo>): Observable<Grupo> { return this.http.post<Grupo>(this.apiUrl, data); }
  updateGrupo(id: number, data: Partial<Grupo>): Observable<Grupo> { return this.http.put<Grupo>(`${this.apiUrl}/${id}`, data); }
  deleteGrupo(id: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${id}`); }
}