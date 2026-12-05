import { Component, computed, inject, input } from '@angular/core';
import {PersonResult, Tmdb} from '../../services/tmdb';
import { RouterLink } from '@angular/router';


@Component({
  imports: [RouterLink],
  selector: 'app-actor-card',
  styleUrl: './actor-card.css',
  templateUrl: './actor-card.html',
})
export class ActorCard {
  private tmdb= inject(Tmdb);
  actor= input.required<PersonResult>();
  photo= computed(()=> this.tmdb.imageUrl(this.actor().profile_path));
  knownFor= computed(()=>this.actor().known_for.map(work=>work.title??work.name).filter(Boolean).slice(0,3).join(', '));
}
