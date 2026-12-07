import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule,NgForm } from '@angular/forms';
import {AuditionStore, Audition, AuditionStatus, STATUSES, PROJECT_TYPES} from '../../services/audition-store';
import { AuditionCard } from '../../components/audition-card/audition-card';

@Component({
  imports: [FormsModule, AuditionCard],
  selector: 'app-auditions',
  styleUrl: './auditions.css',
  templateUrl: './auditions.html',
})
export class Auditions {
  private store= inject(AuditionStore);
  statuses= STATUSES;
  types= PROJECT_TYPES;  
  draft= this.emptyDraft();
  savedMessage= signal('');
  statusFilter= signal<'All'| AuditionStatus>('All');
  searchText= signal('');
  visible= computed(()=>{
    const text= this.searchText().toLowerCase().trim();
    return this.store.auditions().filter(a=> this.statusFilter()=== 'All'|| a.status=== this.statusFilter()).filter(a=>!text|| `${a.role} ${a.project} ${a.castingDirector}`.toLowerCase().includes(text)).sort((a, b)=> b.date.localeCompare(a.date));
  });  
  stats= computed(()=>{
    const all= this.store.auditions();
    const auditioned= all.filter(a=> a.status!== 'Submitted').length;
    const callbacks= all.filter(a => a.status=== 'Callback'|| a.status=== 'Booked').length;
    return{
      total: all.length,
      callbacks,
      booked: all.filter(a=> a.status=== 'Booked').length,
      callbackRate: auditioned? Math.round((callbacks / auditioned)*100): 0,
    };
  });

  addAudition(form: NgForm){
    if(form.invalid){
      return;
    } 
    this.store.add({ ...this.draft });
    this.savedMessage.set(`Saved ${this.draft.role} in ${this.draft.project}.`);
    this.draft= this.emptyDraft();
    form.resetForm(this.draft);
  }

  changeStatus(audition: Audition, status: AuditionStatus){
    this.store.update({ ...audition, status});
  }

  remove(audition: Audition){
    if(confirm(`Delete your audition for ${audition.role}?`)){
      this.store.remove(audition.id);
    }
  }

  onSearch(event: Event){
    this.searchText.set((event.target as HTMLInputElement).value);
  }

  onFilter(event: Event){
    this.statusFilter.set((event.target as HTMLSelectElement).value as 'All'| AuditionStatus);
  }

  private emptyDraft(): Omit<Audition, 'id'>{
    return{
      role: '',
      project: '',
      type: 'Film',
      date: new Date().toLocaleDateString('en-CA')
      ,castingDirector: '',
      status: 'Auditioned',
      notes: '',
    };
  }

}
