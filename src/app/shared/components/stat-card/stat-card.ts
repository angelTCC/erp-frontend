import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-stat-card',
  imports: [NgClass],
  template: `
    <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div class="flex items-start justify-between gap-4">
        <div>
          <p class="text-sm font-medium text-slate-500">{{ label }}</p>
          <p class="mt-2 text-2xl font-bold text-slate-900">{{ value }}</p>
          @if (hint) {
            <p class="mt-1 text-xs text-slate-400">{{ hint }}</p>
          }
        </div>
        <div
          class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg"
          [ngClass]="iconBg"
        >
          <ng-content />
        </div>
      </div>
    </div>
  `,
})
export class StatCardComponent {
  @Input({ required: true }) label = '';
  @Input({ required: true }) value: string | number = '';
  @Input() hint = '';
  @Input() iconBg = 'bg-brand-50 text-brand-600';
}
