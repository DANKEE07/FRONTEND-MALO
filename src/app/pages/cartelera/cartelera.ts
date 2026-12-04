import { Component, OnInit } from '@angular/core';
import { Pelicula } from '../../modelos/pelicula';
import { PeliculaService } from '../../services/pelicula.service';

@Component({
  imports: [],
  selector: 'app-cartelera',
  styleUrl: './cartelera.css',
  templateUrl: './cartelera.html',
})
export class Cartelera implements OnInit {

  peliculas: Pelicula[] = [];

  constructor(private peliculaService: PeliculaService) { }

  ngOnInit(): void {
    this.peliculaService.obtenerPeliculas().subscribe({
      next: (respuesta) => {
        console.log('Respuesta del backend:', respuesta);
        this.peliculas = respuesta.content;
        console.log('Películas recibidas:', this.peliculas);
      },
      error: (error) => {
        console.error('Error al obtener las películas:', error);
      }
    });
  }

}
