import { Component, computed, inject } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ComprobantesService } from '../../../core/services/comprobantes.service';

import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

import { ComprobanteModal } from './components/comprobante-modal/comprobante-modal';

@Component({
  selector: 'app-comprobantes',
  imports: [
    DatePipe,
    CurrencyPipe,
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    ComprobanteModal
  ],
  templateUrl: './comprobantes.html',
})
export class ComprobantesComponent {

  mostrarModal = false;

  private readonly comprobantesService = inject(ComprobantesService);

  constructor() {
    this.comprobantesService.getComprobantes();
  }

  readonly filas = computed(() =>
    this.comprobantesService.comprobantes()
  );

  estadoClase(estado: string): string {
    switch (estado) {
      case 'Pagado':
        return 'bg-green-100 text-green-700';
      case 'Pendiente':
        return 'bg-amber-100 text-amber-700';
      case 'Anulado':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-slate-100 text-slate-600';
    }
  }
}