import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { TaskStore } from './task-store';

export const COURSE_PATTERN = /^[A-Z]{4}\d{3,4}$/; // e.g. COMP433

// Custom validator: null = valid, an object = invalid.
// Validators.required accepts "   " (only spaces), this one does not.
export const noBlank: ValidatorFn = (control: AbstractControl): ValidationErrors | null =>
  typeof control.value === 'string' && control.value.length > 0 && control.value.trim() === ''
    ? { blank: true }
    : null;

// A validator built from a service (Day 16 meets Day 17):
// it asks the shared TaskStore whether the title already exists.
export function titleNotTaken(store: TaskStore): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '').trim().toLowerCase();
    return value && store.tasks().some((t) => t.title.toLowerCase() === value)
      ? { taken: true }
      : null;
  };
}