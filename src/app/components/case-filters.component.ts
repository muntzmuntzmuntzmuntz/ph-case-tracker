import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import type { Scope, Sort } from '../dashboard.types';
import type { StatusFilter } from '../cases';

@Component({
  selector: 'div[appCaseFilters]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './case-filters.component.html',
})
export class CaseFiltersComponent {
  readonly showChamber = input.required<boolean>();
  readonly query = model.required<string>();
  readonly chamber = model.required<Scope>();
  readonly filterStatus = model.required<StatusFilter>();
  readonly sort = model.required<Sort>();

  updateChamber(value: string): void {
    this.chamber.set(value as Scope);
  }

  updateStatus(value: string): void {
    this.filterStatus.set(value as StatusFilter);
  }

  updateSort(value: string): void {
    this.sort.set(value as Sort);
  }
}
