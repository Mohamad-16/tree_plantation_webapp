import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmBadge } from './HmBadge';

describe('HmBadge', () => {
  let component: HmBadge;
  let fixture: ComponentFixture<HmBadge>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmBadge]
    });
    fixture = TestBed.createComponent(HmBadge);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
