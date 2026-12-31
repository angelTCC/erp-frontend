import { Injectable, signal } from '@angular/core';
import { Comprobante } from '../models/comprobante.model';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ComprobantesService {

  private apiUrl = 'http://100.65.86.120:8080/api/comprobantes';

  private readonly _comprobantes = signal<Comprobante[]>([]);

  constructor(private http: HttpClient) {}

  readonly comprobantes = this._comprobantes.asReadonly();

  getComprobantes() {
    this.http.get<Comprobante[]>(this.apiUrl).subscribe(data => {
      // console.log('Datos recibidos del backend:', data);
      this._comprobantes.set(data);
    });
  }

  guardarComprobante( comprobante: Partial<Comprobante>){
    return this.http.post(this.apiUrl, comprobante);
  }
}