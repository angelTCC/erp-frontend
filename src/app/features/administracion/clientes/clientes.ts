import { Component, computed, inject } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header';
import {
  DataTableComponent,
  TableColumn,
  TableRow,
} from '../../../shared/components/data-table/data-table';
import { ClientesService } from '../../../core/services/clientes.service';

@Component({
  selector: 'app-clientes',
  imports: [PageHeaderComponent, DataTableComponent],
  templateUrl: './clientes.html',
})
export class ClientesComponent {
  private readonly clientesService = inject(ClientesService);

  readonly columnas: TableColumn[] = [
    { key: 'nombre', label: 'Cliente' },
    { key: 'documento', label: 'Documento' },
    { key: 'telefono', label: 'Teléfono' },
    { key: 'email', label: 'Email' },
  ];

  readonly filas = computed<TableRow[]>(() =>
    this.clientesService.clientes().map((cliente) => ({
      nombre: cliente.nombre,
      documento: cliente.documento,
      telefono: cliente.telefono,
      email: cliente.email,
    })),
  );
}
