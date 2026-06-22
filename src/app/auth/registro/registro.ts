import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registro',
  imports: [],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {

  constructor(private router: Router) {}

  registrarse() {

  Swal.fire({
    icon: 'success',
    title: 'Registro exitoso',
    text: 'Tu cuenta fue creada correctamente',
    confirmButtonText: 'Continuar'
  }).then(() => {

    this.router.navigate(['/inicio']);

  });

}

}
