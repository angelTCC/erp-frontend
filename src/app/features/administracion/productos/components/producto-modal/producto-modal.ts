import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-producto-modal',
  styleUrl: './producto-modal.css',
  templateUrl: './producto-modal.html',
})
export class ProductoModal {
  @Output() cerrar = new EventEmitter<void>();
}
