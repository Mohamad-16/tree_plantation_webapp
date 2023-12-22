import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmDirection } from './HmDirection';

describe('HmDirection', () => {
  let component: HmDirection;
  let fixture: ComponentFixture<HmDirection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ HmDirection ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HmDirection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
