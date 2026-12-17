import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { CaseEntry } from '../cases';

@Component({
  selector: 'app-initiating-party',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    {{ entry().agency }}
    @for (source of entry().sources; track source.url) {
      <div class="date-detail">
        Source:
        <a [href]="source.url" target="_blank" rel="noopener noreferrer"
           [attr.aria-label]="source.publisher + ' reference for ' + entry().name + ' (opens in new tab)'">
          {{ source.publisher }}
        </a>
      </div>
    }
  `,
  styles: `
    a { color: var(--accent); text-decoration: underline; text-underline-offset: 2px; }
  `
})
export class InitiatingPartyComponent {
  readonly entry = input.required<Pick<CaseEntry, 'name' | 'agency' | 'sources'>>();
}
