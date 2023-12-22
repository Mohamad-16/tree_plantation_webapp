import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmAvatar } from './HmAvatar';

describe('HmAvatar', () => {
  let component: HmAvatar;
  let fixture: ComponentFixture<HmAvatar>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmAvatar]
    });
    fixture = TestBed.createComponent(HmAvatar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
