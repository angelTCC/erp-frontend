import { Component, Input } from '@angular/core';
import { CurrencyPipe, NgClass } from '@angular/common';

export type CellType = 'text' | 'currency' | 'status';

export interface TableColumn {
  key: string;
  label: string;
  type?: CellType;
  align?: 'left' | 'center' | 'right';
}

export type TableRow = Record<string, string | number>;

@Component({
  selector: 'app-data-table',
  imports: [CurrencyPipe, NgClass],
  template: `
    <div class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-slate-200 text-sm">
          <thead class="bg-slate-50">
            <tr>
              @for (col of columns; track col.key) {
                <th
                  scope="col"
                  class="whitespace-nowrap px-4 py-3 font-semibold text-slate-600"
                  [class.text-right]="col.align === 'right'"
                  [class.text-center]="col.align === 'center'"
                >
                  {{ col.label }}
                </th>
              }
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            @for (row of rows; track $index) {
              <tr class="transition hover:bg-slate-50">
                @for (col of columns; track col.key) {
                  <td
                    class="whitespace-nowrap px-4 py-3"
                    [class.text-right]="col.align === 'right'"
                    [class.text-center]="col.align === 'center'"
                  >
                    @switch (col.type) {
                      @case ('currency') {
                        <span class="font-medium text-slate-900">
                          {{ cell(row, col.key) | currency: 'PEN' : 'symbol-narrow' : '1.2-2' }}
                        </span>
                      }
                      @case ('status') {
                        <span
                          class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
                          [ngClass]="badgeClass(cell(row, col.key))"
                        >
                          {{ cell(row, col.key) }}
                        </span>
                      }
                      @default {
                        <span class="text-slate-700">{{ cell(row, col.key) }}</span>
                      }
                    }
                  </td>
                }
              </tr>
            } @empty {
              <tr>
                <td
                  [attr.colspan]="columns.length"
                  class="px-4 py-10 text-center text-slate-400"
                >
                  No hay registros para mostrar.
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class DataTableComponent {
  @Input({ required: true }) columns: TableColumn[] = [];
  @Input({ required: true }) rows: TableRow[] = [];

  cell(row: TableRow, key: string): string | number {
    return row[key] ?? '';
  }

  badgeClass(value: string | number): string {
    switch (String(value)) {
      case 'Pagado':
      case 'Atendido':
        return 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20';
      case 'Pendiente':
      case 'En proceso':
        return 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20';
      case 'Anulado':
      case 'Cancelado':
        return 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20';
      default:
        return 'bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-500/20';
    }
  }
}
