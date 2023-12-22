import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmTab } from './HmTab';

describe('HmTab', () => {
  let component: HmTab;
  let fixture: ComponentFixture<HmTab>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ HmTab ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HmTab);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
