import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root',
})
export class Favoritos {

  favorito: Producto[] = []

  agregarProducto(p: Producto) {

    const existente = this.favorito.find(
      prod => prod.id === p.id
    );

    if (existente) {

      this.favorito = this.favorito.filter(
        prod => prod.id !== p.id
      );

      p.favorito = false;

      Swal.fire({
        position: 'top-end',
        icon: 'info',
        title: `${p.nombre} eliminado de favoritos`,
        showConfirmButton: false,
        timer: 1800,
        toast: true
      });

      return;
    }

    p.cantidad = 1;
    p.favorito = true;

    this.favorito.push(p);

    Swal.fire({
      position: 'top-end',
      icon: 'success',
      title: `${p.nombre} agregado a favoritos`,
      showConfirmButton: false,
      timer: 1800,
      toast: true
    });

  }
  obtenerProducto() {
    return this.favorito;
  }

  aumentarCantidad(id: number) {
    const producto = this.favorito
      .find(p => p.id === id);
    if (producto) {
      producto.cantidad++;
    }
  }

  disminuirCantidad(id: number) {
    const producto = this.favorito
      .find(l => l.id === id);
    if (producto && producto.cantidad > 0) {
      producto.cantidad--;
    }
  }

  eliminarProducto(id: number) {
    this.favorito =
      this.favorito.filter(p => p.id !== id);
  }
}
