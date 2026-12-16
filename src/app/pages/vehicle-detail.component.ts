import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { Vehicle, VehicleService } from '../data/vehicle.service';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (loading()) {
      <section class="section container"><p class="notice">Cargando ficha…</p></section>
    } @else if (error()) {
      <section class="section container"><p class="notice">No se ha podido cargar la ficha. Comprueba que el servidor está activo.</p></section>
    } @else if (!vehicle()) {
      <section class="section container">
        <p class="notice">No existe ningún vehículo con esta referencia.</p>
        <p><a class="button button--dark" routerLink="/vehiculos">Volver al catálogo</a></p>
      </section>
    } @else {
      @let v = vehicle()!;
      <section class="page-hero">
        <div class="container">
          <nav class="breadcrumb" aria-label="Ruta de navegación">
            <a class="breadcrumb__link" routerLink="/vehiculos">Vehículos</a><span aria-hidden="true">/</span><span aria-current="page">{{ v.brand }} {{ v.model }}</span>
          </nav>
          <p class="eyebrow eyebrow--light">{{ v.brand }} · {{ v.category }}</p>
          <h1 class="page-hero__title">{{ v.model }} <em class="page-hero__accent">{{ v.year }}</em></h1>
          <p class="page-hero__text">{{ v.history }}</p>
        </div>
      </section>

      <section class="section container vehicle-detail" aria-label="Ficha del vehículo">
        <figure class="vehicle-detail__media">
          <img class="vehicle-detail__image" [src]="v.image" [alt]="v.alt">
          <figcaption class="vehicle-detail__caption">{{ v.brand }} {{ v.model }} · {{ v.origin }}</figcaption>
        </figure>

        <article class="vehicle-detail__info" aria-labelledby="specs-title">
          <p class="eyebrow">FICHA TÉCNICA</p>
          <h2 id="specs-title" class="heading heading--md">Características</h2>
          <ul class="key-stats" aria-label="Datos principales">
            <li class="key-stats__item"><strong class="key-stats__value">{{ v.power }}</strong><span class="key-stats__label">Potencia</span></li>
            <li class="key-stats__item"><strong class="key-stats__value">{{ v.topSpeed }}</strong><span class="key-stats__label">Velocidad máx.</span></li>
            <li class="key-stats__item"><strong class="key-stats__value">{{ v.weight }}</strong><span class="key-stats__label">Peso</span></li>
          </ul>
          <dl class="spec-list">
            <div class="spec-list__row"><dt class="spec-list__term">Marca</dt><dd class="spec-list__value">{{ v.brand }}</dd></div>
            <div class="spec-list__row"><dt class="spec-list__term">Modelo</dt><dd class="spec-list__value">{{ v.model }}</dd></div>
            <div class="spec-list__row"><dt class="spec-list__term">Año</dt><dd class="spec-list__value">{{ v.year }}</dd></div>
            <div class="spec-list__row"><dt class="spec-list__term">Categoría</dt><dd class="spec-list__value">{{ v.category }}</dd></div>
            <div class="spec-list__row"><dt class="spec-list__term">Origen</dt><dd class="spec-list__value">{{ v.origin }}</dd></div>
            <div class="spec-list__row"><dt class="spec-list__term">Motor</dt><dd class="spec-list__value">{{ v.engine }}</dd></div>
            <div class="spec-list__row"><dt class="spec-list__term">Cilindrada</dt><dd class="spec-list__value">{{ v.displacement }}</dd></div>
            <div class="spec-list__row"><dt class="spec-list__term">Transmisión</dt><dd class="spec-list__value">{{ v.transmission }}</dd></div>
            <div class="spec-list__row"><dt class="spec-list__term">Tracción</dt><dd class="spec-list__value">{{ v.drivetrain }}</dd></div>
            <div class="spec-list__row"><dt class="spec-list__term">Aceleración</dt><dd class="spec-list__value">{{ v.acceleration }}</dd></div>
          </dl>
        </article>

        <article class="vehicle-detail__story" aria-labelledby="story-title">
          <p class="eyebrow">HISTORIA</p>
          <h2 id="story-title" class="heading heading--md">Sobre este <em class="heading__accent">modelo</em></h2>
          <p class="vehicle-detail__text">{{ v.description }}</p>
          <ul class="vehicle-detail__tags tag-list" aria-label="Aspectos destacados">
            @for (item of v.highlights; track item) { <li class="tag-list__item">{{ item }}</li> }
          </ul>
          <a class="button button--gold" routerLink="/inscripcion">Inscribir un vehículo</a>
        </article>
      </section>

      <nav class="vehicle-pager container" aria-label="Otros vehículos">
        @if (prev(); as p) {
          <a class="vehicle-pager__link" [routerLink]="['/vehiculos', p.id]"><span class="vehicle-pager__label">← Anterior</span><span class="vehicle-pager__name">{{ p.brand }} {{ p.model }}</span></a>
        } @else { <span></span> }
        <a class="vehicle-pager__all text-link" routerLink="/vehiculos">Ver todo el catálogo</a>
        @if (next(); as n) {
          <a class="vehicle-pager__link vehicle-pager__link--next" [routerLink]="['/vehiculos', n.id]"><span class="vehicle-pager__label">Siguiente →</span><span class="vehicle-pager__name">{{ n.brand }} {{ n.model }}</span></a>
        } @else { <span></span> }
      </nav>
    }
  `
})
export class VehicleDetailComponent {
  private readonly title = inject(Title);
  /** Parámetro :id de la ruta (withComponentInputBinding). */
  readonly id = input.required<string>();

  readonly vehicles = signal<Vehicle[]>([]);
  readonly loading = signal(true);
  readonly error = signal(false);

  private readonly index = computed(() => this.vehicles().findIndex(v => v.id === Number(this.id())));
  readonly vehicle = computed(() => this.vehicles()[this.index()] ?? null);
  readonly prev = computed(() => this.index() > 0 ? this.vehicles()[this.index() - 1] : null);
  readonly next = computed(() => {
    const i = this.index();
    return i >= 0 && i < this.vehicles().length - 1 ? this.vehicles()[i + 1] : null;
  });

  constructor() {
    effect(() => {
      const v = this.vehicle();
      if (v) this.title.setTitle(`${v.brand} ${v.model} | Classic Motor`);
    });
    inject(VehicleService).getAll().subscribe({
      next: data => { this.vehicles.set(data); this.loading.set(false); },
      error: () => { this.error.set(true); this.loading.set(false); }
    });
  }

}
