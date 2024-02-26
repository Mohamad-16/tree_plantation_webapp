import { Component, EventEmitter, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, NavigationEnd } from '@angular/router';
import { HttpClient } from "@angular/common/http";
import { ApiService } from "@app/api.service";
import { Subscription, tap } from "rxjs";



@Component({
  selector: "user-management-user-component, UserManagementUserComponent",
  templateUrl: './UserManagementUser.component.html', styleUrls: ['./UserManagementUser.component.css']
})
export class UserManagementUserComponent {


  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter();
  public userManagementUserDetails: any;
  // dataList: any;
  totalCount: number = 10;
  search_user_type_id : number | undefined
  search_by : string | undefined

  pageNo : number =0;
  pageSize : number = 10;


  private subscription: Subscription = new Subscription;
  constructor(private router: Router, private http: HttpClient, public apiService: ApiService) {

    // this.subscription.add( this.apiService.getUserManagementUserDetails().subscribe((data) => {
    //   this.userManagementUserDetails = data;
    //   this.dataList = this.userManagementUserDetails.userList.data;
    //   // console.log("NurserymanagementDetails", data);
    // }));

    // this.subscription.add(this.apiService.getUserManagementDetails(4,this.pageSize,this.pageNo,this.search_by,this.search_user_type_id).subscribe((data) => {
    //   this.userManagementUserDetails = data;
    //   this.dataList = this.userManagementUserDetails.userList.data;
    //   this.totalCount = data.userList.totalCount
    //   // console.log("UsermanagementUserDetails", this.dataList);


    // }));
  }

  tableOnSearch(event: any) {
    this.search_by= event;
    // console.log("Table_on_search_user", this.search_by);
    this.subscription.add(this.apiService.getFliterUser(event.target.value).subscribe((data) => {
      this.userManagementUserDetails = data;
      this.dataList = this.userManagementUserDetails.userList.data;
      this.totalCount = data.userList.totalCount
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
      this.dataList = this.userManagementUserDetails.userList.data;
      this.totalCount = data.userList.totalCount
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
  // id: "CU01",
    // name: "Denise Adams",
    // location:"chennai",
    // mobileNo: "+91 - 98765 43210",
    // email: "Deniseadams@gmail.com",
    // type: "Farmer",
    // multiIcon: "[i-[hm--edit05], i-[hm--trash01]]",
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
  // columnList = [
    
  //   {
  //     type: "checkbox",
  //     columnName: "Checkbox",
  //     dataField: "checkbox",
  //     isSorting: true,
  //   },
    
  //   {
  //     columnName: "UserId",
  //     dataField: "user_id",
  //     type: "text",
  //     isSorting: false,
  //   },
  //   {
  //     columnName: "User Name",
  //     dataField: "full_name",
  //     type: "text",
  //     isSorting: false,
  //   },

  //   {
  //     columnName: "Mobile No",
  //     dataField: "mobile_number",
  //     type: "number",
  //     isSorting: false,
  //   },
  //   {
  //     type: "email",
  //     columnName: "Email",
  //     dataField: "email_id",
  //     isSorting: true,
  //   },
  //   {
  //     columnName: "Type",
  //     dataField: "user_type",
  //     type: "text",
  //     isSorting: false,
  //   },
  //   {
  //     type: "badge",
  //     columnName: "Approval Status",
  //     dataField: "is_active",
  //     columnIcon: "",
  //     isSorting: true,
  //     isAction: true,
  //   },
  //   {
  //     type: "Action",
  //     columnName: "Action",
  //     dataField: "multiIcon",
  //     columnIcon: "",
  //     isSorting: true,
  //   },
  // ];
  dataList = [
    {
      id: "CU01",
      name: "Denise Adams",
      location:"chennai",
      mobileNo: "+91 - 98765 43210",
      email: "Deniseadams@gmail.com",
      type: "Farmer",
      multiIcon: "[i-[hm--edit05], i-[hm--trash01]]",
      is_active : true
    },
    {
      id: "CU02",
      name: "Nick Pierce",
      location:"chennai",
      mobileNo: "+91 - 98765 43210",
      email: "Nickpierce@gmail.com",
      type: "Individual",
      multiIcon: "[i-[hm--edit05], i-[hm--trash01]]",
      is_active : true

    },
    {
      id: "CU03",
      name: "Brandon Baker",
      location:"chennai",
      mobileNo: "+91 - 98765 43210",
      email: "Brandonbaker@gmail.com",
      type: "Farmer",
      multiIcon: "[i-[hm--edit05], i-[hm--trash01]]",
      is_active : true

    },
    {
      id: "CU04",
      name: "Craig Wood",
      location:"chennai",
      mobileNo: "+91 - 98765 43210",
      email: "Craigwood@gmail.com",
      type: "Individual",
      multiIcon: "[i-[hm--edit05], i-[hm--trash01]]",
      is_active : true

    },
    {
      id: "CU05",
      name: "Ethan Lawson",
      location:"chennai",
      mobileNo: "+91 - 98765 43210",
      email: "Ethanlawson@gmail.com",
      type: "Individual",
      multiIcon: "[i-[hm--edit05], i-[hm--trash01]]",
      is_active : true

    },
    {
      id: "CU06",
      name: "Carol Guerrero",
      location:"chennai",
      mobileNo: "+91 - 98765 43210",
      email: "Carolguerrero@gmail.com",
      type: "Volunteer",
      multiIcon: "[i-[hm--edit05], i-[hm--trash01]]",
      is_active : true

    },
    {
      id: "CU07",
      name: "Bruce Valdez",
      location:"chennai",
      mobileNo: "+91 - 98765 43210",
      email: "Brucevaldez@gmail.com",
      type: "Individual",
      multiIcon: "[i-[hm--edit05], i-[hm--trash01]]",
      is_active : true

    },
    {
      id: "CU08",
      name: "Rachel Hayes",
      location:"chennai",
      mobileNo: "+91 - 98765 43210",
      email: "Rachelhayes@gmail.com",
      type: "Volunteer",
      multiIcon: "[i-[hm--edit05], i-[hm--trash01]]",
      is_active : true

    },
  ];


  isSelectOrMultiSelect: boolean = false

  pageList = [5,25, 50, 75, 100];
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
