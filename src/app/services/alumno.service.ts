import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Alumno } from '../models/alumno.model';
import { environment } from '../../enviroments/enviroment';

@Injectable({
  providedIn: 'root',
})
export class AlumnoService {
  private baseUrl: string = environment.apiUrl + '/alumno';
  // 2. Inyección de dependencias clásica por constructor
  constructor(private _httpClient: HttpClient) { }

  //  Método que devuelve un Observable
  getAlumnos(): Observable<Alumno[]> {
    return this._httpClient.get<Alumno[]>(`${this.baseUrl}`);

  }

  getAlumnoById(id: number): Observable<Alumno> {
    return this._httpClient.get<Alumno>(`${this.baseUrl}/${id}`);
  }
}

