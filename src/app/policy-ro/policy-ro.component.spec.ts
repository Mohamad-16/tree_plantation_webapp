import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyROComponent } from './policy-ro.component';

describe('PolicyROComponent', () => {
  let component: PolicyROComponent;
  let fixture: ComponentFixture<PolicyROComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PolicyROComponent]
    });
    fixture = TestBed.createComponent(PolicyROComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
