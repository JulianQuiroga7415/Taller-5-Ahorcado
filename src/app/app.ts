import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PALABRAS } from './ahorcado';
import { TecladoComponent } from './teclado/teclado';
import { MunecoComponent } from './muneco/muneco';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TecladoComponent, MunecoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  palabras = PALABRAS;
  palabra: string = '';
  letrasAdivinadas: string[] = [];
  letrasErradas: string[] = [];
  maxErrores = 6;

  ngOnInit(): void {
    this.nuevaPartida();
  }

  nuevaPartida(): void {
    this.palabra = this.palabras[Math.floor(Math.random() * this.palabras.length)];
    this.letrasAdivinadas = [];
    this.letrasErradas = [];
  }

  adivinar(letra: string): void {
    if (this.letrasAdivinadas.includes(letra) || this.letrasErradas.includes(letra)) return;
    if (this.palabra.includes(letra)) {
      this.letrasAdivinadas.push(letra);
    } else {
      this.letrasErradas.push(letra);
    }
  }

  palabraMostrada(): string[] {
    return this.palabra.split('').map(l => this.letrasAdivinadas.includes(l) ? l : '_');
  }

  gano(): boolean {
    return this.palabra.split('').every(l => this.letrasAdivinadas.includes(l));
  }

  perdio(): boolean {
    return this.letrasErradas.length >= this.maxErrores;
  }
}