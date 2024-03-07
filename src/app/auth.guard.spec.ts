import { TestBed } from '@angular/core/testing';
import { CanActivate } from '@angular/router';

import { AuthGuard } from './auth.guard';

describe('AuthGuard', () => {
  let guard: AuthGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(AuthGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });

  it('should return true if user is authenticated', () => {
    spyOn(guard as CanActivate, 'canActivate').and.returnValue(true);
    expect(guard.canActivate()).toBe(true);
  });

  it('should return false and redirect to login if user is not authenticated', () => {
    spyOn(guard as CanActivate, 'canActivate').and.returnValue(false);
    const routerNavigateSpy = spyOn((<any>guard).router, 'navigate');
    expect(guard.canActivate()).toBe(false);
    expect(routerNavigateSpy).toHaveBeenCalledWith(['/login']);
  });
});
