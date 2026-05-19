import { Component } from '@angular/core';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss'
})
export class UserComponent {
  estado: string = 'pendiente'; 
  
  elementos: string[] = [];

  /**
   * Al pulsar "Cargar"
   */ 
  cargarDatos() {
    this.estado = 'cargando';

    setTimeout(() => {
      this.elementos = ['Deadpool', 'Wolverine', 'Spiderman', 'Batman', 'Iron Man'];
      this.estado = 'exito';
    }, 2000);
  }

  borrarDatos() {
    this.elementos = [];
    this.estado = 'pendiente';
  }
}
