import { CommonModule } from '@angular/common';
import { Component, signal, OnInit, ChangeDetectorRef} from '@angular/core';

import { listStaggerTrigger, fadeInUpTrigger, fadeInDownTrigger, fadeInRightTrigger} from '../../services/animations';

import { Head } from '../add/head/head';

import { ApiService } from '../../services/api';
import { appRoutes } from '../../services/appRoutes';

@Component({
  selector: 'app-projects',
   standalone: true,
  imports: [CommonModule, Head],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
  animations: [
    fadeInUpTrigger, listStaggerTrigger, fadeInRightTrigger, fadeInDownTrigger, 
  ]
})

export class Projects implements OnInit {
  protected readonly title= signal(appRoutes.p1.title);
  projects = signal<any>({}); 

  

   constructor(
    private apiService: ApiService,
    private cd: ChangeDetectorRef // 👈 necesario para actualizar la vista
  ) {}


 ngOnInit(): void {
    this.apiService.getProjects().subscribe({
      next: (data) => {
        this.projects.set({}); // limpiar momentáneamente
        setTimeout(() => {
          this.projects.set(data);
          this.cd.detectChanges(); // forzar actualización del DOM
        }, 10);
      },
      error: (err) => console.error('Error fetching posts', err)
    });
  }
}

