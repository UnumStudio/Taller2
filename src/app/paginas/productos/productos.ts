import { Component } from '@angular/core';
import { Producto } from '../../models/producto';
import { CommonModule } from '@angular/common';
import { carritoService } from '../../servicios/carritoService';
import { Favoritos } from '../../servicios/favoritos';

@Component({
  selector: 'app-productos',
  imports: [CommonModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {

  constructor(
    private carritoService: carritoService,
    private favoritos: Favoritos
  ) { }

  Productos: Producto[] = [
    {
      id: 1,
      nombre: "Procesador Amd Ryzen 5 5600g Am4",
      descripcion: "N.° de nucleos de CPU 6, N.° de subprocesos 12, N.° de nucleos de GPU 7, Reloj base 3.9GHz",
      precio: 280000,
      stock: 4,
      imagen: "assets/amdrizen5.jpg",
      categoria: "procesadores",
      disponibilidad: true,
      cantidad: 1
    },
    {
      id: 2,
      nombre: "Gabinete Z20 Pink White Tg Jonsbo",
      descripcion: "Color:rosado, Peso: 5kg",
      precio: 250000,
      stock: 3,
      imagen: "assets/gabinetepink.jpg",
      categoria: "gabinetes",
      disponibilidad: true,
      cantidad: 0
    },
    {
      id: 3,
      nombre: "Mother Mpg B550 Gaming Plus Msi Am4",
      descripcion: "",
      precio: 220000,
      stock: 8,
      imagen: "assets/mother.png",
      categoria: "Placas madre",
      disponibilidad: true,
      cantidad: 0
    },
    {
      id: 4,
      nombre: "Water Cooling Masterliquid 240 Core Nex Digital Black Argb Cooler Masteer",
      descripcion: "Intel® LGA 1851 - 1700 - 1200 - 1156 - 1155 - 1151 - 1150 Socket, AMD® AM5 - AM4 Socket, Radiator Material Aluminum, Radiator Dimensions 277 x 119.6 x 27.2 mm, Pump Dimensions 83.6 x 78.5 x 68.6 mm",
      precio: 135000,
      stock: 5,
      imagen: "assets/watercool.jpg",
      categoria: "coolers",
      disponibilidad: true,
      cantidad: 0
    },
    {
      id: 5,
      nombre: "Procesador Intel Core I3 12100f 12gen",
      descripcion: "",
      precio: 137000,
      stock: 26,
      imagen: "assets/intelI3.jpg",
      categoria: "procesadores",
      disponibilidad: true,
      cantidad: 0
    },
    {
      id: 6,
      nombre: "Monitor 24 144hz Fhd Ips 1ms G242l E14 Msi",
      descripcion: "• Panel Size 23.8, Active Display Area (mm) 527.04 (H) x 296.46 (V), Curvature Flat, Panel Type IPS, Panel Resolution 1920 x 1080 (FHD), Pixel Pitch (H x V) 0.2745 (H) x 0.2745 (V)",
      precio: 190000,
      stock: 15,
      imagen: "assets/monitor.jpg",
      categoria: "monitores",
      disponibilidad: true,
      cantidad: 0
    },
    {
      id: 7,
      nombre: "Micrófono HyperX SoloCast 2 NGENUITY USB",
      precio: 85000,
      stock: 8,
      imagen: "assets/microfono.jpg",
      categoria: "perifericos",
      disponibilidad: true,
      cantidad: 0
    },
    {
      id: 8,
      nombre: "Silla Gamer Razer",
      descripcion: "Tela Gris y Negro (Peso MAX. 136Kg)",
      precio: 450000,
      stock: 5,
      imagen: "assets/sillaGamer.jpg",
      categoria: "sillas gamer",
      disponibilidad: true,
      cantidad: 0
    },
    {
      id: 9,
      nombre: "Notebook Lenovo Legion 5",
      descripcion: "AMD Ryzen AI 7 350 32GB DDR5 SSD 1TB RTX 5060 Win11",
      precio: 2800000,
      stock: 23,
      imagen: "assets/notebookLen.jpg",
      categoria: "Notebooks",
      disponibilidad: true,
      cantidad: 0
    },
    {
      id: 10,
      nombre: "Mother Asrock Z890 PRO RS LGA1851 DDR5",
      precio: 365000,
      stock: 32,
      imagen: "assets/motherBoard.jpg",
      categoria: "Placas madre",
      disponibilidad: true,
      cantidad: 0
    },
    {
      id: 11,
      nombre: "Cooler FAN XYZ VORTEX PRO",
      descripcion: "120mm White Reversed Airflow ARGB KIT X3",
      precio: 105000,
      stock: 14,
      imagen: "assets/cooler.jpg",
      categoria: "Coolers",
      disponibilidad: true,
      cantidad: 0
    },
    {
      id: 12,
      nombre: "Impresora Multifuncion Pantum",
      precio: 248000,
      stock: 12,
      imagen: "assets/impresora.jpg",
      categoria: "Impresoras",
      disponibilidad: true,
      cantidad: 0
    }

  ]

  agregar(p: Producto) {
    this.carritoService.agregarProducto(p);
  }

  agregarFav(p: Producto) {
    this.favoritos.agregarProducto(p);
  }

}
