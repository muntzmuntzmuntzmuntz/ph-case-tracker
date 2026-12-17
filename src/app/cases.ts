export const SNAPSHOT = '2026-12-18';
// Records transcribed from the case tracker discussed in this conversation.
// Dates labeled "by" are latest-known confirmation dates, not necessarily filing dates.
export type Status = 'investigation' | 'complaint' | 'formal-complaint' | 'referred' | 'preliminary' | 'pending-doj' | 'wanted' | 'warrant' | 'detained' | 'custody' | 'bail' | 'charged' | 'dismissed' | 'acquitted' | 'convicted';
export type Chamber = 'senate' | 'house';

// Permanent IDs are independent of display names and case order.
const politicians = {
  p001: { name: 'Joel Villanueva', chamber: 'senate', former: false },
  p002: { name: 'Chiz Escudero', chamber: 'senate', former: false },
  p003: { name: 'Bong Go', chamber: 'senate', former: false },
  p004: { name: 'Bato dela Rosa', chamber: 'senate', former: false },
  p005: { name: 'Jinggoy Estrada', chamber: 'senate', former: false },
  p006: { name: 'Robin Padilla', chamber: 'senate', former: false },
  p007: { name: 'Mark Villar', chamber: 'senate', former: false },
  p008: { name: 'Camille Villar', chamber: 'senate', former: false },
  p009: { name: 'Loren Legarda', chamber: 'senate', former: false },
  p010: { name: 'Rodante Marcoleta', chamber: 'senate', former: false },
  p011: { name: 'Mitch Cajayon-Uy', chamber: 'house', former: true },
  p012: { name: 'Zaldy Co', chamber: 'house', former: true },
  p013: { name: 'Martin Romualdez', chamber: 'house', former: false },
  p014: { name: 'Jernie Nisay', chamber: 'house', former: false },
  p015: { name: 'Augustina Pancho', chamber: 'house', former: false },
  p016: { name: 'Francisco Matugas', chamber: 'house', former: false },
  p017: { name: 'Joseph Lara', chamber: 'house', former: false },
  p018: { name: 'James Ang Jr.', chamber: 'house', former: false },
  p019: { name: 'Noel Rivera', chamber: 'house', former: false },
  p020: { name: 'Edwin Gardiola', chamber: 'house', former: false },
  p021: { name: 'Eric Yap', chamber: 'house', former: false },
  p022: { name: 'Edvic Yap', chamber: 'house', former: true },
  p023: { name: 'Cristy Angeles', chamber: 'house', former: false },
  p024: { name: 'Johnny Pimentel', chamber: 'house', former: true },
  p025: { name: 'Aurelio Gonzales Jr.', chamber: 'house', former: true },
} satisfies Record<string, { name: string; chamber: Chamber; former: boolean }>;

type PoliticianId = keyof typeof politicians;
export interface CaseSource {
  publisher: string;
  url: string;
  publishedOn?: string;
  verifiedOn?: string;
}

export interface CaseEntry {
  id: string;
  politicianId: PoliticianId;
  name: string;
  chamber: Chamber;
  former: boolean;
  allegation: string;
  agency: string;
  date: string;
  detail: string;
  status: Status;
  /** First confirmed detention for this record, retained after release. */
  detained: string | null;
  by: boolean;
  sources?: readonly CaseSource[];
}

type RawCase = [
  id: string, politicianId: PoliticianId, allegation: string, agency: string,
  date: string, detail: string, status: Status, firstDetention: string | null,
  by?: boolean, sources?: readonly CaseSource[]
];
const references = {
  nbiReferral: {
    publisher: 'GMA News', publishedOn: '2025-09-23',
    url: 'https://www.gmanetwork.com/news/topstories/nation/960051/nbi-recommends-filing-of-charges-vs-estrada-villanueva-co-cajayon-bernardo-alcantara/story/'
  },
  escuderoReferral: {
    publisher: 'Inquirer', publishedOn: '2025-09-25',
    url: 'https://newsinfo.inquirer.net/2115304/nbi-recommends-raps-vs-escudero-binay-over-flood-control-kickbacks'
  },
  goComplaint: {
    publisher: 'GMA News', publishedOn: '2025-10-21',
    url: 'https://www.gmanetwork.com/news/topstories/nation/963144/trillanes-ex-pres-duterte-bong-go-plunder-graft/story/'
  },
  iccWarrant: {
    publisher: 'ICC',
    url: 'https://www.icc-cpi.int/defendant/dela-rosa'
  },
  sorsogonComplaint: {
    publisher: 'Philstar', publishedOn: '2025-11-14',
    url: 'https://www.philstar.com/headlines/2025/11/14/2487231/escudero-sorsogon-officials-hit-graft-raps-over-p352-m-funds'
  },
  padillaComplaint: {
    publisher: 'GMA News', publishedOn: '2026-11-27',
    url: 'https://www.gmanetwork.com/news/topstories/nation/1010975/robin-padilla-faces-doj-investigation-for-obstruction-of-justice-complaint/story/'
  },
  primeWater: {
    publisher: 'News5', publishedOn: '2026-09-18',
    url: 'https://news.tv5.com.ph/breaking/read/graft-complaints-filed-vs-villars-others-over-primewater-deals-ombudsman'
  },
  legardaFiling: {
    publisher: 'ABS-CBN News', publishedOn: '2026-12-04',
    url: 'https://www.abs-cbn.com/news/nation/2026/12/4/ombudsman-files-plunder-graft-cases-vs-loren-legarda-leandro-leviste-1530'
  },
  marcoletaFiling: {
    publisher: 'Philstar', publishedOn: '2026-07-03',
    url: 'https://www.philstar.com/headlines/2026/07/03/2539557/ombudsman-files-plunder-charges-vs-rodante-marcoleta'
  },
  mindoroFiling: {
    publisher: 'PNA', publishedOn: '2025-11-18',
    url: 'https://www.pna.gov.ph/articles/1263514'
  },
  jointReferral: {
    publisher: 'Inquirer', publishedOn: '2025-11-21',
    url: 'https://newsinfo.inquirer.net/2144009/dpwh-ici-ask-ombudsman-to-probe-romualdez-co'
  },
  iciReferral: {
    publisher: 'GMA Regional TV', publishedOn: '2025-11-26',
    url: 'https://www.gmanetwork.com/regionaltv/news/111604/iloilo-congressman-among-8-solons-to-be-charged-for-flood-control-fiasco/story/'
  },
  yapComplaint: {
    publisher: 'Inquirer', publishedOn: '2026-03-03',
    url: 'https://newsinfo.inquirer.net/2189956/hold-departure-order-issued-vs-eric-edvic-yap-over-flood-control-mess'
  },
  angelesComplaint: {
    publisher: 'Inquirer', publishedOn: '2026-07-17',
    url: 'https://newsinfo.inquirer.net/2265688/gardiola-raps-under-review-romualdez-plunder-case-near-filing'
  },
  preliminaryProbe: {
    publisher: 'Inquirer', publishedOn: '2026-08-18',
    url: 'https://newsinfo.inquirer.net/2287701/surigao-del-sur-guv-ex-pampanga-rep-face-ombudsman-prelim-probe'
  },
  bulacanFiling: {
    publisher: 'Manila Bulletin', publishedOn: '2026-08-28',
    url: 'https://mb.com.ph/2026/08/28/ombudsman-files-graft-malversation-raps-vs-co-dpwh-execs-over-77-m-bulacan-flood-control-project'
  },
} satisfies Record<string, CaseSource>;

const raw: RawCase[] = [
  ['s1','p001','Three complaints involving alleged anomalous flood-control projects','NBI / DOJ','2025-09-23','Initial referral','investigation',null,false,[references.nbiReferral]],
  ['s2','p002','Malversation, bribery and plunder – flood control','NBI / Ombudsman','2025-09-25','Initial recommendation','investigation',null,false,[references.escuderoReferral]],
  ['s3','p003','Plunder and graft','Antonio Trillanes IV','2025-10-21','','complaint',null,false,[references.goComplaint]],
  ['s4','p004','ICC crime against humanity','ICC Prosecutor','2025-11-06','ICC warrant','wanted',null,false,[references.iccWarrant]],
  ['s5','p002','Graft – Sorsogon','Marvin Aceron','2025-11-14','','complaint',null,false,[references.sorsogonComplaint]],
  ['s6','p005','Plunder and graft – flood control','NBI / Ombudsman','2025-09-23','Initial referral; court filing May 28, 2026','detained','2026-06-01',false,[references.nbiReferral]],
  ['s7','p006','Obstruction of justice','PNP–CIDG','2026-05-28','','pending-doj',null,false,[references.padillaComplaint]],
  ['s8','p007','PrimeWater contracts','Ombudsman','2026-09-18','','formal-complaint',null,false,[references.primeWater]],
  ['s9','p008','PrimeWater contracts','Ombudsman','2026-09-18','','formal-complaint',null,false,[references.primeWater]],
  ['s10','p009','Plunder and graft','Ombudsman','2026-12-04','','warrant',null,false,[references.legardaFiling]],
  ['s11','p010','Plunder','Ombudsman','2026-07-03','','detained','2026-07-06',false,[references.marcoletaFiling]],
  ['h1','p011','Flood-control anomalies','NBI / DOJ','2025-09-23','Initial referral; later court filing unverified','referred',null,false,[references.nbiReferral]],
  ['h2','p012','Initial flood-control complaints','NBI / DOJ','2025-09-23','Initial referral; disposition of this specific referral unverified','referred',null,false,[references.nbiReferral]],
  ['h3','p012','Graft and malversation – ₱289.5M Mindoro project','Ombudsman','2025-11-18','Court filing','wanted',null,false,[references.mindoroFiling]],
  ['h4','p013','₱7.44B plunder','ICI / DPWH / Ombudsman','2025-11-21','Referral; court filing Sep 7, 2026','detained','2026-09-07',false,[references.jointReferral]],
  ['h5','p012','₱7.44B plunder','ICI / DPWH / Ombudsman','2025-11-21','Referral; court filing Sep 7, 2026','wanted',null,false,[references.jointReferral]],
  ['h6','p014','Alleged conflict of interest in infrastructure contracts','ICI / DPWH','2025-11-26','Referral','referred',null,false,[references.iciReferral]],
  ['h7','p015','Alleged conflict of interest in infrastructure contracts','ICI / DPWH','2025-11-26','Referral','referred',null,false,[references.iciReferral]],
  ['h8','p016','Alleged conflict of interest in infrastructure contracts','ICI / DPWH','2025-11-26','Referral','referred',null,false,[references.iciReferral]],
  ['h9','p017','Alleged ₱1.9B plunder','ICI / Ombudsman','2025-11-26','Referral; preliminary investigation confirmed Oct 16, 2026','preliminary',null,false,[references.iciReferral]],
  ['h10','p018','14 counts of graft','ICI / Ombudsman','2025-11-26','Referral; court filing Jul 25, 2026','bail',null,false,[references.iciReferral]],
  ['h11','p019','9 counts of graft; code of conduct violation','ICI / Ombudsman','2025-11-26','Referral; court filings Aug 6–13, 2026','bail',null,false,[references.iciReferral]],
  ['h12','p020','Graft and malversation – ₱186M Bulacan projects','ICI / Ombudsman','2025-11-26','Referral; court filing Dec 4, 2026','custody','2026-12-14',false,[references.iciReferral]],
  ['h13','p021','Alleged La Union flood-control anomalies','DPWH / Ombudsman','2026-03-03','By this date; hold departure order','investigation',null,true,[references.yapComplaint]],
  ['h14','p022','Alleged La Union flood-control anomalies','DPWH / Ombudsman','2026-03-03','By this date; hold departure order','investigation',null,true,[references.yapComplaint]],
  ['h15','p023','Flood-control anomalies','Ombudsman','2026-07-17','Complaint publicly confirmed by this date','preliminary',null,true,[references.angelesComplaint]],
  ['h16','p024','Graft and alleged conflict of interest','Ombudsman','2026-08-18','Complaint publicly confirmed by this date','preliminary',null,true,[references.preliminaryProbe]],
  ['h17','p025','3 counts of graft – ₱611M flood-control contracts','Ombudsman','2026-08-18','By this date; court filing Oct 16, 2026','bail',null,true,[references.preliminaryProbe]],
  ['h18','p012','Graft and malversation – ₱77.2M Bulacan project','Ombudsman','2026-08-27','Court filing','wanted',null,false,[references.bulacanFiling]]
];

export const entries: CaseEntry[] = raw.map(
  ([id, politicianId, allegation, agency, date, detail, status, detained, by = false, sources]) =>
    ({ id, politicianId, ...politicians[politicianId], allegation, agency, date, detail, status, detained, by, sources })
);

export const statuses: Record<Status,[string,string]> = {
  'investigation': ['Under investigation','amber'], 'complaint':['Complaint filed','amber'], 'formal-complaint':['Formal complaint','amber'],
  'referred':['Referred','amber'], 'preliminary':['Preliminary investigation','amber'], 'pending-doj':['Pending DOJ resolution','amber'],
  charged: ['Formal charges filed','amber'], dismissed: ['Dismissed','blue'],
  acquitted: ['Acquitted','blue'], convicted: ['Convicted','red'],
  'wanted':['Wanted','red'], 'warrant':['Arrest warrant','red'], 'detained':['Detained','red'], 'custody':['In custody','red'], 'bail':['Out on bail','blue']
};
const dateMS = (d:string) => Date.parse(d+'T00:00:00Z');
export const elapsed = (e:CaseEntry) => Math.round((dateMS(e.detained || SNAPSHOT)-dateMS(e.date))/86400000);
export const custody = (e:CaseEntry) => e.status==='detained' || e.status==='custody';
export const activeWanted = (e:CaseEntry) => e.status==='wanted' || e.status==='warrant';
export const unique = (rows:CaseEntry[], predicate: (e:CaseEntry)=>boolean = ()=>true) => new Set(rows.filter(predicate).map(r=>r.politicianId)).size;

export type StatusFilter = 'all' | 'custody-group' | 'wanted-group' | 'open-group' |
  'bail' | 'charged' | 'dismissed' | 'acquitted' | 'convicted';

export function matchesStatus(e: CaseEntry, filter: StatusFilter): boolean {
  switch (filter) {
    case 'all': return true;
    case 'custody-group': return custody(e);
    case 'wanted-group': return activeWanted(e);
    case 'open-group': return ['investigation', 'complaint', 'formal-complaint', 'referred', 'preliminary', 'pending-doj'].includes(e.status);
    default: return e.status === filter;
  }
}

function validDate(date: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(dateMS(date)) &&
    new Date(dateMS(date)).toISOString().slice(0, 10) === date;
}

export function validateEntries(rows: readonly CaseEntry[], snapshot: string = SNAPSHOT): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  if (!validDate(snapshot)) return ['Invalid snapshot date. Use YYYY-MM-DD.'];
  for (const e of rows) {
    const fail = (message: string) => errors.push(`${e.id}: ${message}`);
    if (!e.id.trim() || ids.has(e.id)) fail('Missing or duplicate record ID');
    ids.add(e.id);
    const person = politicians[e.politicianId];
    if (!person || person.name !== e.name || person.chamber !== e.chamber || person.former !== e.former)
      fail('Politician mismatch');
    if (e.chamber === 'senate' && e.former) fail('Former senator');
    if (!e.name.trim() || !e.agency.trim() || !e.allegation.trim()) fail('Missing required text');
    if (!Object.hasOwn(statuses, e.status)) fail('Unknown status');
    if (!validDate(e.date) || e.date < '2025-01-01' || e.date > snapshot) fail('Invalid record date');
    if (custody(e) && !e.detained) fail('Missing first detention date');
    if (e.detained !== null && (!validDate(e.detained) || e.detained < e.date || e.detained > snapshot))
      fail('Invalid detention date');
    for (const source of e.sources ?? []) {
      if (!source.publisher?.trim()) fail('Missing source publisher');
      if (!URL.canParse(source.url) || !['http:', 'https:'].includes(new URL(source.url).protocol))
        fail('Invalid source URL');
      for (const date of [source.publishedOn, source.verifiedOn]) {
        if (date !== undefined && (!validDate(date) || date > snapshot)) fail('Invalid source date');
      }
    }
  }
  return errors;
}
