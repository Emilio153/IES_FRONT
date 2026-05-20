import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AsignaturaService } from '../../services/asignatura.service';
import { Asignatura } from '../../models/asignatura.model';

@Component({
  selector: 'app-asignatura-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './asignatura-detail.html',
  styleUrl: './asignatura-detail.css',
})
export class AsignaturaDetail implements OnInit {
  asignatura: Asignatura | null = null;

  constructor(
    private route: ActivatedRoute,
    private asignaturaService: AsignaturaService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.asignaturaService.getAsignaturaById(id).subscribe({
        next: (data) => {
          this.asignatura = Array.isArray(data) ? data[0] : data;
          this.cdr.detectChanges();
        },
        error: (err) => console.error('Error fetching asignatura:', err)
      });
    }
  }
}
