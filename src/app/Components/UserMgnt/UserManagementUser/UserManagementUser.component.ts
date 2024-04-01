import {
  Component,
  EventEmitter,
  OnDestroy,
  OnInit,
  Output,
} from "@angular/core";
import { Router } from "@angular/router";
import { HttpClient } from "@angular/common/http";
import { ApiService } from "@app/api.service";
import { Subscription } from "rxjs";
import { DetailService } from "@app/Services/UsersMgnt/Common/detail.service";
import { AuthService } from "@app/Services/Common/auth.service";
import { UserService } from "@app/Services/UsersMgnt/User/user.service";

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
  templateUrl: "./UserManagementUser.component.html",
  styleUrls: ["./UserManagementUser.component.css"],
})
export class UserManagementUserComponent implements OnInit, OnDestroy {
  activeFarmerCount: Number = 0;
  activeVolunteerCount: Number = 0;
  activeIndividualsCount: Number = 0;
  getUsers: User[] = [];

  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter();
  public userManagementUserDetails: any;
  dataList: any;
  roleHide: boolean = false;
  totalCount: number = 0;
  search_user_type_id: number | undefined;
  search_by: string = "";
  division: string = "";
  circle: string = "";
  getIndex: number = 0;
  pageNo: number = 0;
  limit: number = 10;
  filter: boolean = false;
  loading: boolean = false;
  private subscription: Subscription = new Subscription();
  constructor(
    private router: Router,
    private http: HttpClient,
    public apiService: ApiService,
    public detailService: DetailService,
    private authservice: AuthService,
    private userService: UserService
  ) {}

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
    await this.roleBaseSetValue();
  }

  async getUserData() {
    const userData = {
      searchBy: this.search_by,
      circle: this.circle,
      division: this.division,
      ranges: "",
      index: this.getIndex,
      limit: this.limit,
      orderByTable: "users",
      orderByField: "userId",
      sort: "DESC",
      aggregator: "and",
      filters: [
        // {
        //     "tableName": "users",
        //     "fieldName": "userTypeId", // 1 -> ind 2-> ngo 3-> farmer
        //     "operator": "=",
        //     "fieldValue": 1
        // },
        {
          tableName: "users",
          fieldName: "is_deleted",
          operator: "=",
          fieldValue: false,
        },
      ],
    };

    this.getUsers = [];
    this.loading = true;
    this.userService.getUsersList(userData).subscribe(
      (response) => {
        this.totalCount = response.total;
        this.loading = false;
        let userValue = response.usersList;
        // Create a Map to store unique user IDs and their corresponding user objects
        let userIdMap = new Map<number, User>();

        userValue.forEach((data: any) => {
          // Check if the user id is not already in the map
          if (!userIdMap.has(data.userId)) {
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
            };

            userIdMap.set(data.userId, newObj); // Add the user object to the map with the user id as key
          }
        });

        // Convert the map values to an array and assign it to getUsers
        this.getUsers = Array.from(userIdMap.values());
      },
      (error) => {
        console.error(error);
      }
    );
  }

  async actionDelete(event: any) {
    let date = new Date();
    let formattedDate = date.toISOString().slice(0, 19).replace("T", " ");
    let admin_Id = this.authservice.getAdminId();
    let dltData = {
      is_deleted: true, //true
      updated_by: admin_Id, // admin id
      updated_on: formattedDate,
    };
    let id = event.data.id;
    try {
      if (event.conformation["isConfirmed"] == true) {
        this.loading = true;
        let deleteData = await this.apiService.updateUser(id, dltData);
        try{
          if(deleteData){
            this.loading = false;
          }else{
            this.loading = false;
          }
        }catch(error){
          console.error(error);
          this.loading = false;
        }
        this.getData();
      }
    } catch (error) {
      this.loading = false;
      console.error(error, "error");
    }
  }

  // check & change role by ID

  checkRole() {
    let roleID = this.authservice.getAdminRoleID();
    if (roleID === 3) {
      this.roleHide = true;
      this.tablist.push({
        name: "DFO",
        routerLink: "layout/usermanagementadmin",
        current: false,
      } as any);
      this.columnList = this.columnList.filter(
        (column) => column.type !== "Action"
      );
    } else {
      this.columnList.push({
        type: "Action",
        columnName: "Action",
        dataField: "multiIcon",
        columnIcon: "",
        isSorting: true,
      } as any);
      this.tablist = this.tablist.filter((tab) => tab.name !== "DFO");
    }
  }

  async roleBaseSetValue() {
    let roleID = this.authservice.getAdminRoleID();
    if (roleID != 3) {
      this.circle = "";
      this.division = "";
      this.loading = true;
      const adminID = this.authservice.getAdminId();
      this.userService.UserRODFODetils(adminID).subscribe(
        async (response) => {
          this.loading = false;
          const data = response.adminsDetail;
          this.circle = data.workLocationCircle;
          this.division = data.workLocationDistrict;
          await this.getUserData();
        },
        async (error) => {
          this.loading = false;
          console.error(error);
          this.circle = "";
          this.division = "";
          await this.getUserData();
        }
      );
    } else {
      this.loading = false;
      this.circle = "";
      this.division = "";
      await this.getUserData();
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
    this.filter = true;
    await this.getUserData();
  }
  editIconClick(event: any) {}
  rowCheck(event: any) {}
  deleteIconClick(event: any) {}
  async pageOnChange(event: any) {
    this.getIndex = (event.activePage - 1) * event.listPerPage;
    this.limit = event.listPerPage;
    await this.getData();
  }

  onPerpagechange(event: any) {
    this.getIndex = 0;
    this.limit = event.listPerPage;
    this.getData();
  }

  tablist = [
    {
      name: "User",
      routerLink: "layout/usermanagementuser",
      current: true,
    },
    {
      name: "RO",
      routerLink: "layout/usermanagementro",
      current: false,
    },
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

  isSelectOrMultiSelect: boolean = false;

  pageList = [10, 25, 50, 75, 100];

  tabChange(event: any) {
    this.onSelectTabs.emit(event);
    this.router.navigate([event.routerLink]);
  }

  deleteButtonClick(event: any) {}
  rejectOnClick(event: any) {}
  approveOnClick(event: any) {}

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
    this.roleHide = false;
  }
}
