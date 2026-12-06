import { Component, input, output } from '@angular/core';
import {DatePipe } from '@angular/common';
import { Audition, AuditionStatus, STATUSES } from '../../services/audition-store';

@Component({
  imports: [DatePipe],
  selector: 'app-audition-card',
  styleUrl: './audition-card.css',
  templateUrl: './audition-card.html',
})
export class AuditionCard{
  audition= input.required<Audition>();
  statusChange= output<AuditionStatus>();
  deleted= output<void>();
  statuses = STATUSES;
  onStatusChange(event: Event){
    const value= (event.target as HTMLSelectElement).value as AuditionStatus;
    this.statusChange.emit(value);
  }  
}
