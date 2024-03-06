import { TestBed } from '@angular/core/testing';

import { SaplingServiceService } from './sapling-service.service';

describe('SaplingServiceService', () => {
  let service: SaplingServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SaplingServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
