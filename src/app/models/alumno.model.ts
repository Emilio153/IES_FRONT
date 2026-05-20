export class Alumno {
  private _id: number;
  private _nombre: string;
  private _apellidos: string;
  private _ipasen: string;

  constructor(id: number, nombre: string, apellidos: string, ipasen: string) {
    this._id = id;
    this._nombre = nombre;
    this._apellidos = apellidos;
    this._ipasen = ipasen;
  }

  // Getters
  get id(): number { return this._id; }
  get nombre(): string { return this._nombre; }
  get apellidos(): string { return this._apellidos; }
  get ipasen(): string { return this._ipasen; }

  // Setters
  set id(value: number) { this._id = value; }
  set nombre(value: string) { this._nombre = value; }
  set apellidos(value: string) { this._apellidos = value; }
  set ipasen(value: string) { this._ipasen = value; }
}
