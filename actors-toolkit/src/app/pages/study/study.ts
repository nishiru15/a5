import { Component, OnInit, inject, signal } from '@angular/core';
import { Tmdb, PersonResult, PeopleResponse} from '../../services/tmdb';
import { ActorCard } from '../../components/actor-card/actor-card';


@Component({
  imports: [ActorCard],
  selector: 'app-study',
  styleUrl: './study.css',
  templateUrl: './study.html',
})
export class Study implements OnInit {
  private tmdb= inject(Tmdb);
  results= signal<PersonResult[]>([]);
  searched= signal('');
  loading= signal(false);
  error = signal('');
  page= signal(1);
  totalPages = signal(0);
  totalResults = signal(0);
  ngOnInit(){
    this.load(1);
  }
  
  onSearch(text:string){
    this.searched.set(text.trim());
    this.load(1);
  }

  goToPage(page: number) {
    this.load(page);
    window.scrollTo({top: 0});
  }

  private load(page: number){
    const query= this.searched();
    const request= query? this.tmdb.searchPeople(query, page): this.tmdb.popularPeople(page);
    this.loading.set(true);
    this.error.set('');
    request.subscribe({
      next:(res: PeopleResponse)=> {
        this.results.set(res.results);
        this.page.set(res.page);
        this.totalPages.set(Math.min(res.total_pages, 500));
        this.totalResults.set(res.total_results);
        this.loading.set(false);
      },
      error:() =>{
        this.error.set('Couldnt reach TMDB, Check token and try again.');
        this.loading.set(false);
      },
    });
  }
}



