import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmLabel } from './HmLabel';

describe('HmLabel', () => {
  let component: HmLabel;
  let fixture: ComponentFixture<HmLabel>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmLabel]
    });
    fixture = TestBed.createComponent(HmLabel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
