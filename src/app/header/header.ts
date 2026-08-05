import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  template: `<header class="app-header"><h1>📚 {{ appTitle }}</h1></header>`,
  styles: `
    .app-header { background: #2d2d2d; color: white; padding: 20px 24px; text-align: center; }
    h1 { margin: 0; font-size: 26px; }
  `
})
export class HeaderComponent {
  appTitle = 'Book Library';
}