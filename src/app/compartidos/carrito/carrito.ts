import { Component, OnInit } from '@angular/core';
import { Producto } from '../../models/producto';
import { carritoService } from '../../servicios/carritoService';
import { RouterLink } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-carrito',
  imports: [RouterLink],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito implements OnInit {

  ProductosEnCarrito: Producto[] = [];

  constructor(public carritoService: carritoService
  ) { }

  ngOnInit() {
    this.ProductosEnCarrito = this.carritoService.obtenerProducto();
  }

  aumentar(id: number) {
    this.carritoService.aumentarCantidad(id);
  }

  disminuir(id: number) {
    this.carritoService.disminuirCantidad(id);
  }

  eliminar(id: number) {
    this.carritoService.eliminarProducto(id);
    this.ProductosEnCarrito =
      this.carritoService.obtenerProducto();
  }
  sumarTotal(): number {
    const total = this.carritoService.obtenerPrecioTotal();
    return total;
  }

  }





