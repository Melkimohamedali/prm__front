import { TestBed } from '@angular/core/testing';

import { AuthinterceptorServiceService } from './authinterceptor-service.service';

describe('AuthinterceptorServiceService', () => {
  let service: AuthinterceptorServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthinterceptorServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
