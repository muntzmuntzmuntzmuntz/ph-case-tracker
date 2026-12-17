import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { Statistic } from '../dashboard.types';

@Component({
  selector: 'article[appStatCard]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './stat-card.component.html',
})
export class StatCardComponent {
  readonly stat = input.required<Statistic>();
}
