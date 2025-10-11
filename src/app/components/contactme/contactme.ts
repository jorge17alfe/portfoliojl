import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink  } from '@angular/router';

import { listStaggerTrigger,  fadeInDownTrigger, fadeInUpTrigger, fadeInRightTrigger,fadeInLeftTrigger} from '../../services/animations';
import { Head } from '../add/head/head';
import { ApiService } from '../../services/api';
import { appRoutes } from '../../services/appRoutes';

@Component({
  selector: 'app-contactme',
  standalone: true,
  imports: [CommonModule, Head],
  templateUrl: './contactme.html',
  styleUrl: './contactme.css',
  animations: [listStaggerTrigger, fadeInDownTrigger,  fadeInUpTrigger, fadeInRightTrigger,fadeInLeftTrigger]
  
})
export class Contactme {
  protected title = signal(appRoutes.a1.title);

  contactMe = signal<any[]>([]); 

   constructor(
    private apiService: ApiService,
    private cd: ChangeDetectorRef // 👈 necesario para actualizar la vista
  ) {}

  ngOnInit(): void {
    this.apiService.getContactMe().subscribe({
      next: (data) => {
        this.contactMe.set([]); // limpiar momentáneamente
        setTimeout(() => {
          this.contactMe.set(data);
          this.cd.detectChanges(); // forzar actualización del DOM
        }, 10);
      },
      error: (err) => console.error('Error fetching posts', err)
    });
  }

}
