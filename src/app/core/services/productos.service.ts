import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Producto } from '../models/producto.model';

@Injectable({ providedIn: 'root' })
export class ProductosService {

  private apiUrl = 'http://localhost:8080/api/productos';

  private readonly _productos = signal<Producto[]>([]);

  constructor(private http: HttpClient) {}

  readonly productos = this._productos.asReadonly();

  getProductos() {
    this.http.get<Producto[]>(this.apiUrl).subscribe(data => {
      this._productos.set(data);
    });
  }
}