import { Component } from '@angular/core';

interface ScheduleEvent { time: string; title: string; description: string; }

@Component({
  standalone: true,
  template: `
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow eyebrow--light">EL DÍA DEL RALLY</p>
        <h1 class="page-hero__title">Itinerario <em class="page-hero__accent">oficial</em></h1>
        <p class="page-hero__text">Una jornada diseñada para disfrutar cada momento y cada kilómetro.</p>
      </div>
    </section>

    <section class="section container schedule" aria-label="Programa y recorrido">
      <div>
        <p class="eyebrow">PROGRAMA DE LA JORNADA</p>
        <h2 class="heading heading--flush">Un día sobre<br><em class="heading__accent">ruedas.</em></h2>
        <ol class="timeline" aria-label="Cronograma de actividades">
          @for (item of events; track item.time) {
            <li class="timeline__item">
              <time class="timeline__time" [attr.datetime]="item.time">{{ item.time }}</time>
              <article class="timeline__content">
                <span class="timeline__dot" aria-hidden="true"></span>
                <h3 class="timeline__title">{{ item.title }}</h3>
                <p class="timeline__text">{{ item.description }}</p>
              </article>
            </li>
          }
        </ol>
      </div>

      <aside class="route-panel" aria-labelledby="route-title">
        <p class="eyebrow">RECORRIDO PREVISTO</p>
        <h3 id="route-title" class="heading heading--sm">Ruta de regularidad</h3>
        <p class="route-panel__text">Salida y llegada en Mejorada del Campo. El recorrido definitivo se confirmará a los participantes antes del evento.</p>
        <div class="route-map" role="img" aria-label="Mapa esquemático de la ruta: 1 salida, 2 control de regularidad, 3 meta">
          <div class="route-map__road route-map__road--one"></div>
          <div class="route-map__road route-map__road--two"></div>
          <span class="route-map__point route-map__point--start">1</span>
          <span class="route-map__point route-map__point--mid">2</span>
          <span class="route-map__point route-map__point--end">3</span>
          <span class="route-map__label route-map__label--start">SALIDA</span>
          <span class="route-map__label route-map__label--mid">CONTROL</span>
          <span class="route-map__label route-map__label--end">META</span>
        </div>
        <ol class="route-legend">
          @for (stage of stages; track stage.number) {
            <li><span class="route-legend__number">{{ stage.number }}</span>{{ stage.label }}</li>
          }
        </ol>
        <a class="button button--dark button--full" href="https://www.google.com/maps/search/?api=1&query=Mejorada+del+Campo+Madrid" target="_blank" rel="noopener">
          Consultar zona en Maps <span aria-hidden="true">↗</span><span class="visually-hidden">(se abre en una pestaña nueva)</span>
        </a>
        <small class="route-panel__note">Mapa esquemático orientativo, no navegable.</small>
      </aside>
    </section>
  `
})
export class ScheduleComponent {
  readonly events: ScheduleEvent[] = [
    { time: '09:00', title: 'Recepción y acreditaciones', description: 'Bienvenida a los participantes, entrega de dorsales y parque cerrado.' },
    { time: '10:00', title: 'Presentación de vehículos', description: 'Exposición de los automóviles y encuentro con sus propietarios.' },
    { time: '11:00', title: 'Salida del rally', description: 'Inicio de la ruta de regularidad por los tramos previstos.' },
    { time: '13:30', title: 'Llegada y concentración', description: 'Regreso al punto de encuentro y exposición de los vehículos.' },
    { time: '14:30', title: 'Clausura y reconocimientos', description: 'Entrega de recuerdos y cierre de la jornada.' }
  ];
  readonly stages = [
    { number: '01', label: 'Concentración y salida' },
    { number: '02', label: 'Tramo de regularidad y control' },
    { number: '03', label: 'Llegada y exposición' }
  ];
}
