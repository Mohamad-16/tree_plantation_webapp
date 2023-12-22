import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmRadio } from './HmRadio';

describe('HmRadio', () => {
  let component: HmRadio;
  let fixture: ComponentFixture<HmRadio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ HmRadio ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HmRadio);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
