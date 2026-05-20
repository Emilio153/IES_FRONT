import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { MatriculaService } from '../../services/matricula.service';
import { AsignaturaService } from '../../services/asignatura.service';
import { Matricula } from '../../models/matricula.model';
import { Asignatura } from '../../models/asignatura.model';

@Component({
  selector: 'app-alumnos-asignatura',
  imports: [CommonModule, RouterLink],
  templateUrl: './alumnos-asignatura.html',
  styleUrl: './alumnos-asignatura.css'
})
export class AlumnosAsignatura implements OnInit {
  matriculas: Matricula[] = [];
  asignatura: Asignatura | null = null;
  asignaturaId: number | null = null;

  constructor(
    private matriculaService: MatriculaService,
    private asignaturaService: AsignaturaService,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('idAsignatura');
    if (idParam) {
      this.asignaturaId = +idParam;


      this.asignaturaService.getAsignaturaById(this.asignaturaId).subscribe({
        next: (data) => {
          this.asignatura = data;
          this.cdr.detectChanges();
        },
        error: (err) => console.error('Error al obtener asignatura:', err)
      });


      this.matriculaService.getMatriculas().subscribe({
        next: (data) => {
          this.matriculas = data.filter(m => m.asignatura.id === this.asignaturaId);
          this.cdr.detectChanges();
        },
        error: (err) => console.error('Error al obtener matriculas:', err)
      });
    }
  }
}
