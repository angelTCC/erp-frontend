import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'inicio' },
  {
    path: 'inicio',
    loadComponent: () =>
      import('./features/inicio/inicio').then((m) => m.InicioComponent),
  },
  { path: 'ventas', pathMatch: 'full', redirectTo: 'ventas/comprobantes' },
  {
    path: 'ventas/comprobantes',
    loadComponent: () =>
      import('./features/ventas/comprobantes/comprobantes').then(
        (m) => m.ComprobantesComponent,
      ),
  },
  {
    path: 'ventas/tickets',
    loadComponent: () =>
      import('./features/ventas/tickets/tickets').then((m) => m.TicketsComponent),
  },
  {
    path: 'administracion',
    pathMatch: 'full',
    redirectTo: 'administracion/productos',
  },
  {
    path: 'administracion/productos',
    loadComponent: () =>
      import('./features/administracion/productos/productos').then(
        (m) => m.ProductosComponent,
      ),
  },
  {
    path: 'administracion/clientes',
    loadComponent: () =>
      import('./features/administracion/clientes/clientes').then(
        (m) => m.ClientesComponent,
      ),
  },
  { path: '**', redirectTo: 'inicio' },
];
