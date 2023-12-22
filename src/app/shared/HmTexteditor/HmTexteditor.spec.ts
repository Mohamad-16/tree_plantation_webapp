import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmTexteditor } from './HmTexteditor';

describe('HmTexteditor', () => {
  let component: HmTexteditor;
  let fixture: ComponentFixture<HmTexteditor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ HmTexteditor ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HmTexteditor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
