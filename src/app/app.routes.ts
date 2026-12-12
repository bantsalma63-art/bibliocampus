import { Routes } from '@angular/router';
import { Accueil } from './pages/accueil/accueil';
import { Catalogue } from './pages/catalogue/catalogue';
import { Actualites } from './pages/actualites/actualites';
import { Inscription } from './pages/inscription/inscription';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
  { path: '', component: Accueil, title: 'BiblioCampus – Accueil' },
  { path: 'catalogue', component: Catalogue, title: 'Catalogue – BiblioCampus' },
  { path: 'actualites', component: Actualites, title: 'Actualités – BiblioCampus' },
  { path: 'inscription', component: Inscription, title: 'Inscription – BiblioCampus' },
  { path: 'contact', component: Contact, title: 'Contact – BiblioCampus' },
];