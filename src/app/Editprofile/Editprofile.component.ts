import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";

 
@Component({
  selector: "editprofile-component, EditprofileComponent",
  templateUrl:'./Editprofile.component.html',styleUrls: ['./Editprofile.component.css']})
export class EditprofileComponent {
  constructor(private router: Router) {}
  breadCrumbList = [
    {
      name: "Home",
      href: '/dashboard', current: false 
    },
    {
      name: "Edit Profile",
      href: '/editprofile', current: true 
    },
  ];
  editOnClick(event: any) {}
  ViewDetailsClick(event: any) {}
  settingsClick(event: any) {}
  profileImageClick(event: any) {}
  firstNameChange(event: any) {}
  lastNameChange(event: any) {}
  dobChange(event: any) {}
  mobileChange(event: any) {}
  emailChange(event: any) {}
  passwordChange(event: any) {}
  changePasswordClick(event: any) {}
  organisationChange(event: any) {}
  userIdChange(event: any) {}
  roleChange(event: any) {}
  cancelOnClick(event: any) {
    this.router.navigate(['/dashboard']);
  }
  updateOnClick(event: any) {}
}
