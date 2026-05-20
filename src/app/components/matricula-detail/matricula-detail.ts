import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatriculaService } from '../../services/matricula.service';
import { Matricula } from '../../models/matricula.model';

@Component({
  selector: 'app-matricula-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './matricula-detail.html',
  styleUrl: './matricula-detail.css'
})
export class MatriculaDetail implements OnInit {
  matricula: Matricula | null = null;

  constructor(
    private route: ActivatedRoute,
    private matriculaService: MatriculaService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.matriculaService.getMatriculaById(id).subscribe({
        next: (data) => {
          this.matricula = Array.isArray(data) ? data[0] : data;
          this.cdr.detectChanges();
        },
        error: (err) => console.error('Error fetching matricula:', err)
      });
    }
  }
}
