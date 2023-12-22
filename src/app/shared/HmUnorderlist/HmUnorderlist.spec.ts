import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmUnorderlist } from './HmUnorderlist';

describe('HmUnorderlist', () => {
  let component: HmUnorderlist;
  let fixture: ComponentFixture<HmUnorderlist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ HmUnorderlist ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HmUnorderlist);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
