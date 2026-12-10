import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'cm-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <a class="skip-link" href="#contenido">Saltar al contenido</a>
    <header class="site-header">
      <div class="site-header__inner">
        <a class="brand" routerLink="/" aria-label="Classic Motor, inicio">
          <span class="brand__mark">CM</span>
          <span class="brand__text"><strong>CLASSIC MOTOR</strong><small>CLUB · DESDE 1984</small></span>
        </a>
        <button class="menu-toggle" type="button" (click)="menuOpen.set(!menuOpen())"
          [attr.aria-expanded]="menuOpen()" [attr.aria-label]="menuOpen() ? 'Cerrar menú' : 'Abrir menú'" aria-controls="navegacion-principal">☰</button>
        <nav id="navegacion-principal" class="site-nav" [class.site-nav--open]="menuOpen()" aria-label="Navegación principal">
          <a routerLink="/" routerLinkActive="site-nav__link--active" [routerLinkActiveOptions]="{exact:true}" (click)="menuOpen.set(false)">Inicio</a>
          <a routerLink="/vehiculos" routerLinkActive="site-nav__link--active" (click)="menuOpen.set(false)">Vehículos</a>
          <a routerLink="/itinerario" routerLinkActive="site-nav__link--active" (click)="menuOpen.set(false)">Itinerario</a>
          <a routerLink="/inscripcion" routerLinkActive="site-nav__link--active" (click)="menuOpen.set(false)">Inscripción</a>
          <a routerLink="/guia-estilo" routerLinkActive="site-nav__link--active" (click)="menuOpen.set(false)">Guía de estilo</a>
        </nav>
      </div>
    </header>
  `
})
export class HeaderComponent {
  readonly menuOpen = signal(false);
}