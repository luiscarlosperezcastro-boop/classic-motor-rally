import { Component } from '@angular/core';

interface Swatch { token: string; name: string; hex: string; use: string; }

@Component({
  standalone: true,
  template: `
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow eyebrow--light">SISTEMA DE DISEÑO</p>
        <h1 class="page-hero__title">Guía de <em class="page-hero__accent">estilo</em></h1>
        <p class="page-hero__text">Tokens y componentes que definen la identidad Classic Motor, mostrados en vivo desde <code>_variables.scss</code>.</p>
      </div>
    </section>

    <div class="container">
      <section class="style-block" aria-labelledby="sg-colors">
        <p class="eyebrow">01 / PALETA CROMÁTICA</p>
        <h2 id="sg-colors" class="heading">Colores con carácter</h2>
        <div class="swatch-grid">
          @for (color of colors; track color.token) {
            <article class="swatch">
              <div class="swatch__color" [style.background]="'var(--color-' + color.token + ')'"></div>
              <strong class="swatch__name">{{ color.name }}</strong>
              <code class="swatch__token">$color-{{ color.token }} · {{ color.hex }}</code>
              <small class="swatch__use">{{ color.use }}</small>
            </article>
          }
        </div>
      </section>

      <section class="style-block" aria-labelledby="sg-type">
        <p class="eyebrow">02 / JERARQUÍA TIPOGRÁFICA</p>
        <h2 id="sg-type" class="heading">Una voz atemporal</h2>
        <div class="type-sample">
          <span class="type-sample__label">Display · Playfair Display 54px</span>
          <p class="type-sample__display">La historia sigue viva.</p>
          <span class="type-sample__label">Heading 2 · Playfair Display 36px</span>
          <p class="type-sample__heading">Elegancia en movimiento</p>
          <span class="type-sample__label">Heading 3 · Playfair Display 21px</span>
          <p class="type-sample__subheading">Precisión en cada kilómetro</p>
          <span class="type-sample__label">Body · DM Sans 15px</span>
          <p class="type-sample__body">Una tipografía clara y funcional para acompañar una experiencia visual cuidada y accesible.</p>
          <span class="type-sample__label">Etiqueta · DM Sans 10px mayúsculas</span>
          <p class="type-sample__caption">Edición 01 · 2026</p>
        </div>
      </section>

      <section class="style-block" aria-labelledby="sg-buttons">
        <p class="eyebrow">03 / BOTONES Y ESTADOS</p>
        <h2 id="sg-buttons" class="heading">Acciones del sistema</h2>
        <div class="state-table">
          @for (variant of buttonVariants; track variant.modifier) {
            <div class="state-table__row">
              <span class="state-table__name">{{ variant.name }} · .button--{{ variant.modifier }}</span>
              <div class="state-table__states">
                <button type="button" [class]="'button button--' + variant.modifier">Normal</button>
                <button type="button" [class]="'button button--' + variant.modifier + ' button--demo-hover'">Hover</button>
                <button type="button" [class]="'button button--' + variant.modifier + ' button--demo-focus'">Focus</button>
                <button type="button" [class]="'button button--' + variant.modifier + ' button--demo-active'">Active</button>
                <button type="button" [class]="'button button--' + variant.modifier" disabled>Disabled</button>
              </div>
            </div>
          }
        </div>
        <p class="style-block__hint">Los estados están forzados para poder verlos a la vez. El botón «Normal» responde de verdad al cursor y a la navegación con Tab (:hover, :focus-visible, :active).</p>
      </section>

      <section class="style-block" aria-labelledby="sg-components">
        <p class="eyebrow">04 / COMPONENTES BASE</p>
        <h2 id="sg-components" class="heading">Detalles del lenguaje visual</h2>
        <div class="component-samples">
          <article class="sample-card">
            <span class="eyebrow">ETIQUETA</span>
            <h3 class="sample-card__title">Tarjeta de vehículo</h3>
            <p class="sample-card__text">Superficie clara, borde sutil y jerarquía tipográfica.</p>
          </article>
          <label class="field">Campo de formulario
            <input class="field__control" type="text" placeholder="Texto de ejemplo">
            <small class="field__error">Mensaje de error de validación</small>
          </label>
          <div class="sample-card">
            <span class="badge">1973</span>&nbsp;<span class="badge badge--soft">Clásico · 1970</span>
            <ul class="sample-card__tags tag-list" aria-label="Ejemplo de etiquetas">
              <li class="tag-list__item">Rally</li><li class="tag-list__item">Gran Turismo</li>
            </ul>
            <p class="sample-card__link"><a class="text-link" href="#sg-components">Enlace de texto →</a></p>
          </div>
        </div>
      </section>

      <section class="style-block" aria-labelledby="sg-spacing">
        <p class="eyebrow">05 / ESPACIADO</p>
        <h2 id="sg-spacing" class="heading">Ritmo y proporción</h2>
        <ul class="spacing-samples">
          @for (space of spaces; track space.token) {
            <li class="spacing-samples__item"><code>$space-{{ space.token }} · {{ space.px }}</code><span [class]="'spacing-samples__bar spacing-samples__bar--' + space.token"></span></li>
          }
        </ul>
      </section>
    </div>
  `
})
export class StyleGuideComponent {
  readonly colors: Swatch[] = [
    { token: 'racing', name: 'Racing Green', hex: '#173B2D', use: 'Color principal' },
    { token: 'leather', name: 'Cuero', hex: '#8B5E3C', use: 'Acentos cálidos' },
    { token: 'burgundy', name: 'Burdeos', hex: '#6E2638', use: 'Errores y detalles' },
    { token: 'gold', name: 'Oro envejecido', hex: '#C7A66A', use: 'Botones y foco' },
    { token: 'chrome', name: 'Cromado', hex: '#C9CDD1', use: 'Líneas y brillos' },
    { token: 'ivory', name: 'Marfil', hex: '#F4F0E7', use: 'Fondos secundarios' },
    { token: 'paper', name: 'Papel', hex: '#FBFAF6', use: 'Fondo base' },
    { token: 'ink', name: 'Carbón', hex: '#252724', use: 'Texto principal' }
  ];
  readonly buttonVariants = [
    { name: 'Principal', modifier: 'dark' },
    { name: 'Destacado', modifier: 'gold' },
    { name: 'Secundario', modifier: 'outline' }
  ];
  readonly spaces = [
    { token: 1, px: '8px' }, { token: 2, px: '16px' }, { token: 3, px: '24px' },
    { token: 4, px: '32px' }, { token: 5, px: '48px' }, { token: 6, px: '72px' }
  ];
}
