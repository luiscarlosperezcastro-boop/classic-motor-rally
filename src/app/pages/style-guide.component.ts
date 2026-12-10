import { Component } from '@angular/core';

@Component({
  standalone: true,
  template: `
    <section class="page-hero page-hero--compact"><div class="container"><p class="eyebrow eyebrow--light">SISTEMA DE DISEÑO</p><h1>Guía de <em>estilo</em></h1><p>Los elementos visuales que definen la identidad Classic Motor.</p></div></section>
    <section class="container section-pad style-guide">
      <div class="style-block"><p class="eyebrow">01 / PALETA CROMÁTICA</p><h2>Colores con carácter</h2><div class="swatch-grid">
        @for (color of colors; track color.name) { <article class="swatch"><div class="swatch__color" [style.background]="color.hex"></div><strong>{{ color.name }}</strong><code>{{ color.hex }}</code><small>{{ color.use }}</small></article> }
      </div></div>
      <div class="style-block"><p class="eyebrow">02 / JERARQUÍA TIPOGRÁFICA</p><h2>Una voz atemporal</h2><div class="type-sample"><span>DISPLAY / PLAYFAIR DISPLAY</span><h1>La historia sigue viva.</h1><span>HEADING / PLAYFAIR DISPLAY</span><h2>Elegancia en movimiento</h2><span>BODY / DM SANS</span><p>Una tipografía clara y funcional para acompañar una experiencia visual cuidada y accesible.</p></div></div>
      <div class="style-block"><p class="eyebrow">03 / BOTONES Y ESTADOS</p><h2>Acciones del sistema</h2><div class="button-samples"><button class="button button--dark">Principal</button><button class="button button--gold">Destacado</button><button class="button button--outline">Secundario</button><button class="button button--dark" disabled>Deshabilitado</button></div><p class="style-hint">Pasa el cursor o navega con Tab para comprobar los estados hover y focus-visible.</p></div>
      <div class="style-block"><p class="eyebrow">04 / COMPONENTES BASE</p><h2>Detalles del lenguaje visual</h2><div class="component-samples"><article class="sample-card"><span class="eyebrow">ETIQUETA</span><h3>Tarjeta de vehículo</h3><p>Superficie clara, borde sutil y jerarquía tipográfica.</p></article><label class="sample-input">Campo de formulario<input type="text" placeholder="Texto de ejemplo"></label><div class="sample-badge">CLÁSICO · 1970</div></div></div>
      <div class="style-block"><p class="eyebrow">05 / ESPACIADO Y FORMA</p><h2>Ritmo y proporción</h2><div class="spacing-samples"><span>4 px</span><i style="width:4px"></i><span>8 px</span><i style="width:8px"></i><span>16 px</span><i style="width:16px"></i><span>24 px</span><i style="width:24px"></i><span>40 px</span><i style="width:40px"></i></div></div>
    </section>
  `
})
export class StyleGuideComponent {
  readonly colors = [
    { name: 'Racing Green', hex: '#173B2D', use: 'Color principal' },
    { name: 'Cuero', hex: '#8B5E3C', use: 'Acentos cálidos' },
    { name: 'Burdeos', hex: '#6E2638', use: 'Detalles especiales' },
    { name: 'Oro envejecido', hex: '#C7A66A', use: 'Botones y detalles' },
    { name: 'Marfil', hex: '#F4F0E7', use: 'Fondos' },
    { name: 'Carbón', hex: '#252724', use: 'Texto principal' }
  ];
}