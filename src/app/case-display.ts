import { CaseEntry, elapsed } from './cases';

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
});

export function formatDate(date: string | null): string {
  return date ? dateFormatter.format(new Date(date + 'T00:00:00Z')) : '—';
}

export function displayCase(entry: CaseEntry) {
  return {
    entry,
    affiliation: entry.chamber === 'senate' ? 'Senate'
      : entry.former ? 'Former House member' : 'House of Representatives',
    filed: (entry.by ? 'By ' : '') + formatDate(entry.date),
    days: String(elapsed(entry)) + (entry.detained ? '' : '+'),
    detained: formatDate(entry.detained)
  };
}

export type CaseDisplay = ReturnType<typeof displayCase>;
