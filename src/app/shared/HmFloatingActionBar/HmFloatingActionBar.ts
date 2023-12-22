// Copyright 2023 HMSPL
/**
 * (HmFloatingActionBar - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { HmButton } from '../HmButton/HmButton';

@Component({
  selector: 'HmFloatingActionBar',
  templateUrl: './HmFloatingActionBar.html',
  standalone: true,
  imports: [CommonModule, HmButton],
})
export class HmFloatingActionBar implements OnInit {
  constructor() { }

  ngOnInit(): void { }
}
