import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-muneco',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './muneco.html',
  styleUrl: './muneco.css'
})
export class MunecoComponent {
  @Input() errores: number = 0;
}