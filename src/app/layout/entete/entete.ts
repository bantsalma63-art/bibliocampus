import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-entete',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './entete.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Entete {
  protected readonly menuOuvert = signal(false);

  protected readonly liens = [
    { chemin: '/', libelle: 'Accueil' },
    { chemin: '/catalogue', libelle: 'Catalogue' },
    { chemin: '/actualites', libelle: 'Actualités' },
    { chemin: '/inscription', libelle: 'Inscription' },
    { chemin: '/contact', libelle: 'Contact' },
    { chemin: '/espace', libelle: 'Mon espace' },
  ];

  protected basculerMenu(): void {
    this.menuOuvert.update((ouvert) => !ouvert);
  }
}