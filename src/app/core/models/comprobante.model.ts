export type EstadoComprobante = 'Pagado' | 'Pendiente' | 'Anulado';

export interface Comprobante {
  // obligatorio 
  idSucursal: number | null;
  
  idComprobante: number;
  idSerie: number;
  codigoTipoDoc: string;
  serie: string;
  numero: number;
  idCliente: number;
  idListaPrecio: number | null;
  idUsuario: number;
  idCotizacionOrigen: number | null;
  idComprobanteAfectado: number | null;
  motivoNotaCodigo: string | null;
  motivoNotaDesc: string | null;
  fechaEmision: string;
  fechaVencimiento: string | null;
  moneda: string;
  tipoCambio: number;
  condicionPago: string;
  totalGravado: number;
  totalExonerado: number;
  totalInafecto: number;
  totalIgv: number;
  totalDescuento: number;
  totalVenta: number;
  saldoPendiente: number;
  estadoComercial: string;
  requiereSunat: boolean;
  estadoSunat: string;
  mueveStock: boolean;
  observaciones: string | null;
  creadoEn: string;
}