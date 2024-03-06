import { ComponentFixture, TestBed } from '@angular/core/testing';

  import { UserManagementROComponent } from './UserManagementRO.component';
  
  describe('UserManagementROComponent', () => {
    let component: UserManagementROComponent;
    let fixture: ComponentFixture<UserManagementROComponent>;
  
    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [UserManagementROComponent]
      });
      fixture = TestBed.createComponent(UserManagementROComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });
  
    it('should create', () => {
      expect(component).toBeTruthy();
    });
  });