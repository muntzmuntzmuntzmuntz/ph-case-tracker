import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { CaseDisplay } from '../case-display';
import { InitiatingPartyComponent } from './initiating-party.component';
import { StatusBadgeComponent } from './status-badge.component';

@Component({
  selector: 'article[appCaseCard]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [InitiatingPartyComponent, StatusBadgeComponent],
  templateUrl: './case-card.component.html',
})
export class CaseCardComponent {
  readonly row = input.required<CaseDisplay>();
}
