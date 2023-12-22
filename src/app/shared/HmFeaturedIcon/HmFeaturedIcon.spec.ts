import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmFeaturedIcon } from './HmFeaturedIcon';

describe('HmFeaturedIcon', () => {
  let component: HmFeaturedIcon;
  let fixture: ComponentFixture<HmFeaturedIcon>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmFeaturedIcon]
    });
    fixture = TestBed.createComponent(HmFeaturedIcon);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
