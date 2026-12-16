import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { CatalogComponent } from './pages/catalog.component';
import { ScheduleComponent } from './pages/schedule.component';
import { RegisterComponent } from './pages/register.component';
import { VehicleDetailComponent } from './pages/vehicle-detail.component';
import { StyleGuideComponent } from './pages/style-guide.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Inicio | Classic Motor' },
  { path: 'vehiculos', component: CatalogComponent, title: 'Vehículos | Classic Motor' },
  { path: 'vehiculos/:id', component: VehicleDetailComponent, title: 'Ficha del vehículo | Classic Motor' },
  { path: 'itinerario', component: ScheduleComponent, title: 'Itinerario | Classic Motor' },
  { path: 'inscripcion', component: RegisterComponent, title: 'Inscripción | Classic Motor' },
  { path: 'guia-estilo', component: StyleGuideComponent, title: 'Guía de estilo | Classic Motor' },
  { path: '**', redirectTo: '' }
];