import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmInlineTable } from './HmInlineTable';

describe('HmInlineTable', () => {
  let component: HmInlineTable;
  let fixture: ComponentFixture<HmInlineTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HmInlineTable ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HmInlineTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
