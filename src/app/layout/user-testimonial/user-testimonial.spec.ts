import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserTestimonial } from './user-testimonial';

describe('UserTestimonial', () => {
  let component: UserTestimonial;
  let fixture: ComponentFixture<UserTestimonial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserTestimonial]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserTestimonial);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
