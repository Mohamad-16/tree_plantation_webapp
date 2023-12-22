import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmButton } from './HmButton';

describe('HmButton', () => {
  let component: HmButton;
  let fixture: ComponentFixture<HmButton>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmButton]
    });
    fixture = TestBed.createComponent(HmButton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
