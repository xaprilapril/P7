import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Mi primer proyecto Angular';
  contador = 0;

  incrementar(): void {
    this.contador++;
  }

  reiniciar(): void {
    this.contador = 0;
  }
}
