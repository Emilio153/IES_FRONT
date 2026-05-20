import { AlumnoList } from './components/alumno-list/alumno-list';
import { ProfesorList } from './components/profesor-list/profesor-list';
import { AlumnoDetail } from './components/alumno-detail/alumno-detail';
import { ProfesorDetail } from './components/profesor-detail/profesor-detail';
import { AsignaturaList } from './components/asignatura-list/asignatura-list';
import { AsignaturaDetail } from './components/asignatura-detail/asignatura-detail';
import { MatriculaList } from './components/matricula-list/matricula-list';
import { MatriculaDetail } from './components/matricula-detail/matricula-detail';
import { AlumnosAsignatura } from './components/alumnos-asignatura/alumnos-asignatura';
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'alumno', pathMatch: 'full' },
  { path: 'alumno', component: AlumnoList },
  { path: 'alumno/:id', component: AlumnoDetail },
  { path: 'profesor', component: ProfesorList },
  { path: 'profesor/:id', component: ProfesorDetail },
  { path: 'asignatura', component: AsignaturaList },
  { path: 'asignatura/:id', component: AsignaturaDetail },
  { path: 'asignatura/:idAsignatura/alumnos', component: AlumnosAsignatura },
  { path: 'matricula', component: MatriculaList },
  { path: 'matricula/:id', component: MatriculaDetail }
];
