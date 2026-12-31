import { Component, computed, inject } from '@angular/core';
import {
  DataTableComponent,
  TableColumn,
  TableRow,
} from '../../../shared/components/data-table/data-table';
import { ProductosService } from '../../../core/services/productos.service';
import { ProductoModal } from './components/producto-modal/producto-modal';

@Component({
  selector: 'app-productos',
  imports: [ DataTableComponent, ProductoModal],
  templateUrl: './productos.html',
})
export class ProductosComponent {

  mostrarModal = false;

  private readonly productosService = inject(ProductosService);

  constructor() {
    this.productosService.getProductos();
  }

  readonly columnas: TableColumn[] = [
    { key: 'codigo', label: 'Código' },
    { key: 'nombre', label: 'Producto' },
    { key: 'categoria', label: 'Categoría' },
    { key: 'precio', label: 'Precio', type: 'currency', align: 'right' },
    { key: 'stock', label: 'Stock', align: 'right' },
  ];

  readonly filas = computed<TableRow[]>(() =>
    this.productosService.productos().map((producto) => ({
      codigo: producto.codigo,
      nombre: producto.nombre,
      categoria: producto.categoria,
      precio: producto.precio,
      stock: producto.stock,
    })),
  );
}
