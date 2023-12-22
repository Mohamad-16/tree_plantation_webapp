import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmAccordion } from './HmAccordion';

describe('HmAccordion', () => {
  let component: HmAccordion;
  let fixture: ComponentFixture<HmAccordion>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmAccordion]
    });
    fixture = TestBed.createComponent(HmAccordion);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
