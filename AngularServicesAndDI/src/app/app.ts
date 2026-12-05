import { Component } from '@angular/core';
import { PrivateCounter, SharedCounter } from './scope-demo';
import { ReactiveForm } from './reactive-form';
import { Stats } from './stats';
import { TaskList } from './task-list';
import { TemplateForm } from './template-form';

@Component({
  selector: 'app-root',
  imports: [TemplateForm, ReactiveForm, TaskList, Stats, SharedCounter, PrivateCounter],
  template: `
    <main>
      <h1>Day 16 + 17: Services, DI and Forms</h1>
      <app-template-form />
      <app-reactive-form />
      <app-task-list />
      <app-stats />

      <h3>Scope demo</h3>
      <app-shared-counter /> <app-shared-counter />
      <app-private-counter /> <app-private-counter />
    </main>
  `,
})
export class App {}