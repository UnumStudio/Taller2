import { Component } from '@angular/core';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-contacto',
  imports: [],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css',
})
export class Contacto {

  contactar() {

    Swal.fire({
      icon: 'success',
      title: 'Mensaje enviado',
      text: 'En breve nos pondremos en contacto',
      confirmButtonColor: '#7869a1'
    });

  }

}
