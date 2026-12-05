import { Component, inject } from '@angular/core';
import { Logger } from './logger';
import { TaskStore } from './task-store';

@Component({
  selector: 'app-stats',
  template: `
    <h3>Stats</h3>
    <p>{{ store.doneCount() }} of {{ store.tasks().length }} done (max {{ store.max }})</p>
    <h4>Activity log</h4>
    <ul>
      @for (m of logger.messages(); track $index) { <li>{{ m }}</li> }
    </ul>
  `,
})
export class Stats {
  protected store = inject(TaskStore);
  protected logger = inject(Logger);
}