import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-formulario-usuario',
  imports: [CommonModule, FormsModule],
  templateUrl: './formulario-usuario.html',
  styleUrl: './formulario-usuario.css'
})
export class FormularioUsuario {

   // Objeto 'usuario' con propiedades enlazadas al formulario mediante [(ngModel)].
  usuario = {
    nombre: '',
    correo: ''
  };

  // Método que se ejecuta cuando se envía el formulario.
  enviar() {
    // Imprime los datos del usuario en la consola del navegador.
    console.log('Datos enviados:', this.usuario);
  }
}
