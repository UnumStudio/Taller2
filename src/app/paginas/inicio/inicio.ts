import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reviews } from '../../reviews/reviews';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink,Reviews],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {}
