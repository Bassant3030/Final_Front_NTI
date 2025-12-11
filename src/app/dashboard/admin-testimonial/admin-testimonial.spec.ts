import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminTestimonial } from './admin-testimonial';

describe('AdminTestimonial', () => {
  let component: AdminTestimonial;
  let fixture: ComponentFixture<AdminTestimonial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminTestimonial]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminTestimonial);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
