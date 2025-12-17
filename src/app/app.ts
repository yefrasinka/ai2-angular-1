import { Component } from '@angular/core';
import { RandomComponent } from './random/random';
import { ListComponent } from './list/list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RandomComponent, ListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title: string = 'Laboratorium 11 – Angular działa';
}
