import { Component } from '@angular/core';
import { AddTask } from './add-task';
import { PrivateCounter, SharedCounter } from './scope-demo';
import { Stats } from './stats';
import { TaskList } from './task-list';

@Component({
  selector: 'app-root',
  imports: [AddTask, TaskList, Stats, SharedCounter, PrivateCounter],
  template: `
    <main>
      <h1>Day 16: Services and DI</h1>
      <app-add-task />
      <app-task-list />
      <app-stats />

      <h3>Scope demo</h3>
      <app-shared-counter /> <app-shared-counter />
      <app-private-counter /> <app-private-counter />
    </main>
  `,
})
export class App {}