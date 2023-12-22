import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmGridList } from './HmGridList';

describe('HmGridList', () => {
  let component: HmGridList;
  let fixture: ComponentFixture<HmGridList>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmGridList]
    });
    fixture = TestBed.createComponent(HmGridList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
