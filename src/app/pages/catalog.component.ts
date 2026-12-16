import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Vehicle, VehicleService } from '../data/vehicle.service';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow eyebrow--light">EL GARAJE HISTÓRICO</p>
        <h1 class="page-hero__title">Vehículos <em class="page-hero__accent">participantes</em></h1>
        <p class="page-hero__text">Descubre las máquinas que forman parte de esta edición y entra en cada una para ver su ficha técnica.</p>
      </div>
    </section>

    <section class="section container catalog" aria-labelledby="catalog-title">
      <div class="catalog__toolbar">
        <div><p class="eyebrow">NUESTRA COLECCIÓN</p><h2 id="catalog-title" class="heading heading--flush">Unidades inscritas</h2></div>
        <div class="catalog__filters" role="search">
          <label class="field">Buscar marca o modelo
            <input class="field__control" type="search" placeholder="Ej. Porsche" [value]="query()"
              (input)="query.set($any($event.target).value)">
          </label>
          <label class="field">Filtrar por categoría
            <select class="field__control" [value]="category()" (change)="category.set($any($event.target).value)">
              <option value="Todas">Todas las categorías</option>
              @for (cat of categories(); track cat) { <option [value]="cat">{{ cat }}</option> }
            </select>
          </label>
        </div>
      </div>

      <p class="catalog__count" aria-live="polite">{{ filteredVehicles().length }} {{ filteredVehicles().length === 1 ? 'vehículo encontrado' : 'vehículos encontrados' }}</p>
      @if (loading()) { <p class="notice">Cargando catálogo…</p> }
      @if (error()) { <p class="notice">No se ha podido cargar el catálogo. Comprueba que el servidor está activo.</p> }

      <div class="vehicle-grid">
        @for (vehicle of filteredVehicles(); track vehicle.id) {
          <article class="vehicle-card">
            <div class="vehicle-card__media">
              <img class="vehicle-card__image" [src]="vehicle.image" [alt]="vehicle.alt" loading="lazy">
              <span class="vehicle-card__badge badge">{{ vehicle.year }}</span>
            </div>
            <div class="vehicle-card__body">
              <p class="vehicle-card__meta eyebrow">{{ vehicle.brand }} · {{ vehicle.category }}</p>
              <h3 class="vehicle-card__title"><a class="vehicle-card__link" [routerLink]="['/vehiculos', vehicle.id]">{{ vehicle.model }}</a></h3>
              <ul class="vehicle-card__specs" aria-label="Datos básicos">
                <li>◈ {{ vehicle.power }}</li><li>◷ {{ vehicle.year }}</li><li>⚑ {{ vehicle.origin }}</li>
              </ul>
              <p class="vehicle-card__text">{{ vehicle.history }}</p>
              <span class="vehicle-card__more" aria-hidden="true">Ver ficha técnica →</span>
            </div>
          </article>
        } @empty {
          @if (!loading() && !error()) { <p class="notice">No hay vehículos que coincidan con tu búsqueda.</p> }
        }
      </div>
    </section>
  `
})
export class CatalogComponent {
  readonly vehicles = signal<Vehicle[]>([]);
  readonly category = signal('Todas');
  readonly query = signal('');
  readonly loading = signal(true);
  readonly error = signal(false);

  /** Categorías disponibles, calculadas a partir de los datos. */
  readonly categories = computed(() => [...new Set(this.vehicles().map(v => v.category))].sort());

  /** Filtrado reactivo en tiempo real por categoría y texto. */
  readonly filteredVehicles = computed(() => {
    const selected = this.category();
    const text = this.query().trim().toLowerCase();
    return this.vehicles().filter(v =>
      (selected === 'Todas' || v.category === selected) &&
      (!text || `${v.brand} ${v.model}`.toLowerCase().includes(text))
    );
  });

  constructor() {
    inject(VehicleService).getAll().subscribe({
      next: data => { this.vehicles.set(data); this.loading.set(false); },
      error: () => { this.error.set(true); this.loading.set(false); }
    });
  }
}
