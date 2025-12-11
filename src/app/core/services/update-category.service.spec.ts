import { TestBed } from '@angular/core/testing';

import { UpdateCategoryService } from './update-category.service';

describe('UpdateCategoryService', () => {
  let service: UpdateCategoryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UpdateCategoryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
