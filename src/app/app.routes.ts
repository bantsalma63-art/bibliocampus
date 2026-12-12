import { Routes } from '@angular/router';
import { Accueil } from './pages/accueil/accueil';

export const routes: Routes = [
  { path: '', component: Accueil, title: 'BiblioCampus – Accueil' },
  // les autres pages seront ajoutées au TP 2
];