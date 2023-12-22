import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmMultiSelect } from './HmMultiSelect';

describe('HmMultiSelect', () => {
  let component: HmMultiSelect;
  let fixture: ComponentFixture<HmMultiSelect>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HmMultiSelect ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HmMultiSelect);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
