import { Injectable, signal } from '@angular/core';
import { Ticket } from '../models/ticket.model';

@Injectable({ providedIn: 'root' })
export class TicketsService {
  private readonly _tickets = signal<Ticket[]>([
    { id: 1, numero: 'TK-000342', fecha: '2026-12-04', total: 32.5, estado: 'Atendido' },
    { id: 2, numero: 'TK-000343', fecha: '2026-12-04', total: 18.0, estado: 'En proceso' },
    { id: 3, numero: 'TK-000344', fecha: '2026-12-04', total: 74.9, estado: 'Atendido' },
    { id: 4, numero: 'TK-000345', fecha: '2026-12-03', total: 128.4, estado: 'Atendido' },
    { id: 5, numero: 'TK-000346', fecha: '2026-12-03', total: 9.9, estado: 'Cancelado' },
  ]);

  readonly tickets = this._tickets.asReadonly();
}
