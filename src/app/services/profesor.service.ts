import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Profesor } from '../models/profesor.model';
import { environment } from '../../enviroments/enviroment';

@Injectable({
  providedIn: 'root',
})
export class ProfesorService {

  private baseUrl: string = `${environment.apiUrl}/profesor`;

  constructor( private _httpClient: HttpClient ) { };

  getProfesores() {
    return this._httpClient.get<Profesor[]>(`${this.baseUrl}`);


}

getProfesorById(id: number) {
  return this._httpClient.get<Profesor[]>(`${this.baseUrl}/${id}`);
}

}
