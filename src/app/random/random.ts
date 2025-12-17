import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RandomService } from '../random';

@Component({
  selector: 'app-random',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './random.html',
  styleUrl: './random.css',
})
export class RandomComponent {
  @Input() max: number = 10;

  value: number | null = null;
  info: string = '';
  color: string = 'black';

  constructor(private randomService: RandomService) {}

  generate(): void {
    this.value = this.randomService.getRandom(this.max);

    if (this.value <= 0.5 * this.max) {
      this.info = 'Liczba ≤ 0.5 * max';
      this.color = 'green';
    } else {
      this.info = 'Liczba > 0.5 * max';
      this.color = 'red';
    }
  }
}
