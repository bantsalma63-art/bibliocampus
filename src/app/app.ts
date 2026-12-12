import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Entete } from './layout/entete/entete';
import { PiedDePage } from './layout/pied-de-page/pied-de-page';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Entete, PiedDePage],
  template: `
    <app-entete />
    <main class="min-h-[70vh]"><router-outlet /></main>
    <app-pied-de-page />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}