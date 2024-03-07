import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabelText } from './LabelText';

describe('LabelText', () => {
  let component: LabelText;
  let fixture: ComponentFixture<LabelText>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LabelText]
    });
    fixture = TestBed.createComponent(LabelText);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
