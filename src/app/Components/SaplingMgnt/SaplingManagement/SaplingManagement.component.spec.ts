import { ComponentFixture, TestBed } from '@angular/core/testing';

  import { SaplingManagementComponent } from './SaplingManagement.component';
  
  describe('SaplingManagementComponent', () => {
    let component: SaplingManagementComponent;
    let fixture: ComponentFixture<SaplingManagementComponent>;
  
    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [SaplingManagementComponent]
      });
      fixture = TestBed.createComponent(SaplingManagementComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });
  
    it('should create', () => {
      expect(component).toBeTruthy();
    });
  });