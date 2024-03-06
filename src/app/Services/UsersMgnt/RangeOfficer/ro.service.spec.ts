import { TestBed } from '@angular/core/testing';

import { RoService } from './ro.service';

describe('RoService', () => {
  let service: RoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
