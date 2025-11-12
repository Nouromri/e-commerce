import { Component, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Navbar } from "./components/navbar/navbar";
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

export class App {
  protected readonly title = signal('ecommerce-project');

  constructor(public router: Router) {}
  
  showHeaderFooter(): boolean {
    const url = this.router.url;
    return url !== '/login' && url !== '/register';
  }
}
