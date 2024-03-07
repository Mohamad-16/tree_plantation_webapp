import { ComponentFixture, TestBed } from '@angular/core/testing';

  import { NurseryManagementComponent } from './NurseryManagement.component';
  
  describe('NurseryManagementComponent', () => {
    let component: NurseryManagementComponent;
    let fixture: ComponentFixture<NurseryManagementComponent>;
  
    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [NurseryManagementComponent]
      });
      fixture = TestBed.createComponent(NurseryManagementComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });
  
    it('should create', () => {
      expect(component).toBeTruthy();
    });
  });