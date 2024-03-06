import { ComponentFixture, TestBed } from '@angular/core/testing';

  import { SchemesDetailComponent } from './SchemesDetail.component';
  
  describe('EditprofileComponent', () => {
    let component: SchemesDetailComponent;
    let fixture: ComponentFixture<SchemesDetailComponent>;
  
    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [SchemesDetailComponent]
      });
      fixture = TestBed.createComponent(SchemesDetailComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });
  
    it('should create', () => {
      expect(component).toBeTruthy();
    });
  });