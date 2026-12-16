import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'cm-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="site-footer">
      <div class="site-footer__inner container">
        <div>
          <a class="site-footer__brand" routerLink="/">CLASSIC MOTOR</a>
          <p class="site-footer__text">Celebrando la historia del automóvil.</p>
        </div>
        <nav class="site-footer__links" aria-label="Enlaces del pie de página">
          <a class="site-footer__link" routerLink="/vehiculos">Catálogo</a>
          <a class="site-footer__link" routerLink="/itinerario">Programa</a>
          <a class="site-footer__link" routerLink="/inscripcion">Inscripción</a>
          <a class="site-footer__link" routerLink="/guia-estilo">Guía de estilo</a>
        </nav>
        <p class="site-footer__copy">© {{ year }} Classic Motor Club · Proyecto académico DIW-T1</p>
      </div>
    </footer>
  `
})
export class FooterComponent {
  readonly year = 2026;
}
