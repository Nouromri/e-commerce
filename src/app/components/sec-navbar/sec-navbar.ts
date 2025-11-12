import { Component } from '@angular/core';

@Component({
  selector: 'app-sec-navbar',
  imports: [],
  templateUrl: './sec-navbar.html',
  styleUrl: './sec-navbar.scss',
})
export class SecNavbarComponent {
 menuActive: boolean = false;

  toggleMenu(): void {
    this.menuActive = !this.menuActive;
  }
}
