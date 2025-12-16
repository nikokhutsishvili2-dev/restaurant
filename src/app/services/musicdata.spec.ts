import { TestBed } from '@angular/core/testing';

import { Musicdata } from './musicdata';

describe('Musicdata', () => {
  let service: Musicdata;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Musicdata);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
