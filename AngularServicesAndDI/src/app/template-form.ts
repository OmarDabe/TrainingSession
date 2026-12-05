import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { TaskStore } from './task-store';

@Component({
  selector: 'app-template-form',
  imports: [FormsModule],
  template: `
    <h3>Template-driven form</h3>
    <form #f="ngForm" (ngSubmit)="onSubmit(f)">
      <input name="course" [(ngModel)]="model.course" #course="ngModel"
             required pattern="[A-Z]{4}[0-9]{3,4}" placeholder="Course (COMP433)" />
      @if (course.invalid && (course.dirty || course.touched)) {
        <small class="error">
          @if (course.errors?.['required']) { Course is required. }
          @if (course.errors?.['pattern']) { Use a code like COMP433. }
        </small>
      }

      <input name="title" [(ngModel)]="model.title" #title="ngModel"
             required minlength="3" maxlength="100" placeholder="Task title" />
      @if (title.invalid && (title.dirty || title.touched)) {
        <small class="error">
          @if (title.errors?.['required']) { Title is required. }
          @if (title.errors?.['minlength']) { At least 3 characters. }
        </small>
      }

      <button type="submit" [disabled]="f.invalid || store.isFull()">Add</button>
      @if (store.isFull()) {
        <small class="error">Limit of {{ store.max }} tasks reached.</small>
      }
    </form>
  `,
})
export class TemplateForm {
  protected store = inject(TaskStore); // Day 16: the shared service
  protected model = { course: '', title: '' };

  protected onSubmit(form: NgForm): void {
    if (form.invalid) return;
    if (this.store.add(this.model.course, this.model.title)) {
      this.model = { course: '', title: '' };
      form.resetForm(this.model);
    }
  }
}