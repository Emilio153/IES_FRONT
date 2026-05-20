import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AlumnoService } from '../../services/alumno.service';
import { Alumno } from '../../models/alumno.model';

@Component({
  selector: 'app-alumno-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './alumno-detail.html',
  styleUrl: './alumno-detail.css'
})
export class AlumnoDetail implements OnInit {
  alumno: Alumno | null = null;

  constructor(
    private route: ActivatedRoute,
    private alumnoService: AlumnoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.alumnoService.getAlumnoById(id).subscribe({
        next: (data) => {
          this.alumno = data;
          this.cdr.detectChanges();
        },
        error: (err) => console.error('Error fetching alumno:', err)
      });
    }
  }
}
