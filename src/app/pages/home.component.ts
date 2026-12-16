import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { VehicleService } from '../data/vehicle.service';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero" aria-labelledby="hero-title">
      <img class="hero__image" src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2000&q=85"
        alt="Automóvil deportivo clásico recorriendo una carretera de montaña" fetchpriority="high">
      <div class="hero__shade" aria-hidden="true"></div>
      <div class="hero__content container">
        <p class="eyebrow eyebrow--light">CLASSIC MOTOR CLUB PRESENTA</p>
        <h1 id="hero-title" class="hero__title">I Rally &amp;<br><em class="hero__accent">Concentración Histórica</em></h1>
        <p class="hero__lead">Un encuentro con la historia, la elegancia y la pasión por el motor.</p>
        <div class="hero__actions">
          <a class="button button--gold" routerLink="/inscripcion">Participar en el rally <span aria-hidden="true">↗</span></a>
          <a class="text-link text-link--light" routerLink="/itinerario">Descubrir el programa</a>
        </div>
      </div>
      <p class="hero__stamp" aria-label="Edición 01, 2026">
        <span class="hero__stamp-label">EDICIÓN</span><strong class="hero__stamp-number">01</strong><span class="hero__stamp-label">2026</span>
      </p>
    </section>

    <section class="section container intro" aria-labelledby="intro-title">
      <div>
        <p class="eyebrow">UNA JORNADA PARA RECORDAR</p>
        <h2 id="intro-title" class="heading heading--flush">La pasión por los<br><em class="heading__accent">clásicos nunca pasa.</em></h2>
      </div>
      <div>
        <p class="intro__text">Reunimos vehículos que han marcado una época y a quienes mantienen viva su historia. Una jornada de conducción, compañerismo y precisión en cada kilómetro.</p>
        <a class="text-link" routerLink="/vehiculos">Explorar vehículos <span aria-hidden="true">→</span></a>
      </div>
    </section>

    <section class="section section--tinted" aria-labelledby="featured-title">
      <div class="container">
        <div class="section-heading">
          <div><p class="eyebrow">PIEZAS CON HISTORIA</p><h2 id="featured-title" class="heading heading--flush">Vehículos destacados</h2></div>
          <a class="text-link" routerLink="/vehiculos">Ver catálogo completo <span aria-hidden="true">→</span></a>
        </div>
        <div class="featured-grid">
          @for (vehicle of featured(); track vehicle.id) {
            <article class="feature-card">
              <img class="feature-card__image" [src]="vehicle.image" [alt]="vehicle.alt" loading="lazy">
              <div class="feature-card__body">
                <span class="feature-card__meta">{{ vehicle.year }} · {{ vehicle.category }}</span>
                <h3 class="feature-card__title"><a class="feature-card__link" [routerLink]="['/vehiculos', vehicle.id]">{{ vehicle.brand }} {{ vehicle.model }}</a></h3>
                <p class="feature-card__text">{{ vehicle.history }}</p>
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <section class="section container meeting" aria-labelledby="meeting-title">
      <div>
        <p class="eyebrow">PUNTO DE ENCUENTRO</p>
        <h2 id="meeting-title" class="heading heading--flush">El comienzo de<br><em class="heading__accent">una gran ruta.</em></h2>
        <p class="meeting__text">La concentración y salida oficial tendrán lugar en la Plaza Mayor de Mejorada del Campo (Madrid). Consulta la ubicación y planifica tu llegada.</p>
        <a class="button button--dark" href="https://www.google.com/maps/search/?api=1&query=Plaza+Mayor+Mejorada+del+Campo" target="_blank" rel="noopener">
          Cómo llegar <span aria-hidden="true">↗</span><span class="visually-hidden">(se abre en una pestaña nueva)</span>
        </a>
      </div>
      <div class="meeting__map">
        <iframe class="meeting__iframe" title="Mapa interactivo: Plaza Mayor de Mejorada del Campo"
          src="https://maps.google.com/maps?q=Plaza%20Mayor%2C%20Mejorada%20del%20Campo%2C%20Madrid&z=16&output=embed"
          loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
    </section>

    <section class="cta-band" aria-labelledby="cta-title">
      <div class="container cta-band__inner">
        <div>
          <p class="eyebrow eyebrow--light">PLAZAS LIMITADAS</p>
          <h2 id="cta-title" class="heading heading--light heading--flush">Tu clásico tiene una historia.<br><em class="heading__accent">Ven a compartirla.</em></h2>
        </div>
        <a class="button button--gold" routerLink="/inscripcion">Inscríbete ahora <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  `
})
export class HomeComponent {
  private readonly vehicles = toSignal(inject(VehicleService).getAll(), { initialValue: [] });
  /** Tres vehículos destacados tomados del JSON local. */
  readonly featured = computed(() => this.vehicles().filter(v => v.featured).slice(0, 3));
}
