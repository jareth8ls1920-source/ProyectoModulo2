import { Directive, Input } from '@angular/core';
import {
  AbstractControl,
  NG_VALIDATORS,
  ValidationErrors,
  Validator,
} from '@angular/forms';

/**
 * Validador PERSONALIZADO implementado como directiva de Angular.
 *
 * Se aplica con el atributo `appSearchTerm` sobre un control con ngModel.
 * Reglas:
 *   - longitud mínima configurable (por defecto 3 caracteres)
 *   - no se permiten símbolos especiales (solo letras, números y espacios)
 *
 * Devuelve errores con las claves `minLengthTerm` y `invalidChars`,
 * que la plantilla usa para mostrar mensajes al usuario.
 */
@Directive({
  selector: '[appSearchTerm]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: SearchTermValidatorDirective,
      multi: true,
    },
  ],
})
export class SearchTermValidatorDirective implements Validator {
  /** Longitud mínima requerida. Uso: appSearchTerm="4" */
  @Input('appSearchTerm') minLength: number | string = 3;

  private readonly allowed = /^[\p{L}\p{N}\s]*$/u;

  validate(control: AbstractControl): ValidationErrors | null {
    const value: string = (control.value ?? '').toString().trim();

    // Campo vacío: no es un error de este validador (permite búsqueda vacía).
    if (value.length === 0) {
      return null;
    }

    const errors: ValidationErrors = {};
    const min = Number(this.minLength) || 3;

    if (value.length < min) {
      errors['minLengthTerm'] = { requiredLength: min, actualLength: value.length };
    }

    if (!this.allowed.test(value)) {
      errors['invalidChars'] = true;
    }

    return Object.keys(errors).length ? errors : null;
  }
}
