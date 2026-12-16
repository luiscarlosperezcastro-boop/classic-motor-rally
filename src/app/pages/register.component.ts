import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow eyebrow--light">FORMA PARTE DE LA HISTORIA</p>
        <h1 class="page-hero__title">Inscripción <em class="page-hero__accent">de participantes</em></h1>
        <p class="page-hero__text">Completa tus datos y los de tu vehículo para solicitar una plaza.</p>
      </div>
    </section>

    <section class="section container register" aria-label="Formulario de inscripción">
      <div>
        <p class="eyebrow">SOLICITUD DE PARTICIPACIÓN</p>
        <h2 class="heading heading--flush">Tu clásico,<br><em class="heading__accent">en primera fila.</em></h2>
        <p class="register__text">Rellena el formulario con información veraz. Los campos marcados con * son obligatorios. Esta demostración valida los datos en el navegador y no envía información a un servidor.</p>
        <div class="register-note">
          <strong class="register-note__title">Antes de empezar</strong>
          <p class="register-note__text">Prepara los datos básicos del vehículo, su año de fabricación y una dirección de correo de contacto.</p>
        </div>
      </div>

      <form class="register-form" [formGroup]="form" (ngSubmit)="submit()" novalidate>
        <fieldset class="register-form__fieldset">
          <legend class="register-form__legend">01 / Datos del participante</legend>
          <div class="register-form__grid">
            <label class="field">Nombre y apellidos *
              <input class="field__control" type="text" formControlName="name" autocomplete="name" placeholder="Tu nombre completo" [attr.aria-invalid]="invalid('name')" aria-describedby="error-name">
              <small id="error-name" class="field__error" [hidden]="!invalid('name')">Introduce al menos 3 caracteres.</small>
            </label>
            <label class="field">Correo electrónico *
              <input class="field__control" type="email" formControlName="email" autocomplete="email" placeholder="nombre@ejemplo.com" [attr.aria-invalid]="invalid('email')" aria-describedby="error-email">
              <small id="error-email" class="field__error" [hidden]="!invalid('email')">Introduce un correo válido.</small>
            </label>
            <label class="field">Teléfono *
              <input class="field__control" type="tel" formControlName="phone" autocomplete="tel" placeholder="600 000 000" [attr.aria-invalid]="invalid('phone')" aria-describedby="error-phone">
              <small id="error-phone" class="field__error" [hidden]="!invalid('phone')">Introduce un teléfono válido (9 a 15 dígitos).</small>
            </label>
            <label class="field">Localidad
              <input class="field__control" type="text" formControlName="town" autocomplete="address-level2" placeholder="Tu localidad">
            </label>
          </div>
        </fieldset>

        <fieldset class="register-form__fieldset">
          <legend class="register-form__legend">02 / Datos del vehículo</legend>
          <div class="register-form__grid">
            <label class="field">Marca *
              <input class="field__control" type="text" formControlName="brand" placeholder="Ej. Porsche" [attr.aria-invalid]="invalid('brand')" aria-describedby="error-brand">
              <small id="error-brand" class="field__error" [hidden]="!invalid('brand')">Este campo es obligatorio.</small>
            </label>
            <label class="field">Modelo *
              <input class="field__control" type="text" formControlName="model" placeholder="Ej. 911" [attr.aria-invalid]="invalid('model')" aria-describedby="error-model">
              <small id="error-model" class="field__error" [hidden]="!invalid('model')">Este campo es obligatorio.</small>
            </label>
            <label class="field">Año de fabricación *
              <input class="field__control" type="number" formControlName="year" [min]="minYear" [max]="maxYear" placeholder="1975" [attr.aria-invalid]="invalid('year')" aria-describedby="error-year">
              <small id="error-year" class="field__error" [hidden]="!invalid('year')">Indica un año entre {{ minYear }} y {{ maxYear }} (vehículos de al menos 25 años).</small>
            </label>
            <label class="field">Categoría *
              <select class="field__control" formControlName="category" [attr.aria-invalid]="invalid('category')" aria-describedby="error-category">
                <option value="">Selecciona categoría</option>
                @for (cat of categories; track cat) { <option [value]="cat">{{ cat }}</option> }
              </select>
              <small id="error-category" class="field__error" [hidden]="!invalid('category')">Selecciona una categoría.</small>
            </label>
          </div>
        </fieldset>

        <div class="register-form__consent">
          <label class="field field--check">
            <input class="field__control" type="checkbox" formControlName="privacy" [attr.aria-invalid]="invalid('privacy')" aria-describedby="error-privacy">
            He leído y acepto las condiciones de participación y privacidad. *
          </label>
          <small id="error-privacy" class="field__error" [hidden]="!invalid('privacy')">Debes aceptar las condiciones para continuar.</small>
        </div>

        <button class="button button--dark button--full" type="submit">Enviar solicitud de inscripción <span aria-hidden="true">↗</span></button>
        @if (submitted()) {
          <div class="success-message" role="status">
            <strong>¡Solicitud validada!</strong>
            <p class="success-message__text">Los datos son correctos. En esta versión académica no se envían ni almacenan en un servidor.</p>
          </div>
        }
      </form>
    </section>
  `
})
export class RegisterComponent {
  readonly minYear = 1900;
  /** Se admiten vehículos con al menos 25 años de antigüedad (criterio de vehículo histórico). */
  readonly maxYear = 2001;
  readonly categories = ['Clásico', 'Deportivo', 'Gran Turismo', 'Rally'];
  readonly submitted = signal(false);
  private readonly formSubmitted = signal(false);

  readonly form = inject(FormBuilder).group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^\+?[0-9\s-]{9,15}$/)]],
    town: [''],
    brand: ['', Validators.required],
    model: ['', Validators.required],
    year: [null as number | null, [Validators.required, Validators.min(this.minYear), Validators.max(this.maxYear)]],
    category: ['', Validators.required],
    privacy: [false, Validators.requiredTrue]
  });

  invalid(name: string): boolean {
    const control = this.form.get(name);
    return !!control && control.invalid && (control.touched || this.formSubmitted());
  }

  submit(): void {
    this.formSubmitted.set(true);
    this.submitted.set(false);
    this.form.markAllAsTouched();
    if (this.form.valid) {
      this.submitted.set(true);
      this.form.reset({ privacy: false });
      this.formSubmitted.set(false);
    }
  }
}
