import { Component, inject, Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ClickCounter {
  readonly count = signal(0);
  increment(): void {
    this.count.update((n) => n + 1);
  }
}

@Component({
  selector: 'app-shared-counter',
  template: `<button (click)="counter.increment()">Shared: {{ counter.count() }}</button>`,
})
export class SharedCounter {
  protected counter = inject(ClickCounter);
}

@Component({
  selector: 'app-private-counter',
  providers: [ClickCounter],
  template: `<button (click)="counter.increment()">Private: {{ counter.count() }}</button>`,
})
export class PrivateCounter {
  protected counter = inject(ClickCounter);
}