import { Component, inject } from '@angular/core';
import { TaskStore } from './task-store';

@Component({
  selector: 'app-task-list',
  template: `
    <h3>Tasks</h3>
    <ul>
      @for (t of store.tasks(); track t.id) {
        <li [class.done]="t.done">
          <span (click)="store.toggle(t.id)"><strong>{{ t.course }}</strong>: {{ t.title }}</span>
          <button (click)="store.remove(t.id)">x</button>
        </li>
      } @empty {
        <li>No tasks yet</li>
      }
    </ul>
  `,
})
export class TaskList {
  protected store = inject(TaskStore);
}