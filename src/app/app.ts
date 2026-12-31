import { Component } from '@angular/core';
import { ShellComponent } from './core/layout/shell/shell';

@Component({
  imports: [ShellComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
