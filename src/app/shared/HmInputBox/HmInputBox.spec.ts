import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmInputBox } from './HmInputBox';

describe('HmInputBox', () => {
  let component: HmInputBox;
  let fixture: ComponentFixture<HmInputBox>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmInputBox]
    });
    fixture = TestBed.createComponent(HmInputBox);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
