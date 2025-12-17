import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class ListComponent {
  text: string = '';
  items: string[] = [];

  add(): void {
    if (this.text.trim()) {
      this.items.push(this.text);
      this.text = '';
    }
  }

  remove(i: number): void {
    this.items.splice(i, 1);
  }
}
