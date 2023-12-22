import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmMoreMenu } from './HmMoreMenu';

describe('HmMoreMenu', () => {
  let component: HmMoreMenu;
  let fixture: ComponentFixture<HmMoreMenu>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmMoreMenu]
    });
    fixture = TestBed.createComponent(HmMoreMenu);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
