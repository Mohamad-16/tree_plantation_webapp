import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmNavMenuLeft1 } from './HmNavMenuLeft1';

describe('HmNavMenuLeft1', () => {
  let component: HmNavMenuLeft1;
  let fixture: ComponentFixture<HmNavMenuLeft1>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmNavMenuLeft1]
    });
    fixture = TestBed.createComponent(HmNavMenuLeft1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
