import { computed, inject, Injectable, signal } from '@angular/core';
import { MAX_TASKS } from './config';
import { Logger } from './logger';
import { Task } from './task.model';

@Injectable({ providedIn: 'root' })
export class TaskStore {
  private logger = inject(Logger);
  readonly max = inject(MAX_TASKS);

  private nextId = 1;
  private _tasks = signal<Task[]>([]);

  readonly tasks = this._tasks.asReadonly();
  readonly doneCount = computed(() => this._tasks().filter((t) => t.done).length);
  readonly isFull = computed(() => this._tasks().length >= this.max);

  // Returns true if the task was added, so a form knows whether to reset itself.
  add(course: string, title: string): boolean {
    if (this.isFull()) {
      this.logger.log('Add blocked: limit reached');
      return false;
    }
    this._tasks.update((list) => [...list, { id: this.nextId++, course, title, done: false }]);
    this.logger.log(`Added "${title}" (${course})`);
    return true;
  }

  toggle(id: number): void {
    this._tasks.update((list) => list.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
    this.logger.log(`Toggled task ${id}`);
  }

  remove(id: number): void {
    this._tasks.update((list) => list.filter((t) => t.id !== id));
    this.logger.log(`Removed task ${id}`);
  }
}