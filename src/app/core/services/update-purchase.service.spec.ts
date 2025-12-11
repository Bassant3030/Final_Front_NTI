import { TestBed } from '@angular/core/testing';

import { UpdatePurchaseService } from './update-purchase.service';

describe('UpdatePurchaseService', () => {
  let service: UpdatePurchaseService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UpdatePurchaseService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
