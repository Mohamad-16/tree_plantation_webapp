import { Component, OnInit } from "@angular/core";
import { QueryParam } from "@app/Interface/QueryParams/query-param";
import { AuthService } from "@app/Services/Common/auth.service";
import { DashboardService } from "@app/Services/Dashboard/dashboard.service";
import { SchemeService } from "@app/Services/Schemes/scheme.service";
import { DfoService } from "@app/Services/UsersMgnt/DFO/dfo.service";
import { UserService } from "@app/Services/UsersMgnt/User/user.service";

@Component({
  selector: "dashboard-component, DashboardComponent",
  templateUrl:'./Dashboard.component.html',styleUrls: ['./Dashboard.component.css']})
export class DashboardComponent implements OnInit {
  dashBoardDetails : any;
  schemesList:any;
  totalUsers:any;
  totalSchemes:any;
  saplingsPlating:any;
  districtData:string ="";
  loading: boolean = false;

  constructor(public dashboardService: DashboardService, 
    private authService: AuthService, 
    private adminService: DfoService,
    private userService: UserService,
    private schemeService: SchemeService
    ){}
  
  async ngOnInit() {
    try {
        await this.setDefault();
        await this.getList();
        await this.getScheme();
        await this.getSapling();
    } catch (error) {
        console.error('Error in ngOnInit:', error);
    }
}

setDefault() {
  return new Promise<void>((resolve, reject) => {
      this.districtData = "";
      const roleID = this.authService.getAdminRoleID();
      const adminID = this.authService.getAdminId();
      if (roleID != 3) {
          this.adminService.getDFODetails(adminID).subscribe((data: any) => {
              this.districtData = data.adminsDetail.workLocationDistrict;
              resolve(); // Resolve when the district data is set
          }, error => {
              console.error('Error in setDefault:', error);
              reject(error); // Reject if there's an error
          });
      } else {
          resolve(); // Resolve immediately if roleID is 3
      }
  });
}

  async getList(){
    
    try {

      const userData = {
        "searchBy":"",
        "circle": "",
        "division": "",
        "ranges": "",
        "index": 0,
        "limit": 1,
        "orderByTable": "users",
        "orderByField": "userId",
        "sort": "DESC",
        "aggregator": "and",
        "filters": [
            {
                "tableName": "users",
                "fieldName": "is_deleted",
                "operator": "=",
                "fieldValue": false
            }
        ]
      }
      this.loading = true;
      this.userService.getUsersList(userData).subscribe(
        response => {
          this.loading = false;
          // Handle successful response here
          this.totalUsers = response.total;
        },
        error => {
          this.loading = false;
          // Handle error here
          console.error(error);
          
        }
      );
    } catch (error) {
      this.loading = false;
      console.error('Error fetching tatal user data:', error);
    }

    try {
      const totalScheme: QueryParam = {
        "searchBy": "",
        "circle": "",
        "division": "",
        "ranges": "",
        "index": 0,
        "limit": 1,
        "orderByTable": "schemes",
        "orderByField": "scheme_id",
        "sort": "desc",
        "aggregator": "and",
        "filters": [
            {
                "tableName": "schemes",
                "fieldName": "isDeleted",
                "operator": "=",
                "fieldValue": false
            }
        ]
      }  //  get data at total 
      this.loading = true;
      this.schemeService.getSchemesTableList(totalScheme).subscribe(
        response => {
          this.loading = false;
          // Handle successful response here
          this.totalSchemes = response.total;
        },
        error => {
          this.loading = false;
          // Handle error here
          console.error(error);
          
        }
      )
    } catch (error) {
      this.loading = false;
      console.error('Error total schemes list:', error);
    }
    // this.saplingsPlating = 0;
    try {
      const saplingData = {
        "index": 0,
        "limit": 1000
      } 
      this.loading = true;
      this.dashboardService.getSaplingPlanted().subscribe(
        response => {
          this.loading = false;
          // Handle successful response here
          this.saplingsPlating = response.total;
        },
        error => {
          this.loading = false;
          // Handle error here
          console.error(error);
          
        }
      )
    } catch (error) {
      this.loading = false;
      console.error('Error fetching sapling planting list:', error);
    }

  }

  async getScheme(){
    try {
      this.loading = true;
      this.dashboardService.getUpcomingschemes(this.districtData).subscribe(
        response => {
          // Handle successful response here
          this.dashBoardDetails = response;
          this.loading = false;
        },
        error => {
          // Handle error here
          console.error(error);
          this.loading = false;
          
        }
      )
    } catch (error) {
      this.loading = false;
      console.error('Error fetching dashboard data:', error);
    }
  }

  async getSapling(){
    try {
      this.loading = true;
      this.dashboardService.getSaplingRequest(this.districtData).subscribe(
        response => {
          // Handle successful response here
          this.schemesList = response;         
          this.loading = false;
        },
        error => {
          // Handle error here
          this.loading = false;
          console.error(error);
        }
      )
    } catch (error) {
      this.loading = false;
      console.error('Error fetching schemes list:', error);
    }
  }
}


