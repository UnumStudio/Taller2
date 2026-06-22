import { CommonModule } from '@angular/common';
import { Review } from '../models/reviews';
import { Component } from '@angular/core';

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reviews.html',
  styleUrl: './reviews.css',
})
export class Reviews {
  reviews: Review[] = [
    {
      id: 1,
      nombre: 'Florencia García',
      comentario: 'Excelente atención y reparación rápida.',
      estrellas: 5
    },
    {
      id: 2,
      nombre: 'Ezequiel Maza',
      comentario: 'Muy buenos precios y atención.',
      estrellas: 5
    },
    {
      id: 3,
      nombre: 'Eduardo Lezcano',
      comentario: 'El equipo llegó perfecto.',
      estrellas: 5
    },
    {
      id: 4,
      nombre: 'Sona',
      comentario: 'Compré memorias RAM y funcionan perfecto.',
      estrellas: 5
    }
  ];
}