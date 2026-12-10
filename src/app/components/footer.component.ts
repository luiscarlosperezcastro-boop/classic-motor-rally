import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'cm-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="site-footer">
      <div class="site-footer__inner">
        <div><a class="footer-brand" routerLink="/">CLASSIC MOTOR</a><p>Celebrando la historia del automóvil.</p></div>
        <div class="site-footer__links"><a routerLink="/vehiculos">Catálogo</a><a routerLink="/itinerario">Programa</a><a routerLink="/inscripcion">Inscripción</a></div>
        <p class="site-footer__copy">© 2026 Classic Motor Club · Proyecto académico DIW-T1</p>
      </div>
    </footer>
  `
})
export class FooterComponent {}