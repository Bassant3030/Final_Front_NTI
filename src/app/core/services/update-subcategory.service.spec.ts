import { TestBed } from '@angular/core/testing';

import { UpdateSubcategoryService } from './update-subcategory.service';

describe('UpdateSubcategoryService', () => {
  let service: UpdateSubcategoryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UpdateSubcategoryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
