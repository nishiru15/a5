import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import {forkJoin } from 'rxjs';
import { Tmdb, PersonDetails, Credit } from '../../services/tmdb';

type MediaFilter = 'all'| 'movie' | 'tv';

interface YearGroup{
  year: number;
  age: number| null;
  credits: Credit[];
}

@Component({
  imports: [RouterLink],
  selector: 'app-actor-detail',
  styleUrl: './actor-detail.css',
  templateUrl: './actor-detail.html',
})
export class ActorDetail {
  private route= inject(ActivatedRoute);
  private tmdb = inject(Tmdb);
  private title= inject(Title);
  person= signal<PersonDetails| null>(null);
  credits= signal<Credit[]>([]);
  loading = signal(true);
  error = signal('');

  mediaFilter= signal<MediaFilter>('all');
  newestFirst=signal(false);
  hideSelf= signal(true);
  filters: {value: MediaFilter; label: string}[] =[
    {value: 'all', label: 'All'},
    {value: 'movie', label: 'Film'},
    {value: 'tv', label: 'TV'},
  ];
  photo = computed(()=> this.tmdb.imageUrl(this.person()?.profile_path ?? null, 'w342'));
  filteredCredits= computed(()=>
    this.credits().filter(c=> this.year(c) !== null).filter(c => this.mediaFilter() === 'all' || c.media_type === this.mediaFilter()).filter(c => !this.hideSelf() || !/\b(self|himself|herself|themselves)\b/i.test(c.character ?? ''))
  );
  timeline= computed<YearGroup[]>(()=>{
    const groups= new Map<number, Credit[]>();
    for(const c of this.filteredCredits()){
      const y= this.year(c)!;
      groups.set(y, [...(groups.get(y) ?? []), c]);
    }
    const birthYear= this.birthYear();
    const list= [...groups.entries()].map(([year, credits]) => ({year, credits, age: birthYear ? year - birthYear : null,}));
    return list.sort((a, b)=> (this.newestFirst()? b.year- a.year: a.year- b.year));
  });
  stats= computed(()=>{
    const years= this.filteredCredits().map(c=> this.year(c)!);
    if(years.length === 0){
      return null;
    }
    const first= Math.min(...years);
    const latest= Math.max(...years);
    const birthYear= this.birthYear();
    return{total: years.length, first, yearsActive: latest - first + 1, ageAtFirst: birthYear ? first - birthYear : null,};
  });

  ngOnInit(){
    const id= Number(this.route.snapshot.paramMap.get('id'));
    forkJoin({person: this.tmdb.getPerson(id), credits: this.tmdb.getCredits(id),}).subscribe({
      next: ({ person, credits })=>{
        this.person.set(person);
        this.credits.set(credits.cast);
        this.title.setTitle(`${person.name} | Actor's Toolkit`);
        this.loading.set(false);},
      error: ()=>{
        this.error.set('Could not load this actor from TMDB.');
        this.loading.set(false);
      },
    });
  }

  year(c: Credit){
    const date= c.release_date|| c.first_air_date;
    return date? Number(date.slice(0, 4)): null;
  }

  creditTitle(c: Credit){
    return c.title?? c.name ?? 'Untitled';
  }

  private birthYear(){
    const b= this.person()?.birthday;
    return b? Number(b.slice(0, 4)): null;
  }
}


