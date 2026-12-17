import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'footer[appTrackerGuide]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './tracker-guide.component.html',
})
export class TrackerGuideComponent {
  readonly snapshot = input.required<string>();
}
