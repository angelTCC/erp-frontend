import { Injectable, signal } from '@angular/core';
import { Cliente } from '../models/cliente.model';

@Injectable({ providedIn: 'root' })
export class ClientesService {
  private readonly _clientes = signal<Cliente[]>([
    { id: 1, nombre: 'Juan Pérez', documento: 'DNI 45120398', telefono: '987 654 321', email: 'juan.perez@mail.com' },
    { id: 2, nombre: 'Constructora Andina SAC', documento: 'RUC 20512364891', telefono: '01 456 7890', email: 'compras@andina.com' },
    { id: 3, nombre: 'María Rodríguez', documento: 'DNI 40987612', telefono: '912 345 678', email: 'maria.rdz@mail.com' },
    { id: 4, nombre: 'Carlos Mendoza', documento: 'DNI 43210876', telefono: '998 112 233', email: 'carlos.m@mail.com' },
    { id: 5, nombre: 'Ferretería El Sol EIRL', documento: 'RUC 20456789123', telefono: '01 321 6547', email: 'ventas@elsol.com' },
  ]);

  readonly clientes = this._clientes.asReadonly();
}
