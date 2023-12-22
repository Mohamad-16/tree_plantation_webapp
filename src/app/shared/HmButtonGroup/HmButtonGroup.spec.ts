import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmButtonGroup } from './HmButtonGroup';

describe('HmButtonGroup', () => {
  let component: HmButtonGroup;
  let fixture: ComponentFixture<HmButtonGroup>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmButtonGroup]
    });
    fixture = TestBed.createComponent(HmButtonGroup);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
