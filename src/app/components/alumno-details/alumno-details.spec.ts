import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlumnoDetails } from './alumno-details';

describe('AlumnoDetails', () => {
  let component: AlumnoDetails;
  let fixture: ComponentFixture<AlumnoDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlumnoDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(AlumnoDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
