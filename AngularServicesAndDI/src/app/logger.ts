import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Logger {
  readonly messages = signal<string[]>([]);

  log(message: string): void {
    this.messages.update((list) => [message, ...list].slice(0, 5));
  }
}