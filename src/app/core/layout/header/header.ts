import { Component, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  link: string;
}

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
})
export class HeaderComponent {
  readonly toggleSidebar = output<void>();

  readonly navItems: NavItem[] = [
    { label: 'Inicio', link: '/inicio' },
    { label: 'Ventas', link: '/ventas' },
    { label: 'Administración', link: '/administracion' },
  ];
}
