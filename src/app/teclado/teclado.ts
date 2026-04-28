import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-teclado',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './teclado.html',
  styleUrl: './teclado.css'
})
export class TecladoComponent {
  @Input() letrasAdivinadas: string[] = [];
  @Input() letrasErradas: string[] = [];
  @Output() letraSeleccionada = new EventEmitter<string>();

  filasLetras(): string[][] {
    const todas = 'abcdefghijklmnopqrstuvwxyz'.split('');
    return [
      todas.slice(0, 9),
      todas.slice(9, 18),
      todas.slice(18, 26)
    ];
  }

  seleccionar(letra: string): void {
    this.letraSeleccionada.emit(letra);
  }
}