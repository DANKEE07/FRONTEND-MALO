import { Routes } from '@angular/router';
import { Cartelera } from './pages/cartelera/cartelera'

// cuando entre en localhost/cartelera Angular va a mostrar el componente Cartelera
export const routes: Routes = [
  { path: 'cartelera', component: Cartelera }
];
