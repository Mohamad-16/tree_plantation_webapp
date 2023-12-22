import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmBookmark } from './HmBookmark';

describe('HmBookmark', () => {
  let component: HmBookmark;
  let fixture: ComponentFixture<HmBookmark>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmBookmark]
    });
    fixture = TestBed.createComponent(HmBookmark);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
