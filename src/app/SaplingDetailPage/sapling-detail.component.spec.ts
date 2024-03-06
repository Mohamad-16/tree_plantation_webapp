import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaplingDetailComponent } from './sapling-detail.component';

describe('SaplingDetailComponent', () => {
  let component: SaplingDetailComponent;
  let fixture: ComponentFixture<SaplingDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SaplingDetailComponent]
    });
    fixture = TestBed.createComponent(SaplingDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
