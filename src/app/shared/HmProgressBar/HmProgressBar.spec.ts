import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmProgressBar } from './HmProgressBar';

describe('HmProgressBar', () => {
  let component: HmProgressBar;
  let fixture: ComponentFixture<HmProgressBar>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmProgressBar]
    });
    fixture = TestBed.createComponent(HmProgressBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
