import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmAdvancedFilter } from './HmAdvancedFilter';

describe('HmAdvancedFilter', () => {
  let component: HmAdvancedFilter;
  let fixture: ComponentFixture<HmAdvancedFilter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HmAdvancedFilter ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HmAdvancedFilter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
