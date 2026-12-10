import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header.component';
import { FooterComponent } from './components/footer.component';

@Component({
  selector: 'cm-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  template: `
    <cm-header />
    <main id="contenido" class="app-main">
      <router-outlet />
    </main>
    <cm-footer />
  `
})
export class AppComponent {}