import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero">
      <img class="hero__image" src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2000&q=85" alt="Automóvil deportivo clásico recorriendo una carretera de montaña">
      <div class="hero__shade"></div>
      <div class="hero__content container">
        <p class="eyebrow eyebrow--light">CLASSIC MOTOR CLUB PRESENTA</p>
        <h1>I Rally &<br><em>Concentración Histórica</em></h1>
        <p class="hero__lead">Un encuentro con la historia, la elegancia y la pasión por el motor.</p>
        <div class="hero__actions"><a class="button button--gold" routerLink="/inscripcion">Participar en el rally <span>↗</span></a><a class="text-link text-link--light" routerLink="/itinerario">Descubrir el programa</a></div>
      </div>
      <div class="hero__stamp"><span>EDICIÓN</span><strong>01</strong><span>2026</span></div>
    </section>
    <section class="intro-section section-pad container">
      <div class="intro-section__heading"><p class="eyebrow">UNA JORNADA PARA RECORDAR</p><h2>La pasión por los<br><em>clásicos nunca pasa.</em></h2></div>
      <div class="intro-section__copy"><p>Reunimos vehículos que han marcado una época y a quienes mantienen viva su historia. Una jornada de conducción, compañerismo y precisión en cada kilómetro.</p><a class="text-link" routerLink="/vehiculos">Explorar vehículos <span>→</span></a></div>
    </section>
    <section class="featured section-pad">
      <div class="container">
        <div class="section-heading"><div><p class="eyebrow">PIEZAS CON HISTORIA</p><h2>Iconos del asfalto</h2></div><a class="text-link" routerLink="/vehiculos">Ver catálogo completo <span>→</span></a></div>
        <div class="featured__grid">
          <article class="feature-card"><img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80" alt="Automóvil clásico deportivo de colección"><div><span class="feature-card__year">1965 · GRAN TURISMO</span><h3>Elegancia atemporal</h3><p>Diseño, carácter y mecánica con personalidad.</p></div></article>
          <article class="feature-card"><img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80" alt="Detalle de un automóvil clásico"><div><span class="feature-card__year">1972 · DEPORTIVO</span><h3>Ingeniería con alma</h3><p>Máquinas creadas para disfrutar cada curva.</p></div></article>
          <article class="feature-card"><img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80" alt="Coche deportivo clásico en carretera"><div><span class="feature-card__year">1980 · CLÁSICO</span><h3>Legado sobre ruedas</h3><p>Historias que siguen escribiéndose en la carretera.</p></div></article>
        </div>
      </div>
    </section>
    <section class="meeting section-pad container">
      <div class="meeting__text"><p class="eyebrow">PUNTO DE ENCUENTRO</p><h2>El comienzo de<br><em>una gran ruta.</em></h2><p>La concentración y salida oficial tendrán lugar en la Plaza Mayor de Mejorada del Campo. Consulta la ubicación y planifica tu llegada.</p><a class="button button--dark" href="https://www.google.com/maps/search/?api=1&query=Plaza+Mayor+Mejorada+del+Campo" target="_blank" rel="noopener">Cómo llegar ↗</a></div>
      <a class="map-card" href="https://www.google.com/maps/search/?api=1&query=Plaza+Mayor+Mejorada+del+Campo" target="_blank" rel="noopener" aria-label="Abrir ubicación en Google Maps"><div class="map-card__grid"></div><span class="map-card__pin">✦</span><strong>PLAZA MAYOR</strong><small>MEJORADA DEL CAMPO · MADRID</small><span class="map-card__open">ABRIR MAPA ↗</span></a>
    </section>
    <section class="cta-band"><div class="container cta-band__inner"><div><p class="eyebrow eyebrow--light">PLAZAS LIMITADAS</p><h2>Tu clásico tiene una historia.<br><em>Ven a compartirla.</em></h2></div><a class="button button--gold" routerLink="/inscripcion">Inscríbete ahora ↗</a></div></section>
  `
})
export class HomeComponent {}