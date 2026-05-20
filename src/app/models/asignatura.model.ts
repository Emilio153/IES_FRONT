import { Profesor } from './profesor.model';

export class Asignatura {
  private _id: number;
  private _nombre: string;
  private _horas: number;
  private _profesor: Profesor;

  constructor(id: number, nombre: string, horas: number, profesor: Profesor) {
    this._id = id;
    this._nombre = nombre;
    this._horas = horas;
    this._profesor = profesor;
  }

  // Getters
  get id(): number { return this._id; }
  get nombre(): string { return this._nombre; }
  get horas(): number { return this._horas; }
  get profesor(): Profesor { return this._profesor; }

  // Setters
  set id(value: number) { this._id = value; }
  set nombre(value: string) { this._nombre = value; }
  set horas(value: number) { this._horas = value; }
  set profesor(value: Profesor) { this._profesor = value; }
}
