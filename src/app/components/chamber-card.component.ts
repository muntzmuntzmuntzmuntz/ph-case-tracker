import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { ChamberSummary } from '../dashboard.types';

@Component({
  selector: 'button[appChamberCard]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './chamber-card.component.html',
})
export class ChamberCardComponent {
  readonly group = input.required<ChamberSummary>();
}
