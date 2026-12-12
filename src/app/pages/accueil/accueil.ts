import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Carrousel } from './carrousel/carrousel';

@Component({
  selector: 'app-accueil',
  imports: [RouterLink, Carrousel],
  templateUrl: './accueil.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Accueil {
  protected readonly stats = [
    { valeur: '12 500', libelle: 'Ouvrages disponibles' },
    { valeur: '3 200', libelle: 'Membres inscrits' },
    { valeur: '450', libelle: 'Nouvelles acquisitions' },
    { valeur: '7j/7', libelle: 'Accès en ligne' },
    { valeur: '25', libelle: 'Salles de lecture' },
  ];
}