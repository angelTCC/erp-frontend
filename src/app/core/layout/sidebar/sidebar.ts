import { Component, computed, inject, input, output } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map } from 'rxjs';

type Section = 'inicio' | 'ventas' | 'administracion';
type IconName = 'home' | 'doc' | 'ticket' | 'box' | 'users';

interface MenuItem {
  label: string;
  link: string;
  icon: IconName;
}

interface MenuGroup {
  title: string;
  items: MenuItem[];
}

const MENU: Record<Section, MenuGroup> = {
  inicio: {
    title: 'General',
    items: [{ label: 'Panel general', link: '/inicio', icon: 'home' }],
  },
  ventas: {
    title: 'Ventas',
    items: [
      { label: 'Comprobantes', link: '/ventas/comprobantes', icon: 'doc' },
      { label: 'Tickets', link: '/ventas/tickets', icon: 'ticket' },
    ],
  },
  administracion: {
    title: 'Administración',
    items: [
      { label: 'Productos', link: '/administracion/productos', icon: 'box' },
      { label: 'Clientes', link: '/administracion/clientes', icon: 'users' },
    ],
  },
};

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
})
export class SidebarComponent {
  private readonly router = inject(Router);

  readonly mobileOpen = input(false);
  readonly closeMenu = output<void>();

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  readonly section = computed<Section>(() => {
    const url = this.currentUrl();
    if (url.startsWith('/ventas')) return 'ventas';
    if (url.startsWith('/administracion')) return 'administracion';
    return 'inicio';
  });

  readonly menu = computed<MenuGroup>(() => MENU[this.section()]);
}
