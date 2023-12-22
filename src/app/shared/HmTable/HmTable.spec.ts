import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmTable } from './HmTable';

describe('HmTable', () => {
  let component: HmTable;
  let fixture: ComponentFixture<HmTable>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmTable]
    });
    fixture = TestBed.createComponent(HmTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
