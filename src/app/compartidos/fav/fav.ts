import { Component, OnInit } from '@angular/core';
import { Producto } from '../../models/producto';
import { Favoritos } from '../../servicios/favoritos';
import { carritoService } from '../../servicios/carritoService';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-fav',
  imports: [RouterLink],
  templateUrl: './fav.html',
  styleUrl: './fav.css',
})
export class Fav implements OnInit {

  ProductosEnFav: Producto[] = [];

  constructor(
    public favoritos: Favoritos,
    public carritoService: carritoService
  ) { }

  ngOnInit() {
    this.ProductosEnFav = this.favoritos.obtenerProducto();
  }

  aumentar(id: number) {
    this.favoritos.aumentarCantidad(id);
  }

  disminuir(id: number) {
    this.favoritos.disminuirCantidad(id);
  }

  eliminar(id: number) {
    this.favoritos.eliminarProducto(id);
    this.ProductosEnFav =
      this.favoritos.obtenerProducto();
  }

  agregarAlCarro(p: Producto) {
    this.carritoService.agregarProducto(p);
  }

}