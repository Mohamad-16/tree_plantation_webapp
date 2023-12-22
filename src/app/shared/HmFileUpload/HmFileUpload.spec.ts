import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmFileUpload } from './HmFileUpload';

describe('HmFileUpload', () => {
  let component: HmFileUpload;
  let fixture: ComponentFixture<HmFileUpload>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmFileUpload]
    });
    fixture = TestBed.createComponent(HmFileUpload);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
