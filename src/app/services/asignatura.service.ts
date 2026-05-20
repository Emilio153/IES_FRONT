import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../enviroments/enviroment';
import { Asignatura } from '../models/asignatura.model';

@Injectable({
  providedIn: 'root',
})
export class AsignaturaService {

  private baseUrl: string = `${environment.apiUrl}/asignatura`;

  constructor( private _httpClient: HttpClient ) { };

  getAsignaturas(): Observable<Asignatura[]> {
    return this._httpClient.get<Asignatura[]>(`${this.baseUrl}`);
  }

  getAsignaturaById(id: number): Observable<Asignatura> {
    return this._httpClient.get<Asignatura>(`${this.baseUrl}/${id}`);
  }
}
