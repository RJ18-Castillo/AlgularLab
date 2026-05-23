import { Component } from '@angular/core';
import { ContactosComponent } from './components/contactos/contactos';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ContactosComponent],
  template: `<app-contactos></app-contactos>`
})
export class App {
}