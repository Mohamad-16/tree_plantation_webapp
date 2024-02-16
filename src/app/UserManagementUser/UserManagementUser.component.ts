import { Component, EventEmitter, OnInit, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, NavigationEnd } from '@angular/router';
import { HttpClient } from "@angular/common/http";
import { ApiService } from "@app/api.service";
import { Subscription, tap } from "rxjs";

interface User {
  id: any;
  name: any;
  location: any;
  mobileNo: any;
  email: any;
  type: any;
  Action: string;
  is_active: any;
}

@Component({
  selector: "user-management-user-component, UserManagementUserComponent",
  templateUrl: './UserManagementUser.component.html', styleUrls: ['./UserManagementUser.component.css']
})
export class UserManagementUserComponent implements OnInit{
  activeFarmerCount:Number=0;
  activeVolunteerCount:Number=0;
  activeIndividualsCount:Number=0;
  getUsers: User[]=[];

  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter();
  public userManagementUserDetails: any;
  dataList: any;
  totalCount: number = 0;
  search_user_type_id : number | undefined
  search_by : string | undefined

  pageNo : number =0;
  pageSize : number = 10;


  private subscription: Subscription = new Subscription;
  constructor(private router: Router, private http: HttpClient, public apiService: ApiService) {

    // this.subscription.add( this.apiService.getUserManagementUserDetails().subscribe((data) => {
    //   this.userManagementUserDetails = data;
    //   this.dataList = this.userManagementUserDetails.userList.data;
    //   console.log("NurserymanagementDetails", data);
    // }));

    // this.subscription.add(this.apiService.getUserManagementDetails(4,this.pageSize,this.pageNo,this.search_by,this.search_user_type_id).subscribe((data) => {
    //   this.userManagementUserDetails = data;
    //   this.dataList = this.userManagementUserDetails.userList.data;
    //   this.totalCount = data.userList.totalCount
    //   console.log("UsermanagementUserDetails", this.dataList);


    // }));
  }

  ngOnInit(): void {
    this.getData();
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
    

    try {
      const userData = {
        "index": 0,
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
      const totalDtata = await this.apiService.getUsersList(userData);
      let userValue = totalDtata.usersList;
      userValue.forEach((data:any)=>{
        const newObj: User = {
          id: data.userId,
          name: data.fullName,
          location: data.area,
          mobileNo: data.mobileNumber,
          email: data.emailId,
          type: data.userType,
          Action: "i-[hm--trash01]]",
          is_active : data.isActive
    
        }
        this.getUsers.push(newObj);
      })
      // console.log('get Total users', this.getUsers);
    } catch (error) {
      // console.error('Error fetching tatal user data:', error);
    }
  }

  async actionDelete(event:any){
    let date = new Date();
    let formattedDate = date.toISOString().slice(0, 19).replace('T', ' ');
    let admin_Id = 3
    let dltData = {
      "is_deleted": true, //true
      "updated_by": admin_Id  , // admin id
      "updated_on": formattedDate
    }
    let id = event.data.id;
    try{
      let deleteData = await this.apiService.updateUser(id,dltData);
      // console.log(deleteData,'delete output');
       
    }catch(error){
      console.log(error,'error');
      
    }

  }

  detailsPageLoad(event:any){
    // console.log(event, 'detail page load');
    
  }

  tableOnSearch(event: any) {
    this.search_by= event;
    // console.log("Table_on_search_user", this.search_by);
    this.subscription.add(this.apiService.getFliterUser(event.target.value).subscribe((data) => {
      this.userManagementUserDetails = data;
      // this.dataList = this.userManagementUserDetails.userList.data;
      // this.totalCount = data.userList.totalCount
      // console.log("UsermanagementUserDetails", this.dataList);
    }));


  }
  editIconClick(event: any) { }
  rowCheck(event: any) {
    // console.log("table row check box clicked ");

  }
  deleteIconClick(event: any) { }
  pageOnChange(event: any) {
    this.pageNo =  event
    this.subscription.add(this.apiService.getUserManagementDetails(4, this.pageSize,this.pageNo,this.search_by,this.search_user_type_id).subscribe((data) => {
      this.userManagementUserDetails = data;
      // this.dataList = this.userManagementUserDetails.userList.data;
      // this.totalCount = data.userList.totalCount
      // console.log("UsermanagementUserDetails", this.dataList);
    }));
  }

  tablist = [
    {
      name: "User",
      routerLink: "/usermanagementuser",
      current: true,
    },
    {
      name: "Range Officer",
      routerLink: "/usermanagementro",
      current: false,
    },
    {
      name: "DFO",
      routerLink: "/usermanagementadmin",
      current: false,
    },
  ];

    columnList = [
    
      {
        type: "checkbox",
        columnName: "Checkbox",
        dataField: "checkbox",
        isSorting: true,
      },
      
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
        type: "email",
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
        columnName: "Approval Status",
        dataField: "is_active",
        columnIcon: "",
        isSorting: true,
        isAction: true,
      },
      {
        type: "Action",
        columnName: "Action",
        dataField: "multiIcon",
        columnIcon: "",
        isSorting: true,
      },
    ];

  isSelectOrMultiSelect: boolean = false

  pageList = [25, 50, 75, 100];
  total = 10;

  tabChange(event: any) {
    // console.log("event", event);
    this.onSelectTabs.emit(event);
    this.router.navigate([event.routerLink])
  }

  deleteButtonClick(event: any) { }
  rejectOnClick(event: any) { }
  approveOnClick(event: any) { }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

}
