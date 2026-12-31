import { Component, computed, inject } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header';
import {
  DataTableComponent,
  TableColumn,
  TableRow,
} from '../../../shared/components/data-table/data-table';
import { TicketsService } from '../../../core/services/tickets.service';

@Component({
  selector: 'app-tickets',
  imports: [PageHeaderComponent, DataTableComponent],
  templateUrl: './tickets.html',
})
export class TicketsComponent {
  private readonly ticketsService = inject(TicketsService);

  readonly columnas: TableColumn[] = [
    { key: 'numero', label: 'N° ticket' },
    { key: 'fecha', label: 'Fecha' },
    { key: 'total', label: 'Total', type: 'currency', align: 'right' },
    { key: 'estado', label: 'Estado', type: 'status', align: 'center' },
  ];

  readonly filas = computed<TableRow[]>(() =>
    this.ticketsService.tickets().map((ticket) => ({
      numero: ticket.numero,
      fecha: ticket.fecha,
      total: ticket.total,
      estado: ticket.estado,
    })),
  );
}
