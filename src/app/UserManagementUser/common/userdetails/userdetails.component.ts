import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DetailService } from '@app/Services/detail.service';

@Component({

  selector: 'app-userdetails',
  templateUrl: './userdetails.component.html',
  styleUrls: ['./userdetails.component.css']
})
export class UserdetailsComponent implements OnInit{
  userDetails:any;
  userDetailsData:any;
  userROdetails:any;
  userROdetailsData:any;
  userDFOdetails:any;
  userDFOdetailsData:any;
  constructor(private router: Router, private detailService: DetailService) {
    
  }  

  ngOnInit(): void {
    this.getUserDetails();
    this.getUserROdetails();
    this.getUserDFOdetails();
  }

  getUserDetails(){
    this.userDetails = this.detailService.userData;    
    if (this.userDetails && this.userDetails.length > 0) {
      this.userDetailsData = this.userDetails[0].event;
      this.userDetails.is_active = this.userDetailsData?.is_active ? "Active" : "Inactive";
    } else {
      console.error("User details not found or empty.");
    }
  }

  getUserROdetails(){
    this.userROdetails = this.detailService.userROdata;    
    if (this.userROdetails && this.userROdetails.length > 0) {
      this.userROdetailsData = this.userROdetails[0].event;
      this.userROdetails.is_active = this.userROdetailsData?.isActive ? "Active" : "Inactive";
    } else {
      console.error("User details not found or empty.");
    }
  }

  getUserDFOdetails(){
    this.userDFOdetails = this.detailService.userDFOdata;    
    if (this.userDFOdetails && this.userDFOdetails.length > 0) {
      this.userDFOdetailsData = this.userDFOdetails[0].event;
      this.userDFOdetails.is_active = this.userDFOdetailsData?.isActive ? "Active" : "Inactive";
    } else {
      console.error("User details not found or empty.");
    }
  }

  dateChange(event:any){
    let newDate = new Date(event).toLocaleDateString('en-GB').split('/').join('-')
    return newDate;
  }

  breadCrumbList = [
    {
      name: "All Users",
      href: 'layout/usermanagementuser',
      current: false
    },
    {
      name: "View Details",
      href: '/layout/userdetails',
      current: true
    },
  ];

  breadCrumbData(event: any) {

    this.router.navigate([event.href]);

  }
}
