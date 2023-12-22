import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmPopover } from './HmPopover';

describe('HmPopover', () => {
  let component: HmPopover;
  let fixture: ComponentFixture<HmPopover>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmPopover]
    });
    fixture = TestBed.createComponent(HmPopover);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
