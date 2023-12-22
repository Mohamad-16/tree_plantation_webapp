import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmTimePicker } from './HmTimePicker';

describe('HmTimePicker', () => {
  let component: HmTimePicker;
  let fixture: ComponentFixture<HmTimePicker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HmTimePicker ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HmTimePicker);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
