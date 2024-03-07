import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmDatePickerN } from './HmDatePickerN';

describe('HmDatePicker', () => {
  let component: HmDatePickerN;
  let fixture: ComponentFixture<HmDatePickerN>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ HmDatePickerN ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HmDatePickerN);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
