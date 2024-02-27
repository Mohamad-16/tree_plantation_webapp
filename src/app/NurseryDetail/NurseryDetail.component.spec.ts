import { ComponentFixture, TestBed } from '@angular/core/testing';

  import { NurseryDetailComponent } from './NurseryDetail.component';
  
  describe('EditprofileComponent', () => {
    let component: NurseryDetailComponent;
    let fixture: ComponentFixture<NurseryDetailComponent>;
  
    beforeEach(() => {
      TestBed.configureTestingModule({
        declarations: [NurseryDetailComponent]
      });
      fixture = TestBed.createComponent(NurseryDetailComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });
  
    it('should create', () => {
      expect(component).toBeTruthy();
    });
  });