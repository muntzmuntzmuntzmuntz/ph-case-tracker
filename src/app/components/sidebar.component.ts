import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { View } from '../dashboard.types';

@Component({
  selector: 'aside[appSidebar]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent {
  readonly view = input.required<View>();
  readonly senateCount = input.required<number>();
  readonly houseCount = input.required<number>();
  readonly snapshot = input.required<string>();
}
