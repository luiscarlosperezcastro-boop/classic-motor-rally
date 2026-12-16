import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay } from 'rxjs';

export interface Vehicle {
  id: number;
  brand: string;
  model: string;
  year: number;
  category: string;
  power: string;
  history: string;
  image: string;
  alt: string;
  origin: string;
  engine: string;
  displacement: string;
  transmission: string;
  drivetrain: string;
  topSpeed: string;
  acceleration: string;
  weight: string;
  description: string;
  highlights: string[];
  featured: boolean;
}

@Injectable({ providedIn: 'root' })
export class VehicleService {
  private readonly http = inject(HttpClient);
  private readonly vehicles$ = this.http.get<Vehicle[]>('assets/data/vehicles.json').pipe(shareReplay(1));

  getAll(): Observable<Vehicle[]> {
    return this.vehicles$;
  }
}
