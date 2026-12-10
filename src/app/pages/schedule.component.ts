import { Component } from '@angular/core';

@Component({
  standalone: true,
  template: `
    <section class="page-hero page-hero--compact"><div class="container"><p class="eyebrow eyebrow--light">EL DÍA DEL RALLY</p><h1>Itinerario <em>oficial</em></h1><p>Una jornada diseñada para disfrutar cada momento y cada kilómetro.</p></div></section>
    <section class="container section-pad schedule-layout">
      <div><p class="eyebrow">PROGRAMA DE LA JORNADA</p><h2>Un día sobre<br><em>ruedas.</em></h2><div class="timeline">
        @for (item of events; track item.time) { <article class="timeline__item"><time>{{ item.time }}</time><div><span class="timeline__dot"></span><h3>{{ item.title }}</h3><p>{{ item.description }}</p></div></article> }
      </div></div>
      <aside class="route-panel"><p class="eyebrow">RECORRIDO PREVISTO</p><h3>Ruta de regularidad</h3><p>Salida y llegada en Mejorada del Campo. El recorrido definitivo se confirmará a los participantes antes del evento.</p><div class="route-map"><div class="route-map__road route-map__road--one"></div><div class="route-map__road route-map__road--two"></div><span class="route-map__point route-map__point--start">1</span><span class="route-map__point route-map__point--mid">2</span><span class="route-map__point route-map__point--end">3</span><span class="route-map__label route-map__label--start">SALIDA</span><span class="route-map__label route-map__label--mid">CONTROL</span><span class="route-map__label route-map__label--end">META</span></div><ul class="route-legend"><li><b>01</b> Concentración y salida</li><li><b>02</b> Tramo de regularidad y control</li><li><b>03</b> Llegada y exposición</li></ul><a class="button button--dark button--full" href="https://www.google.com/maps/search/?api=1&query=Mejorada+del+Campo+Madrid" target="_blank" rel="noopener">Consultar zona en Maps ↗</a><small class="route-panel__note">Mapa esquemático orientativo, no navegable.</small></aside>
    </section>
  `,
})
export class ScheduleComponent {
  readonly events = [
    { time: '09:00', title: 'Recepción y acreditaciones', description: 'Bienvenida a los participantes, entrega de dorsales y parque cerrado.' },
    { time: '10:00', title: 'Presentación de vehículos', description: 'Exposición de los automóviles y encuentro con sus propietarios.' },
    { time: '11:00', title: 'Salida del rally', description: 'Inicio de la ruta de regularidad por los tramos previstos.' },
    { time: '13:30', title: 'Llegada y concentración', description: 'Regreso al punto de encuentro y exposición de los vehículos.' },
    { time: '14:30', title: 'Clausura y reconocimientos', description: 'Entrega de recuerdos y cierre de la jornada.' }
  ];
}