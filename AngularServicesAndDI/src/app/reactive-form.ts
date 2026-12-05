import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskStore } from './task-store';
import { COURSE_PATTERN, noBlank, titleNotTaken } from './validators';

@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule],
  template: `
    <h3>Reactive form</h3>
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <input formControlName="course" placeholder="Course (COMP433)" />
      @let course = form.controls.course;
      @if (course.touched && course.errors; as e) {
        <small class="error">
          @if (e['required']) { Course is required. }
          @if (e['pattern']) { Use a code like COMP433. }
        </small>
      }

      <input formControlName="title" placeholder="Task title" />
      @let title = form.controls.title;
      @if (title.touched && title.errors; as e) {
        <small class="error">
          @if (e['required']) { Title is required. }
          @if (e['minlength']) { At least 3 characters. }
          @if (e['blank']) { Title cannot be only spaces. }
          @if (e['taken']) { That task already exists. }
        </small>
      }

      <button type="submit" [disabled]="store.isFull()">Add</button>
      @if (store.isFull()) {
        <small class="error">Limit of {{ store.max }} tasks reached.</small>
      }
    </form>
  `,
})
export class ReactiveForm {
  protected store = inject(TaskStore); // Day 16: the same shared service

  // The form model is built in the class. Each entry is [startingValue, validators].
  protected form = inject(FormBuilder).nonNullable.group({
    course: ['', [Validators.required, Validators.pattern(COURSE_PATTERN)]],
    title: [
      '',
      [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(100),
        noBlank, // custom validator
        titleNotTaken(this.store), // custom validator that uses a service
      ],
    ],
  });

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // show every error at once
      return;
    }
    const { course, title } = this.form.getRawValue();
    if (this.store.add(course, title)) this.form.reset();
  }
}