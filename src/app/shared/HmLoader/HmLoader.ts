// Copyright 2023 HMSPL
/**
 * (HmLoader - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'HmLoader',
  template: `
  <div role="status" class="absolute -translate-x-1/2 -translate-y-1/2 top-2/4 left-1/2" *ngIf="isLoading">
  
  <div class="wrapper">
	<div class="container">
		<svg version="1.1" viewBox="0 0 64 64" width="1em" xmlns="http://www.w3.org/2000/svg" id="spinner" width="15%">

	<circle class="path-gradient" cx="32" cy="32" r="28" fill="#ffffff" stroke="url(#sGD)" stroke-width="8" />
	<path class="path-solid" d="M 32,4 A 28 28,0,0,0,32,60" fill="#ffffff" stroke="#29BC72" stroke-width="8" stroke-linecap="round"/>
	
	<defs>
		<linearGradient id="sGD" gradientUnits="userSpaceOnUse" x1="32" y1="0" x2="32" y2="64">
			<stop stop-color="#29BC72" offset="0.1" stop-opacity="0" class="stop1"></stop>
			<stop stop-color="#29BC72" offset=".9" stop-opacity="1" class="stop2"></stop>
		</linearGradient>
	</defs>
	
	<animateTransform
		values="0,0,0;360,0,0" 
		attributeName="transform" 
		type="rotate" 
		repeatCount="indefinite" 
		dur="750ms">
	</animateTransform>
</svg>
		<div class="message" style="color: #29BC72;">Please wait</div>
	</div>
</div>

    <!-- <span class="sr-only">Loading...</span> -->
  </div>
  `,
  styles: [`

  :host {
  --spinner-color: #128fed;
  --spinner-size: 3em;
 }

  .wrapper {
    height: 100vh;
    max-height: 600px;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    overflow: hidden;
  }

  .message {
    text-align: center;
    margin-top: .25em;
  }

  #spinner {
    width: var(--spinner-size);
  }
  #sGD stop {
      stop-color: var(--spinner-color);
    }
    
  .path-solid {
      stroke: var(--spinner-color);
    }
    
  .path-gradient {}
 
  `],
})


export class HmLoader implements OnInit {
  @Input() isLoading: boolean = false;
  @Input() loaderColor: string = 'currentColor'; // To give the loader color
  constructor() { }

  ngOnInit(): void { }
}
