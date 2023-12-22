import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmCircularButton } from './HmCircularButton';

describe('HmCircularButton', () => {
  let component: HmCircularButton;
  let fixture: ComponentFixture<HmCircularButton>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmCircularButton]
    });
    fixture = TestBed.createComponent(HmCircularButton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
