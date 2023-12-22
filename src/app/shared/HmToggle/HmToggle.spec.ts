import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmToggle } from './HmToggle';

describe('HmToggle', () => {
  let component: HmToggle;
  let fixture: ComponentFixture<HmToggle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ HmToggle ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HmToggle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
