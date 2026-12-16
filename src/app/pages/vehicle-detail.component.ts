import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { Vehicle, VehicleService } from '../data/vehicle.service';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (loading()) {
      <section class="container section-pad"><p class="notice">Cargando ficha…</p></section>
    } @else if (error()) {
      <section class="container section-pad"><p class="notice">No se ha podido cargar la ficha. Comprueba que el servidor está activo.</p></section>
    } @else if (!vehicle()) {
      <section class="container section-pad vehicle-missing">
        <p class="notice">No existe ningún vehículo con esta referencia.</p>
        <a class="button button--dark" routerLink="/vehiculos">Volver al catálogo</a>
      </section>
    } @else {
      @let v = vehicle()!;
      <section class="page-hero page-hero--compact vehicle-hero">
        <div class="container">
          <nav class="breadcrumb" aria-label="Ruta de navegación">
            <a routerLink="/vehiculos">Vehículos</a><span aria-hidden="true">/</span><span aria-current="page">{{ v.brand }} {{ v.model }}</span>
          </nav>
          <p class="eyebrow eyebrow--light">{{ v.brand }} · {{ v.category }}</p>
          <h1>{{ v.model }} <em>{{ v.year }}</em></h1>
          <p>{{ v.history }}</p>
        </div>
      </section>

      <section class="container section-pad vehicle-detail">
        <figure class="vehicle-detail__media">
          <img [src]="v.image" [alt]="v.alt">
          <figcaption>{{ v.brand }} {{ v.model }} · {{ v.origin }}</figcaption>
        </figure>

        <div class="vehicle-detail__info">
          <p class="eyebrow">FICHA TÉCNICA</p>
          <h2>Características</h2>
          <ul class="vehicle-detail__key" aria-label="Datos principales">
            <li><strong>{{ v.power }}</strong><span>Potencia</span></li>
            <li><strong>{{ v.topSpeed }}</strong><span>Velocidad máx.</span></li>
            <li><strong>{{ v.weight }}</strong><span>Peso</span></li>
          </ul>
          <dl class="spec-list">
            <div><dt>Marca</dt><dd>{{ v.brand }}</dd></div>
            <div><dt>Modelo</dt><dd>{{ v.model }}</dd></div>
            <div><dt>Año</dt><dd>{{ v.year }}</dd></div>
            <div><dt>Categoría</dt><dd>{{ v.category }}</dd></div>
            <div><dt>Origen</dt><dd>{{ v.origin }}</dd></div>
            <div><dt>Motor</dt><dd>{{ v.engine }}</dd></div>
            <div><dt>Cilindrada</dt><dd>{{ v.displacement }}</dd></div>
            <div><dt>Transmisión</dt><dd>{{ v.transmission }}</dd></div>
            <div><dt>Tracción</dt><dd>{{ v.drivetrain }}</dd></div>
            <div><dt>Aceleración</dt><dd>{{ v.acceleration }}</dd></div>
          </dl>
        </div>

        <div class="vehicle-detail__story">
          <p class="eyebrow">HISTORIA</p>
          <h2>Sobre este <em>modelo</em></h2>
          <p>{{ v.description }}</p>
          <ul class="vehicle-detail__highlights">
            @for (item of v.highlights; track item) { <li>{{ item }}</li> }
          </ul>
          <a class="button button--gold" routerLink="/inscripcion">Inscribir un vehículo</a>
        </div>
      </section>

      <nav class="container vehicle-pager" aria-label="Otros vehículos">
        @if (prev(); as p) {
          <a class="vehicle-pager__link" [routerLink]="['/vehiculos', p.id]"><small>← Anterior</small><span>{{ p.brand }} {{ p.model }}</span></a>
        } @else { <span></span> }
        <a class="text-link" routerLink="/vehiculos">Ver todo el catálogo</a>
        @if (next(); as n) {
          <a class="vehicle-pager__link vehicle-pager__link--next" [routerLink]="['/vehiculos', n.id]"><small>Siguiente →</small><span>{{ n.brand }} {{ n.model }}</span></a>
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
