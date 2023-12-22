import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmAlertbar } from './HmAlertbar';

describe('HmAlertbar', () => {
  let component: HmAlertbar;
  let fixture: ComponentFixture<HmAlertbar>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmAlertbar]
    });
    fixture = TestBed.createComponent(HmAlertbar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
