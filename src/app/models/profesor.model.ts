export class Profesor {
  private _id: number;
  private _nombre: string;
  private _apellidos: string;
  private _especialidad: string;

  constructor(id: number, nombre: string, apellidos: string, especialidad: string) {
    this._id = id;
    this._nombre = nombre;
    this._apellidos = apellidos;
    this._especialidad = especialidad;
  }

  // Getters
  get id(): number { return this._id; }
  get nombre(): string { return this._nombre; }
  get apellidos(): string { return this._apellidos; }
  get especialidad(): string { return this._especialidad; }

  // Setters
  set id(value: number) { this._id = value; }
  set nombre(value: string) { this._nombre = value; }
  set apellidos(value: string) { this._apellidos = value; }
  set especialidad(value: string) { this._especialidad = value; }
}
