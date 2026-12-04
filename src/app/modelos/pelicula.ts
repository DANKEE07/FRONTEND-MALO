export interface Pelicula {
  id: number;
  anio: number;
  titulo: string;
  clasificacion: string;
  duracion: number;
  sinopsis: string;
  generos: Genero[];
}

export interface Genero {
  id: number;
  nombre: string;
}

export interface RespuestaPeliculas {
  content: Pelicula[];
}

