import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem { path: string; label: string; exact?: boolean; }

@Component({
  selector: 'cm-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <a class="skip-link" href="#contenido">Saltar al contenido</a>
    <header class="site-header">
      <div class="site-header__inner container">
        <a class="brand" routerLink="/" aria-label="Classic Motor, inicio">
          <span class="brand__mark" aria-hidden="true">CM</span>
          <span class="brand__text"><strong class="brand__name">CLASSIC MOTOR</strong><small class="brand__tagline">CLUB · DESDE 1984</small></span>
        </a>
        <button class="menu-toggle" type="button" (click)="menuOpen.set(!menuOpen())"
          [attr.aria-expanded]="menuOpen()" [attr.aria-label]="menuOpen() ? 'Cerrar menú' : 'Abrir menú'"
          aria-controls="navegacion-principal">{{ menuOpen() ? '✕' : '☰' }}</button>
        <nav id="navegacion-principal" class="site-nav" [class.site-nav--open]="menuOpen()" aria-label="Navegación principal">
          @for (item of navItems; track item.path) {
            <a class="site-nav__link" [routerLink]="item.path" routerLinkActive="site-nav__link--active"
              [routerLinkActiveOptions]="{ exact: !!item.exact }" ariaCurrentWhenActive="page"
              (click)="menuOpen.set(false)">{{ item.label }}</a>
          }
        </nav>
      </div>
    </header>
  `
})
export class HeaderComponent {
  readonly menuOpen = signal(false);
  readonly navItems: NavItem[] = [
    { path: '/', label: 'Inicio', exact: true },
    { path: '/vehiculos', label: 'Vehículos' },
    { path: '/itinerario', label: 'Itinerario' },
    { path: '/inscripcion', label: 'Inscripción' },
    { path: '/guia-estilo', label: 'Guía de estilo' }
  ];
}
