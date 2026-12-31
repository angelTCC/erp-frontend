import { Component, computed, inject } from '@angular/core';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card';
import {
  DataTableComponent,
  TableColumn,
  TableRow,
} from '../../shared/components/data-table/data-table';
import { ComprobantesService } from '../../core/services/comprobantes.service';
import { ProductosService } from '../../core/services/productos.service';
import { ClientesService } from '../../core/services/clientes.service';

@Component({
  selector: 'app-inicio',
  imports: [PageHeaderComponent, StatCardComponent, DataTableComponent],
  templateUrl: './inicio.html',
})
export class InicioComponent {
  private readonly comprobantesService = inject(ComprobantesService);
  private readonly productosService = inject(ProductosService);
  private readonly clientesService = inject(ClientesService);

  readonly totalVentas = computed(() =>
    this.comprobantesService
      .comprobantes()
      .filter((comprobante) => comprobante.estadoComercial !== 'Anulado')
      .reduce((total, comprobante) => total + comprobante.totalVenta, 0),
  );

  readonly totalComprobantes = computed(() => this.comprobantesService.comprobantes().length);
  readonly totalProductos = computed(() => this.productosService.productos().length);
  readonly totalClientes = computed(() => this.clientesService.clientes().length);

  readonly columnas: TableColumn[] = [
    { key: 'numero', label: 'Comprobante' },
    { key: 'cliente', label: 'Cliente' },
    { key: 'fecha', label: 'Fecha' },
    { key: 'total', label: 'Total', type: 'currency', align: 'right' },
    { key: 'estado', label: 'Estado', type: 'status', align: 'center' },
  ];

  readonly ultimasVentas = computed<TableRow[]>(() =>
    this.comprobantesService.comprobantes().map((comprobante) => ({
      numero: `${comprobante.serie}-${comprobante.numero}`,
      cliente: comprobante.idCliente,
      fecha: comprobante.fechaEmision,
      total: comprobante.totalVenta,
      estado: comprobante.estadoComercial,
    })),
  );
}
