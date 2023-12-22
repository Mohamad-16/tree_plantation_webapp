import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmTextarea } from './HmTextarea';

describe('HmTextarea', () => {
  let component: HmTextarea;
  let fixture: ComponentFixture<HmTextarea>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ HmTextarea ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HmTextarea);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
