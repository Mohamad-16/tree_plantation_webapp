import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ApiService } from "@app/api.service";
import { QueryParam } from "@app/Interface/query-param";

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
  schemeDistrict:string ="";

  constructor(public apiService: ApiService){}
  
  ngOnInit() {
    this.getList();
    this.districtData = "Virudhunagar";
    this.schemeDistrict = "VIRUDHUNAGAR";
  }


  async getList(){
    try {
      
      this.dashBoardDetails = await this.apiService.getUpcomingschemes();
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }

    try {
      this.schemesList = await this.apiService.getSaplingRequest();
    } catch (error) {
      console.error('Error fetching schemes list:', error);
    }

    try {
      const totalUserData: QueryParam = {
        "index": 0,
        "limit": 1000,
        "aggregator": "and",
        "filters": [
            {
                "tableName": "users",
                "fieldName": "district",
                "operator": "like",
                "fieldValue": this.districtData
            },
            {
                "tableName": "users",
                "fieldName": "isActive",
                "operator": "=",
                "fieldValue": true
            },
            {
                "tableName": "users",
                "fieldName": "isDeleted",
                "operator": "=",
                "fieldValue": false
            }
        ]
      } 
      const totalDtata = await this.apiService.getTotalUsers(totalUserData);
      this.totalUsers = totalDtata.total;
    } catch (error) {
      console.error('Error fetching tatal user data:', error);
    }

    try {
      const totalScheme: QueryParam = {
        "index": 0,
        "limit": 1000,
        "aggregator": "and",
        "filters": [
            {
                "tableName": "schemes",
                "fieldName": "district",
                "operator": "like",
                "fieldValue": this.schemeDistrict     // if super admin -> fieldValue ="" , if dfo -> pass dfo district 
            },
            {
                "tableName": "schemes",
                "fieldName": "isActive",
                "operator": "=",
                "fieldValue": true
            },
            {
                "tableName": "schemes",
                "fieldName": "isDeleted",
                "operator": "=",
                "fieldValue": false
            }      
        ]
      }  //  get data at total 
      const schemeTotal = await this.apiService.getTotalSchemes(totalScheme);
      this.totalSchemes = schemeTotal.total;
    } catch (error) {
      console.error('Error total schemes list:', error);
    }

    try {
      const saplingData = {
        "index": 0,
        "limit": 1000
      } 
      const saplingCount = await this.apiService.getSaplingPlanted(saplingData);
      this.saplingsPlating = saplingCount.total;
    } catch (error) {
      console.error('Error fetching sapling planting list:', error);
    }

  }
}
