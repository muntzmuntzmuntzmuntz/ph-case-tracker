import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { statuses, Status } from '../cases';

@Component({
  selector: 'span[appStatusBadge]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'class': 'status', '[class]': 'color()' },
  templateUrl: './status-badge.component.html',
})
export class StatusBadgeComponent {
  readonly status = input.required<Status>();
  readonly label = computed(() => statuses[this.status()][0]);
  readonly color = computed(() => statuses[this.status()][1]);
}
