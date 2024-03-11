import { TestBed } from '@angular/core/testing';

import { EmailExistValidatorService } from './email-exist-validator.service';

describe('EmailExistValidatorService', () => {
  let service: EmailExistValidatorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EmailExistValidatorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
