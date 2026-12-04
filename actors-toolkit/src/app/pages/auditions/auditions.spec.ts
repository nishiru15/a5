import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Auditions } from './auditions';

describe('Auditions', () => {
  let component: Auditions;
  let fixture: ComponentFixture<Auditions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Auditions],
    }).compileComponents();

    fixture = TestBed.createComponent(Auditions);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
