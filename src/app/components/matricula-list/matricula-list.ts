import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatriculaService } from '../../services/matricula.service';
import { Matricula } from '../../models/matricula.model';

@Component({
  selector: 'app-matricula-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './matricula-list.html',
  styleUrl: './matricula-list.css'
})
export class MatriculaList implements OnInit {
  todasMatriculas: Matricula[] = [];
  matriculas: Matricula[] = [];
  mostrarSoloAprobados: boolean = false;

  constructor(
    private matriculaService: MatriculaService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    console.log('Solicitando matriculas a la API...');
    this.matriculaService.getMatriculas().subscribe({
      next: (data) => {
        console.log('Datos de matriculas:', data);
        this.todasMatriculas = data;
        this.filtrarMatriculas();
      },
      error: (err) => console.error('Error al obtener matriculas:', err)
    });
  }

  filtrarMatriculas(): void {
    if (this.mostrarSoloAprobados) {
      this.matriculas = this.todasMatriculas.filter(m => m.notaMedia >= 5);
    } else {
      this.matriculas = [...this.todasMatriculas];
    }
    this.cdr.detectChanges();
  }

  toggleFiltro(soloAprobados: boolean): void {
    this.mostrarSoloAprobados = soloAprobados;
    this.filtrarMatriculas();
  }
}
