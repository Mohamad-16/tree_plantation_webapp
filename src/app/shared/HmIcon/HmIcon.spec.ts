import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmIcon } from './HmIcon';

describe('HmIcon', () => {
  let component: HmIcon;
  let fixture: ComponentFixture<HmIcon>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmIcon]
    });
    fixture = TestBed.createComponent(HmIcon);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
