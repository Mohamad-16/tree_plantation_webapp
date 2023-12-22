import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmImage } from './HmImage';

describe('HmImage', () => {
  let component: HmImage;
  let fixture: ComponentFixture<HmImage>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmImage]
    });
    fixture = TestBed.createComponent(HmImage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
