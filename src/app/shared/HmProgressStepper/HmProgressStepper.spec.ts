import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmProgressStepper } from './HmProgressStepper';

describe('HmProgressStepper', () => {
  let component: HmProgressStepper;
  let fixture: ComponentFixture<HmProgressStepper>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ HmProgressStepper ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HmProgressStepper);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
