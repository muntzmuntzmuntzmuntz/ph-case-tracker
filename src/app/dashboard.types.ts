import type { Chamber } from './cases';

export type View = 'home' | Chamber;
export type Scope = 'all' | Chamber;
export type Sort = 'default' | 'elapsed-desc' | 'elapsed-asc' | 'newest' | 'oldest' | 'name';

export interface Statistic {
  key: 'people' | 'custody' | 'records' | 'notdetained';
  label: string;
  value: number;
  note: string;
}

export interface ChamberSummary {
  key: Chamber;
  name: string;
  total: number;
  detained: number;
  other: number;
  records: number;
  percent: number;
}
