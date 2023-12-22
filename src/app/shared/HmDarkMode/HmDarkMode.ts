import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { DarkModeService } from '../../services/dark-mode/dark-mode.service';
import { HmToggle } from '../HmToggle/HmToggle';
import { HmIcon } from '../HmIcon/HmIcon';
import { HmButton } from '../HmButton/HmButton';
@Component({
  selector: 'HmDarkMode',
 templateUrl:'HmDarkMode.html',
 styleUrls: ['./HmDarkMode.css'],
  standalone: true,
  imports: [CommonModule, HmIcon, HmToggle, HmButton]
})
export class HmDarkMode implements OnInit {
  darkModeEnabled$ = this.darkModeService.darkModeEnabled$;
icon ='oi-sun';
isDark:any;
  private unsubscribe$ = new Subject();

  constructor(private darkModeService: DarkModeService) { }

  ngOnInit(): void {
    this.darkModeEnabled$.pipe(takeUntil(this.unsubscribe$));
   
  }
  
  ngOnDestroy(): void {
    this.unsubscribe$.next(null);
    this.unsubscribe$.complete();
  }

  toggleDarkMode(): void {
    this.darkModeService.toggleDarkMode();
    this.isDark = this.darkModeEnabled$.value
    if(this.isDark){
      
      this.icon ='ph:moon-fill'
    }
    else{
      this.icon ='oi-sun'
    }
    
  }

}
