import { Alumno } from './alumno.model';
import { Asignatura } from './asignatura.model';

export class Matricula {
  private _idMat: number;
  private _curso: number;
  private _notaMedia: number;
  private _alumno: Alumno;
  private _asignatura: Asignatura;

  constructor(idMat: number, curso: number, notaMedia: number, alumno: Alumno, asignatura: Asignatura) {
    this._idMat = idMat;
    this._curso = curso;
    this._notaMedia = notaMedia;
    this._alumno = alumno;
    this._asignatura = asignatura;
  }

  // Getters
  get idMat(): number { return this._idMat; }
  get curso(): number { return this._curso; }
  get notaMedia(): number { return this._notaMedia; }
  get alumno(): Alumno { return this._alumno; }
  get asignatura(): Asignatura { return this._asignatura; }

  // Setters
  set idMat(value: number) { this._idMat = value; }
  set curso(value: number) { this._curso = value; }
  set notaMedia(value: number) { this._notaMedia = value; }
  set alumno(value: Alumno) { this._alumno = value; }
  set asignatura(value: Asignatura) { this._asignatura = value; }
}
