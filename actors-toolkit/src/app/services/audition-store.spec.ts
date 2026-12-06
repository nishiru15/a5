import { TestBed } from '@angular/core/testing';
import { AuditionStore } from './audition-store';

describe('AuditionStore', () => {
  let service: AuditionStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuditionStore);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
