import { Component, signal } from '@angular/core';
import { Navbar } from './shared/navbar/navbar';
import { Footer } from './shared/footer/footer';
import { Home } from './sections/home/home';
import { Services } from './sections/services/services';


@Component({
  imports: [
    Navbar,
    Home,
    Services,
    Footer,
  ],
  selector: 'app-root',
  standalone: true,
  styleUrl: './app.scss',
  templateUrl: './app.html',
})


export class App {
  // protected readonly title = signal('retro-ing');
}
