import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmFloatingActionBar } from './HmFloatingActionBar';

describe('HmFloatingActionBar', () => {
  let component: HmFloatingActionBar;
  let fixture: ComponentFixture<HmFloatingActionBar>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmFloatingActionBar]
    });
    fixture = TestBed.createComponent(HmFloatingActionBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
