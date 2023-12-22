import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmNavMenuTop1 } from './HmNavMenuTop1';

describe('HmNavMenuTop1', () => {
  let component: HmNavMenuTop1;
  let fixture: ComponentFixture<HmNavMenuTop1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ HmNavMenuTop1 ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HmNavMenuTop1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
