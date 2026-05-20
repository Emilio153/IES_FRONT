import { Profesor } from './../../models/profesor.model';
import { RouterLink } from '@angular/router';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ProfesorService } from '../../services/profesor.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profesor-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './profesor-list.html',
  styleUrl: './profesor-list.css',
})
export class ProfesorList implements OnInit{

  profesores: Profesor[] = [];

  constructor(
    private profesorService: ProfesorService,
    private cdr: ChangeDetectorRef
  ) { };

  ngOnInit(): void {
    console.log('Solicitando profesores a la API...');
     this.profesorService.getProfesores().subscribe({
          next: (data) => {
            console.log('Datos de profesores:', data);
            this.profesores = data;
            this.cdr.detectChanges();
          },
          error: (err) => {
            console.error('Error al obtener profesores:', err);
          }
        });
  }

}
