import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmChart2Component } from './HmChart2';

describe('HmButtonComponent', () => {
  let component: HmChart2Component;
  let fixture: ComponentFixture<HmChart2Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmChart2Component]
    });
    fixture = TestBed.createComponent(HmChart2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
