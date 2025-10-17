import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-table',
  imports: [CommonModule],
  templateUrl: './table.html',
  styleUrl: './table.css'
})
export class Table {

    usuarios = [
    { id: 1, nombre: 'Juan Pérez', correo: 'juan@example.com' },
    { id: 2, nombre: 'Ana Gómez', correo: 'ana@example.com' },
    { id: 3, nombre: 'Carlos Ruiz', correo: 'carlos@example.com' },
    { id: 4, nombre: 'Carlos Ruiz', correo: 'carlos@example.com' }
  ];

}
