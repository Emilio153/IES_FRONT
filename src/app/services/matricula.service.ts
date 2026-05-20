import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../enviroments/enviroment';
import { Matricula } from '../models/matricula.model';

@Injectable({
  providedIn: 'root',
})
export class MatriculaService {
  private baseUrl: string = `${environment.apiUrl}/matricula`;

  constructor(private _httpClient: HttpClient ) { };

  getMatriculas(): Observable<Matricula[]> {
    return this._httpClient.get<Matricula[]>(`${this.baseUrl}`);
  }

  getMatriculaById(id: number): Observable<Matricula> {
    return this._httpClient.get<Matricula>(`${this.baseUrl}/${id}`);
  }
}
