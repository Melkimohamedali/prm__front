import { TestBed } from '@angular/core/testing';

import { TokenstorageServiceService } from './tokenstorage-service.service';

describe('TokenstorageServiceService', () => {
  let service: TokenstorageServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TokenstorageServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
