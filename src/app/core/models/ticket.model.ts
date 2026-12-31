export type EstadoTicket = 'Atendido' | 'En proceso' | 'Cancelado';

export interface Ticket {
  id: number;
  numero: string;
  fecha: string;
  total: number;
  estado: EstadoTicket;
}
