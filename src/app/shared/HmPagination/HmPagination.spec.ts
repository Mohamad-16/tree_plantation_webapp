import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmPagination } from './HmPagination';

describe('HmPagination', () => {
  let component: HmPagination;
  let fixture: ComponentFixture<HmPagination  *ngIf="total>0" >;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmPagination]
    });
    fixture = TestBed.createComponent(HmPagination);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
