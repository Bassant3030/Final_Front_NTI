import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdatePurchase } from './update-purchase';

describe('UpdatePurchase', () => {
  let component: UpdatePurchase;
  let fixture: ComponentFixture<UpdatePurchase>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdatePurchase]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdatePurchase);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
