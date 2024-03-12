import { Component, EventEmitter, OnDestroy, OnInit, Output } from "@angular/core";
import { Router } from '@angular/router';
import { HttpClient } from "@angular/common/http";
import { ApiService } from "@app/api.service";
import { Subscription } from "rxjs";
import { DetailService } from "@app/Services/UsersMgnt/Common/detail.service";
import { AuthService } from "@app/Services/Common/auth.service";

interface User {
  id: any;
  name: any;
  mobileNo: any;
  email: any;
  type: any;
  pincode: any;
  area: any;
  district: any;
  is_active: any;
  state: any;
}

@Component({
  selector: "user-management-user-component, UserManagementUserComponent",
  templateUrl: './UserManagementUser.component.html',
  styleUrls: ['./UserManagementUser.component.css']
})
export class UserManagementUserComponent implements OnInit, OnDestroy {
  activeFarmerCount: Number = 0;
  activeVolunteerCount: Number = 0;
  activeIndividualsCount: Number = 0;
  getUsers: User[] = [];

  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter();
  public userManagementUserDetails: any;
  dataList: any;
  roleHide:boolean = false;
  totalCount: number = 0;
  search_user_type_id: number | undefined
  search_by: any
  getIndex: number = 0;
  pageNo: number = 0;
  pageSize: number = 10;
  filter: boolean = false;
  loading: boolean = false;
  private subscription: Subscription = new Subscription;
  constructor(private router: Router, private http: HttpClient, public apiService: ApiService, public detailService: DetailService, private authservice: AuthService) {
  }

  ngOnInit(): void {
    this.getData();
    this.checkRole();
  }

  async getData() {
    try {
      let active = await this.apiService.getActiveFarmer();
      this.activeFarmerCount = active.total;
    } catch (error) {
      // console.error('Error activeFarmerCount data:', error);
    }

    try {
      let active = await this.apiService.getActiveNGO();
      this.activeVolunteerCount = active.total;
    } catch (error) {
      // console.error('Error activeVolunteerCount:', error);
    }

    try {
      let active = await this.apiService.getActiveInd();
      this.activeIndividualsCount = active.total;
    } catch (error) {
      // console.error('Error activeIndividualsCount:', error);
    }
    await this.getUserData();
  }

  async getUserData() {
    try {

      const userData = {
        "index": this.getIndex,
        "limit": 10,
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
      if (this.filter && this.search_by) {
        const newdata = {
          "tableName": "users",
          "fieldName": "fullName",
          "operator": "like",
          "fieldValue": this.search_by
        }
        userData.filters.push(newdata);
      }
      this.getUsers = [];
      this.loading = true;
      const totalDtata = await this.apiService.getUsersList(userData);
      this.totalCount = totalDtata.total;
      this.loading = false;
      let userValue = totalDtata.usersList;
      userValue.forEach((data: any) => {
        const newObj: User = {
          id: data.userId,
          name: data.fullName,
          area: data.area,
          mobileNo: data.mobileNumber,
          email: data.emailId,
          type: data.userType,
          is_active: data.isActive,
          district: data.district,
          pincode: data.pincode,
          state: data.state ? data.state : "Tamil Nadu",
        }
        this.getUsers.push(newObj);
      })
    } catch (error) {
      console.error('Error fetching tatal user data:', error);
    }
  }

  async actionDelete(event: any) {
    let date = new Date();
    let formattedDate = date.toISOString().slice(0, 19).replace('T', ' ');
    let admin_Id = this.authservice.getAdminId()
    let dltData = {
      "is_deleted": true, //true
      "updated_by": admin_Id, // admin id
      "updated_on": formattedDate
    }
    let id = event.data.id;
    try {
      let deleteData = await this.apiService.updateUser(id, dltData);
      this.getData();

    } catch (error) {
      console.error(error, 'error');

    }

  }

    // check & change role by ID

    checkRole(){
      let roleID = this.authservice.getAdminRoleID();      
      if(roleID === 3){
        this.roleHide = true;
        this.tablist.push({
          name: "DFO",
          routerLink: "layout/usermanagementadmin",
          current: false,
        }as any);
        this.columnList = this.columnList.filter(column => column.type !== "Action");
      }else{
        this.columnList.push({
          type: "Action",
          columnName: "Action",
          dataField: "multiIcon",
          columnIcon: "",
          isSorting: true,
        } as any);
        this.tablist = this.tablist.filter(tab => tab.name !== "DFO");
      }    
    }

  detailsPageLoad(event: any) {
    const data = event.id;
    const type = "User page Details";
    this.detailService.UserDetails(data, type, null);
    this.router.navigate(["/layout/userdetails"]);
  }

  async tableOnSearch(event: any) {
    this.search_by = event.target.value;
    if (this.search_by) {
      this.filter = true;
      await this.getUserData();
    }
  }
  editIconClick(event: any) { }
  rowCheck(event: any) {

  }
  deleteIconClick(event: any) { }
  async pageOnChange(event: any) {
    this.getIndex = (event.activePage - 1) * event.listPerPage;
    await this.getData();
  }

  tablist = [
    {
      name: "User",
      routerLink: "layout/usermanagementuser",
      current: true,
    },
    {
      name: "Range Officer",
      routerLink: "layout/usermanagementro",
      current: false,
    }
  ];

  columnList = [
    {
      columnName: "UserId",
      dataField: "id",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "User Name",
      dataField: "name",
      type: "text",
      isSorting: false,
    },

    {
      columnName: "Mobile No",
      dataField: "mobileNo",
      type: "number",
      isSorting: false,
    },
    {
      type: "text",
      columnName: "Email",
      dataField: "email",
      isSorting: true,
    },
    {
      columnName: "Type",
      dataField: "type",
      type: "text",
      isSorting: false,
    },
    {
      type: "badge",
      columnName: "Status",
      dataField: "is_active",
      columnIcon: "",
      isSorting: true,
      isAction: true,
    },
    
  ];

  isSelectOrMultiSelect: boolean = false

  pageList = [10, 25, 50, 75, 100];
  total = 10;

  tabChange(event: any) {
    this.onSelectTabs.emit(event);
    this.router.navigate([event.routerLink])
  }

  deleteButtonClick(event: any) { }
  rejectOnClick(event: any) { }
  approveOnClick(event: any) { }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    this.roleHide = false;
  }

}
