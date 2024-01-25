import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ApiService } from "@app/api.service";

 
@Component({
  selector: "dashboard-component, DashboardComponent",
  templateUrl:'./Dashboard.component.html',styleUrls: ['./Dashboard.component.css']})
export class DashboardComponent {
  public dashBoardDetails : any;

  constructor(public apiService: ApiService){
    this.apiService.getDashboardDetails().subscribe(data=>{
      this.dashBoardDetails = data;
      // this.userCount  = this.dashBoardDetails[0].userCount;
      console.log('dashboardDataVerification',data)
    })

  }
  moreClick(event: any) {}
}
