import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmDarkMode } from './HmDarkMode';

describe('HmDarkMode', () => {
  let component: HmDarkMode;
  let fixture: ComponentFixture<HmDarkMode>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ HmDarkMode ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HmDarkMode);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
