import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmTag } from './HmTag';

describe('HmTag', () => {
  let component: HmTag;
  let fixture: ComponentFixture<HmTag>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ HmTag ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HmTag);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
