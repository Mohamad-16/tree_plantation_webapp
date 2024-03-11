import { TestBed } from '@angular/core/testing';

import { MasterDataApiService } from './master-data-api.service';

describe('MasterDataApiService', () => {
  let service: MasterDataApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MasterDataApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
