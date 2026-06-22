import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inicio-sesion',
  imports: [RouterLink],
  templateUrl: './inicio-sesion.html',
  styleUrl: './inicio-sesion.css',
})
export class InicioSesion {

  constructor(private router: Router) { }

  iniciarSesion() {

    Swal.fire({
      icon: 'success',
      title: 'Inicio de sesión exitoso',
      text: 'Bienvenido nuevamente',
      confirmButtonText: 'Continuar'
    }).then(() => {

      this.router.navigate(['/inicio']);

    });

  }

}
