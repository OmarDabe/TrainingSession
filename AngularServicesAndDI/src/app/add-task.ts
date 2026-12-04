import { Component, inject } from '@angular/core';
import { TaskStore } from './task-store';

@Component({
  selector: 'app-add-task',
  template: `
    <h3>Add task</h3>
    <input #box placeholder="New task" (keyup.enter)="add(box)" />
    <button (click)="add(box)" [disabled]="store.isFull()">Add</button>
    @if (store.isFull()) {
      <small class="warn">Limit of {{ store.max }} tasks reached.</small>
    }
  `,
})
export class AddTask {
  protected store = inject(TaskStore);

  protected add(box: HTMLInputElement): void {
    const title = box.value.trim();
    if (!title) return;
    this.store.add(title);
    box.value = '';
  }
}