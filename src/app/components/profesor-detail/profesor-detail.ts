import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProfesorService } from '../../services/profesor.service';
import { Profesor } from '../../models/profesor.model';

@Component({
  selector: 'app-profesor-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './profesor-detail.html',
  styleUrl: './profesor-detail.css'
})
export class ProfesorDetail implements OnInit {
  profesor: Profesor | null = null;

  constructor(
    private route: ActivatedRoute,
    private profesorService: ProfesorService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.profesorService.getProfesorById(id).subscribe({
        next: (data) => {
          this.profesor = Array.isArray(data) ? data[0] : data;
          this.cdr.detectChanges();
        },
        error: (err) => console.error('Error fetching profesor:', err)
      });
    }
  }
}
