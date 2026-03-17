import { TestBed } from '@angular/core/testing';

import { Rapportino } from './rapportino';

describe('Rapportino', () => {
  let service: Rapportino;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Rapportino);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
