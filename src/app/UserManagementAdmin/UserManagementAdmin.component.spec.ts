import { ComponentFixture, TestBed } from '@angular/core/testing';

  import { UserManagementAdminComponent } from './UserManagementAdmin.component';
  
  describe('UserManagementAdminComponent', () => {
    let component: UserManagementAdminComponent;
    let fixture: ComponentFixture<UserManagementAdminComponent>;
  
    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [UserManagementAdminComponent]
      });
      fixture = TestBed.createComponent(UserManagementAdminComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });
  
    it('should create', () => {
      expect(component).toBeTruthy();
    });
  });