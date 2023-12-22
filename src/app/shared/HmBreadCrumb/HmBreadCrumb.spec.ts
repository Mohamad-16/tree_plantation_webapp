import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmBreadCrumb } from './HmBreadCrumb';

describe('HmBreadCrumb', () => {
  let component: HmBreadCrumb;
  let fixture: ComponentFixture<HmBreadCrumb>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmBreadCrumb]
    });
    fixture = TestBed.createComponent(HmBreadCrumb);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
