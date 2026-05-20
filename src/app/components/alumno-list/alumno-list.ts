import { CommonModule } from '@angular/common';
import { AlumnoService } from './../../services/alumno.service';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Alumno } from '../../models/alumno.model';

@Component({
  selector: 'app-alumno-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './alumno-list.html',
  styleUrl: './alumno-list.css',
})
export class AlumnoList implements OnInit {
  alumnos: Alumno[] = [];


  constructor(
    private alumnoService: AlumnoService,
    private cdr: ChangeDetectorRef
  ) { };

  ngOnInit(): void {
    this.alumnoService.getAlumnos().subscribe({
      next: (data: Alumno[]) => {
        console.log('Datos recibidos de la API:', data);
        this.alumnos = data;
        this.cdr.detectChanges(); // Forzar actualización de la vista
      },
      error: (error) => {
        console.error('Error al obtener alumnos:', error);
      }
    });
  }


}
