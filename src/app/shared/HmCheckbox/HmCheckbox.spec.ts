import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmCheckbox } from './HmCheckbox';

describe('HmCheckbox', () => {
  let component: HmCheckbox;
  let fixture: ComponentFixture<HmCheckbox>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmCheckbox]
    });
    fixture = TestBed.createComponent(HmCheckbox);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
