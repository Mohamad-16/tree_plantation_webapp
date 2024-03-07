import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomPop } from './CustomPop';

describe('HmPopover', () => {
  let component: CustomPop;
  let fixture: ComponentFixture<CustomPop>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CustomPop]
    });
    fixture = TestBed.createComponent(CustomPop);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
