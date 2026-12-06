import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AuditionCard } from './audition-card';

describe('AuditionCard', () => {
  let component: AuditionCard;
  let fixture: ComponentFixture<AuditionCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuditionCard],
    }).compileComponents();

    fixture = TestBed.createComponent(AuditionCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
