import { Component, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <section class="page-hero page-hero--compact"><div class="container"><p class="eyebrow eyebrow--light">FORMA PARTE DE LA HISTORIA</p><h1>Inscripción <em>de participantes</em></h1><p>Completa tus datos y los de tu vehículo para solicitar una plaza.</p></div></section>
    <section class="container section-pad register-layout">
      <div class="register-intro"><p class="eyebrow">SOLICITUD DE PARTICIPACIÓN</p><h2>Tu clásico,<br><em>en primera fila.</em></h2><p>Rellena el formulario con información veraz. Los campos marcados con * son obligatorios. Esta demostración valida los datos en el navegador y no envía información a un servidor.</p><div class="register-note"><strong>Antes de empezar</strong><p>Prepara los datos básicos del vehículo, su año de fabricación y una dirección de correo de contacto.</p></div></div>
      <form class="register-form" [formGroup]="form" (ngSubmit)="submit()" novalidate>
        <h3>01 / Datos del participante</h3>
        <div class="form-grid">
          <label>Nombre y apellidos *<input type="text" formControlName="name" placeholder="Tu nombre completo"><small class="field-error" [hidden]="!invalid('name')">Introduce al menos 3 caracteres.</small></label>
          <label>Correo electrónico *<input type="email" formControlName="email" placeholder="nombre@ejemplo.com"><small class="field-error" [hidden]="!invalid('email')">Introduce un correo válido.</small></label>
          <label>Teléfono *<input type="tel" formControlName="phone" placeholder="600 000 000"><small class="field-error" [hidden]="!invalid('phone')">Introduce un teléfono válido (9-15 dígitos).</small></label>
          <label>Localidad<input type="text" formControlName="town" placeholder="Tu localidad"></label>
        </div>
        <h3>02 / Datos del vehículo</h3>
        <div class="form-grid">
          <label>Marca *<input type="text" formControlName="brand" placeholder="Ej. Porsche"><small class="field-error" [hidden]="!invalid('brand')">Este campo es obligatorio.</small></label>
          <label>Modelo *<input type="text" formControlName="model" placeholder="Ej. 911"><small class="field-error" [hidden]="!invalid('model')">Este campo es obligatorio.</small></label>
          <label>Año de fabricación *<input type="number" formControlName="year" min="1900" max="2026" placeholder="1975"><small class="field-error" [hidden]="!invalid('year')">Indica un año entre 1900 y 2026.</small></label>
          <label>Categoría *<select formControlName="category"><option value="">Selecciona categoría</option><option>Clásico</option><option>Deportivo</option><option>Gran Turismo</option><option>Rally</option></select><small class="field-error" [hidden]="!invalid('category')">Selecciona una categoría.</small></label>
        </div>
        <label class="checkbox-label"><input type="checkbox" formControlName="privacy"> He leído y acepto las condiciones de participación y privacidad. *</label>
        <small class="field-error" [hidden]="!invalid('privacy')">Debes aceptar las condiciones para continuar.</small>
        <button class="button button--dark button--full" type="submit">Enviar solicitud de inscripción ↗</button>
        @if (submitted()) { <div class="success-message" role="status"><strong>¡Solicitud validada!</strong><p>Los datos son correctos. En esta versión académica no se envían ni almacenan en un servidor.</p></div> }
      </form>
    </section>
  `
})
export class RegisterComponent {
  readonly submitted = signal(false);
  readonly form;
  constructor(fb: FormBuilder) {
    this.form = fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9+()\s-]{9,18}$/)]],
      town: [''],
      brand: ['', Validators.required],
      model: ['', Validators.required],
      year: [null as number | null, [Validators.required, Validators.min(1900), Validators.max(2026)]],
      category: ['', Validators.required],
      privacy: [false, Validators.requiredTrue]
    });
  }
  invalid(name: string): boolean {
    const control = this.form.get(name);
    return !!control && control.invalid && (control.touched || this.formSubmitted);
  }
  private formSubmitted = false;
  submit(): void {
    this.formSubmitted = true;
    this.submitted.set(false);
    this.form.markAllAsTouched();
    if (this.form.valid) this.submitted.set(true);
  }
}