import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmAccordion1 } from './HmAccordion1';

describe('HmAccordion1', () => {
  let component: HmAccordion1;
  let fixture: ComponentFixture<HmAccordion1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ HmAccordion1 ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HmAccordion1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
