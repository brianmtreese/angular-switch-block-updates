import { Component } from '@angular/core';
import { TicketsComponent } from './tickets/tickets';

@Component({
  selector: 'app-root',
  template: `<app-tickets />`,
  imports: [TicketsComponent],
})
export class App {}
