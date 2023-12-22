import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmDatePicker } from './HmDatePicker';

describe('HmDatePicker', () => {
  let component: HmDatePicker;
  let fixture: ComponentFixture<HmDatePicker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ HmDatePicker ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HmDatePicker);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
