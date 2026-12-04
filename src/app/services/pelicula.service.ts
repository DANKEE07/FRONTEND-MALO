import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RespuestaPeliculas } from '../modelos/pelicula';

@Injectable({
  providedIn: 'root'
})
export class PeliculaService {

  private apiUrl = 'http://localhost:8080/api/v1/peliculas';

  constructor(private http: HttpClient) { }

  obtenerPeliculas(): Observable<RespuestaPeliculas> {
    return this.http.get<RespuestaPeliculas>(this.apiUrl + '?page=0&size=100');
  }

}
