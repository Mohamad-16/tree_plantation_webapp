import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HmModal } from './HmModal';

describe('HmModal', () => {
  let component: HmModal;
  let fixture: ComponentFixture<HmModal>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HmModal]
    });
    fixture = TestBed.createComponent(HmModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
