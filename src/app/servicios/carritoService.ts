import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';
import { Productos } from '../paginas/productos/productos';
import Swal from 'sweetalert2';


@Injectable({
  providedIn: 'root',
})
export class carritoService {

  carrito: Producto[] = []

  agregarProducto(p: Producto) {

  const existente = this.carrito.find(
    prod => prod.id === p.id
  );

  if (existente) {

    existente.cantidad++;

  } else {

    p.cantidad = 1;
    this.carrito.push(p);

  }

  Swal.fire({
    icon: 'success',
    title: 'Producto agregado',
    text: `${p.nombre} fue agregado al carrito`,
    timer: 1000,
    showConfirmButton: false
  });

}

  obtenerProducto() {
    return this.carrito;
  }

  aumentarCantidad(id: number) {
    const producto = this.carrito
      .find(p => p.id === id);
    if (producto) {
      producto.cantidad++;
    }
  }

  disminuirCantidad(id: number) {
    const producto = this.carrito
      .find(l => l.id === id);
    if (producto && producto.cantidad > 0) {
      producto.cantidad--;
    }
  }

  eliminarProducto(id: number) {

  const indice = this.carrito.findIndex(
    p => p.id === id
  );

  if (indice !== -1) {
    this.carrito.splice(indice, 1);
  }

}

obtenerPrecioTotal(): number {
  return this.carrito.reduce((total, p) => {
    const precio = Number(p.precio) || 0;
    const cantidad = Number(p.cantidad) || 0;
    return total + (precio * cantidad);
  }, 0);
}


}
