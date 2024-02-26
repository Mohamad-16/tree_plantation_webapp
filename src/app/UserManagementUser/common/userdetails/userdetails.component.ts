import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DetailService } from '@app/Services/detail.service';

@Component({

  selector: 'app-userdetails',
  templateUrl: './userdetails.component.html',
  styleUrls: ['./userdetails.component.css']
})
export class UserdetailsComponent {
  userDetails:any;
  constructor(private router: Router, private detailService: DetailService) {
    this.userDetails = detailService.userData;
    this.userDetails.is_active = this.userDetails.is_active ? "Active" : "Inactive";
    console.log(this.userDetails);
    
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
