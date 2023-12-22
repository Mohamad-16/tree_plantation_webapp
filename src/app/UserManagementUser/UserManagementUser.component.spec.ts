import { ComponentFixture, TestBed } from '@angular/core/testing';

  import { UserManagementUserComponent } from './UserManagementUser.component';
  
  describe('UserManagementUserComponent', () => {
    let component: UserManagementUserComponent;
    let fixture: ComponentFixture<UserManagementUserComponent>;
  
    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [UserManagementUserComponent]
      });
      fixture = TestBed.createComponent(UserManagementUserComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });
  
    it('should create', () => {
      expect(component).toBeTruthy();
    });
  });