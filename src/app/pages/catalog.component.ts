import { Component, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Vehicle {
  id: number; brand: string; model: string; year: number; category: string;
  power: string; history: string; image: string; alt: string;
}
@Component({
  standalone: true,
  template: `
    <section class="page-hero page-hero--compact"><div class="container"><p class="eyebrow eyebrow--light">EL GARAJE HISTÓRICO</p><h1>Vehículos <em>participantes</em></h1><p>Descubre las máquinas que forman parte de esta edición.</p></div></section>
    <section class="container section-pad catalog">
      <div class="catalog__toolbar"><div><p class="eyebrow">NUESTRA COLECCIÓN</p><h2>Unidades inscritas</h2></div>
        <label class="filter-label">Filtrar por categoría
          <select [value]="category()" (change)="category.set($any($event.target).value)"><option value="Todas">Todas las categorías</option><option value="Deportivo">Deportivo</option><option value="Gran Turismo">Gran Turismo</option><option value="Clásico">Clásico</option><option value="Rally">Rally</option></select>
        </label>
      </div>
      <div class="catalog__count">{{ filteredVehicles().length }} vehículos encontrados</div>
      @if (loading()) { <p class="notice">Cargando catálogo…</p> }
      @if (error()) { <p class="notice">No se ha podido cargar el catálogo. Comprueba que el servidor está activo.</p> }
      <div class="vehicle-grid">
        @for (vehicle of filteredVehicles(); track vehicle.id) {
          <article class="vehicle-card">
            <div class="vehicle-card__image"><img [src]="vehicle.image" [alt]="vehicle.alt"><span>{{ vehicle.year }}</span></div>
            <div class="vehicle-card__body"><p class="eyebrow">{{ vehicle.brand }} · {{ vehicle.category }}</p><h3>{{ vehicle.model }}</h3><div class="vehicle-card__specs"><span>◈ {{ vehicle.power }}</span><span>◷ {{ vehicle.year }}</span></div><p>{{ vehicle.history }}</p></div>
          </article>
        } @empty { <p class="notice">No hay vehículos para esta categoría.</p> }
      </div>
    </section>
  `
})
export class CatalogComponent {
  private readonly http = inject(HttpClient);
  readonly vehicles = signal<Vehicle[]>([]);
  readonly category = signal('Todas');
  readonly loading = signal(true);
  readonly error = signal(false);
  readonly filteredVehicles = computed(() => {
    const selected = this.category();
    return selected === 'Todas' ? this.vehicles() : this.vehicles().filter(v => v.category === selected);
  });
  constructor() {
    this.http.get<Vehicle[]>('assets/data/vehicles.json').subscribe({
      next: data => { this.vehicles.set(data); this.loading.set(false); },
      error: () => { this.error.set(true); this.loading.set(false); }
    });
  }
}