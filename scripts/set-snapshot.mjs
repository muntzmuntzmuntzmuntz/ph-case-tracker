import { readFileSync, writeFileSync } from 'node:fs';
import { SNAPSHOT, entries, validateEntries } from '../src/app/cases.ts';

const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Manila' }).format(new Date());
const requested = process.argv[2];
const date = requested === 'today' ? today : requested;

function updateSnapshot() {
  if (!date || process.argv.length !== 3) throw new Error('Usage: npm run set-snapshot -- YYYY-MM-DD | today');
  const errors = validateEntries(entries, date);
  if (errors.length) throw new Error(errors.join('\n'));
  if (date > today) throw new Error('The update date cannot be in the future in Manila.');
  if (date === SNAPSHOT) return console.log('Already up to date:', date);

  const path = new URL('../src/app/cases.ts', import.meta.url);
  const source = readFileSync(path, 'utf8');
  const declaration = "export const SNAPSHOT = '" + SNAPSHOT + "';";
  if (!source.startsWith(declaration)) throw new Error('Snapshot declaration changed. No changes saved.');
  writeFileSync(path, source.replace(declaration, declaration.replace(SNAPSHOT, date)));
  console.log('Updated snapshot from', SNAPSHOT, 'to', date);
}

try {
  updateSnapshot();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
