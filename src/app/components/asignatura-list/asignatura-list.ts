import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AsignaturaService } from '../../services/asignatura.service';
import { Asignatura } from '../../models/asignatura.model';

@Component({
  selector: 'app-asignatura-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './asignatura-list.html',
  styleUrl: './asignatura-list.css'
})
export class AsignaturaList implements OnInit {
  asignaturas: Asignatura[] = [];

  constructor(
    private asignaturaService: AsignaturaService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    console.log('Solicitando asignaturas a la API...');
    this.asignaturaService.getAsignaturas().subscribe({
      next: (data) => {
        console.log('Datos de asignaturas:', data);
        this.asignaturas = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error al obtener asignaturas:', err)
    });
  }
}






