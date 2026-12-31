import { Component, Output, EventEmitter, inject } from '@angular/core';
import { ComprobantesService } from '../../../../../core/services/comprobantes.service';
import { Comprobante } from '../../../../../core/models/comprobante.model';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  standalone: true,
  selector: 'app-comprobante-modal',
  styleUrl: './comprobante-modal.css',
  templateUrl: './comprobante-modal.html',
})
export class ComprobanteModal {

  @Output() cerrar = new EventEmitter<void>();

  private comprobantesService = inject(ComprobantesService);

  comprobante: Partial<Comprobante> = {
    // campos obligatorios en la tabla
    idSucursal: null,
    idSerie: 1,
    codigoTipoDoc: '03',         /////////// tipo de documento
    serie: 'B001',
    numero: 0,                    ////////////// numero, con tipo de documento
    idCliente: 0,                 /////////////////
    idUsuario: 1,
    fechaEmision: new Date().toISOString(),     ////////////////
    moneda: 'Soles',                            ////////////////
    tipoCambio: 1,
    condicionPago: 'Contado',                 ////////////
    totalGravado: 0,
    totalExonerado: 0,
    totalInafecto: 0,
    totalIgv: 0,  
    totalDescuento: 0,
    totalVenta: 0,
    saldoPendiente: 0,
    estadoComercial: 'Pendiente',
    requiereSunat: true,
    estadoSunat: 'Pendiente',
    mueveStock: true,
    creadoEn: new Date().toISOString()

    // campos opcionales
    // idListaPrecio: null,
    // idCotizacionOrigen: null,
    // idComprobanteAfectado: null,
    // motivoNotaCodigo: null,
    // motivoNotaDesc: null,
    // fechaVencimiento: null,
    // observaciones: null///////////////////////////////////////////
  };

  setTipoDoc(tipo: '03' | '01'): void {
    this.comprobante.codigoTipoDoc = tipo;

    if (tipo === '03') {
      this.comprobante.idSerie = 1;
      this.comprobante.serie = 'B001';
    } else {
      this.comprobante.idSerie = 2;
      this.comprobante.serie = 'F001';
    }
  }

  guardar(): void {
    const fecha = this.comprobante.fechaEmision;

    this.comprobantesService.guardarComprobante({
      ...this.comprobante,
      numero: Number(this.comprobante.numero),
      idCliente: Number(this.comprobante.idCliente),
      totalVenta: Number(this.comprobante.totalVenta),
      saldoPendiente: Number(this.comprobante.totalVenta),
      fechaEmision: fecha ? `${fecha}T00:00:00-05:00` : new Date().toISOString(),
      creadoEn: new Date().toISOString(),
    }).subscribe({
      next: (respuesta) => {
        console.log('Comprobante guardado:', respuesta);
        this.comprobantesService.getComprobantes();
        this.cerrar.emit();
      },
      error: (error) => {
        console.error('Error al guardar:', error);
      },
    });
  }
}
