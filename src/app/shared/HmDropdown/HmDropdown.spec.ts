import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmDropdown } from './HmDropdown';

describe('HmDropdown', () => {
  let component: HmDropdown;
  let fixture: ComponentFixture<HmDropdown>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmDropdown]
    });
    fixture = TestBed.createComponent(HmDropdown);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
