import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmAutocomplete } from './HmAutocomplete';

describe('HmAutocomplete', () => {
  let component: HmAutocomplete;
  let fixture: ComponentFixture<HmAutocomplete>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmAutocomplete]
    });
    fixture = TestBed.createComponent(HmAutocomplete);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
