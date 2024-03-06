import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdvanceSaplingDetailComponent } from './advance-sapling-detail.component';

describe('AdvanceSaplingDetailComponent', () => {
  let component: AdvanceSaplingDetailComponent;
  let fixture: ComponentFixture<AdvanceSaplingDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdvanceSaplingDetailComponent]
    });
    fixture = TestBed.createComponent(AdvanceSaplingDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
