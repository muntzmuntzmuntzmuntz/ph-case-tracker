import { Component, computed, signal, HostListener } from '@angular/core';
import { entries, Chamber, SNAPSHOT, statuses, elapsed, custody, matchesStatus, StatusFilter, unique } from './cases';

import { displayCase, formatDate } from './case-display';
import type { ChamberSummary, Scope, Sort, Statistic, View } from './dashboard.types';
import { SidebarComponent } from './components/sidebar.component';
import { StatCardComponent } from './components/stat-card.component';
import { ChamberCardComponent } from './components/chamber-card.component';
import { CaseFiltersComponent } from './components/case-filters.component';
import { CaseCardComponent } from './components/case-card.component';
import { CaseTableComponent } from './components/case-table.component';
import { TrackerGuideComponent } from './components/tracker-guide.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    SidebarComponent,
    StatCardComponent,
    ChamberCardComponent,
    CaseFiltersComponent,
    CaseCardComponent,
    CaseTableComponent,
    TrackerGuideComponent
  ],
  templateUrl: './app.component.html',
})
export class AppComponent {
  readonly snapshotLabel = formatDate(SNAPSHOT);
  readonly view = signal<View>(this.viewFromHash());
  readonly chamber = signal<Scope>(this.view()==='home'?'all':this.view() as Chamber);
  readonly filterStatus = signal<StatusFilter>('all');
  readonly query = signal('');
  readonly sort = signal<Sort>('default');
  readonly senateCount = unique(entries.filter(e=>e.chamber==='senate'));
  readonly houseCount = unique(entries.filter(e=>e.chamber==='house'));
  readonly scopeRows = computed(()=> this.view()==='home' ? entries : entries.filter(e=>e.chamber===this.view()));
  readonly stats = computed<Statistic[]>(()=>{
    const current = this.scopeRows();
    const tracked = unique(current);
    const detained = unique(current,custody);
    return [
      {key:'people',label:'Politicians tracked',value:tracked,note:this.view()==='home' ? this.senateCount+' senators · '+this.houseCount+' House members' : 'Unique politicians in this chamber'},
      {key:'custody',label:'Detained / in custody',value:detained,note:'Confirmed custody at snapshot'},
      {key:'records',label:'Case / referral records',value:current.length,note:'Includes grouped allegations'},
      {key:'notdetained',label:'No current custody recorded',value:tracked-detained,note:'Includes pending and wanted statuses'}
    ];
  });
  readonly chambers = computed<ChamberSummary[]>(()=> (['senate','house'] as Chamber[]).map(key=>{
    const group=entries.filter(e=>e.chamber===key);
    const total=unique(group), detained=unique(group,custody);
    return {key,name:key==='senate'?'Senators':'House of Representatives',total,detained,other:total-detained,records:group.length,percent: total ? detained / total * 100 : 0};
  }));
  readonly filtered = computed(()=>{
    const q=this.query().trim().toLocaleLowerCase();
    const c=this.chamber();
    const s=this.filterStatus();
    const rows=entries.filter(e=>{
      if(c!=='all' && e.chamber!==c) return false;
      if(!matchesStatus(e,s)) return false;
      return !q || [e.name,e.allegation,e.agency,e.detail,e.date,statuses[e.status][0],e.chamber==='senate'?'senator':'House of Representatives House members congressman congressmen'].join(' ').toLocaleLowerCase().includes(q);
    });
    switch(this.sort()){
      case 'elapsed-desc':rows.sort((a,b)=>elapsed(b)-elapsed(a));break;
      case 'elapsed-asc':rows.sort((a,b)=>elapsed(a)-elapsed(b));break;
      case 'newest':rows.sort((a,b)=>b.date.localeCompare(a.date));break;
      case 'oldest':rows.sort((a,b)=>a.date.localeCompare(b.date));break;
      case 'name':rows.sort((a,b)=>a.name.localeCompare(b.name));break;
    }
    return rows;
  });
  readonly rows = computed(() => this.filtered().map(displayCase));
  readonly hasFilters=computed(()=>this.chamber()!==(this.view()==='home'?'all':this.view())||this.filterStatus()!=='all'||this.query().length>0||this.sort()!=='default');
  readonly title=computed(()=>this.view()==='home'?'Philippine Case Tracker':this.view()==='senate'?'Senators Case Tracker':'House of Representatives Case Tracker');
  readonly subtitle=computed(()=>this.view()==='home'?'Complaints, referrals and custody records since 2025.':this.view()==='senate'?'Sitting senators with tracked complaints, referrals and cases.':'Current and former House members in the flood-control case tracker.');
  readonly breadcrumb=computed(()=>this.view()==='home'?'Overview':this.view()==='senate'?'Senators':'House of Representatives');

  viewFromHash():View {
    const key=location.hash.slice(1);
    return key==='senate'||key==='house'?key:'home';
  }
  @HostListener('window:hashchange')
  syncView():void{
    this.view.set(this.viewFromHash());
    this.reset();
    window.scrollTo(0, 0);
  }
  go(view:View):void{
    if(this.view()===view) {this.reset();return;}
    location.hash=view;
  }
  reset():void{
    this.query.set('');
    this.chamber.set(this.view()==='home'?'all':this.view() as Chamber);
    this.filterStatus.set('all');this.sort.set('default');
  }
}
