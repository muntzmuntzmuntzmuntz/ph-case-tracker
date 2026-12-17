import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { CaseDisplay } from '../case-display';
import { InitiatingPartyComponent } from './initiating-party.component';
import { StatusBadgeComponent } from './status-badge.component';

@Component({
  selector: 'div[appCaseTable]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [InitiatingPartyComponent, StatusBadgeComponent],
  templateUrl: './case-table.component.html',
})
export class CaseTableComponent {
  readonly rows = input.required<readonly CaseDisplay[]>();
}
