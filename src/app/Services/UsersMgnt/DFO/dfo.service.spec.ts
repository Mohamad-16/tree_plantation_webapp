import { TestBed } from '@angular/core/testing';

import { DfoService } from './dfo.service';

describe('DfoService', () => {
  let service: DfoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DfoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
