import { Component, EventEmitter, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";
import { ApiService } from "@app/api.service";
import { Subscription } from "rxjs";


@Component({
  selector: "user-management-ro-component, UserManagementROComponent",
  templateUrl: './UserManagementRO.component.html', styleUrls: ['./UserManagementRO.component.css']
})
export class UserManagementROComponent {
  
  getUserManagementRO: any;
adminsList: any;

  addROAreas($event: any) {
    throw new Error('Method not implemented.');
  }



  isSlideOverVisible = false;
  isEditScenario = false;


  tabList = [
    {
      name: "User",
      routerLink: "layout/usermanagementuser",
      current: false,
    },
    {
      name: "Range Officer",
      routerLink: "layout/usermanagementro",
      current: true,
    },
    {
      name: "DFO",
      routerLink: "layout/usermanagementadmin",
      current: false,
    },
  ];

  // id: "CU05",
  // userName: "Candice",
  // location: "Mudhumalai",
  // mobileNo: "+91 - 9876543210",
  // email: "oliviaRihye@gmail.com",
  // multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  // is_active:true
  columnlist = [
    {
      type: "checkbox",
      columnName: "Checkbox",
      dataField: "checkbox",
      isSorting: true,
    },

    {
      columnName: "UserId",
      dataField: "departmentId",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "User Name",
      dataField: "userName",
      type: "text",
      isSorting: false,
    },

    {
      columnName: "Mobile No",
      dataField: "mobileNumber",
      type: "number",
      isSorting: false,
    },
    {
      type: "email",
      columnName: "Email",
      dataField: "emailId",
      isSorting: true,
    }, {
      columnName: "Location",
      dataField: "workLocationDistrict",
      type: "text",
      isSorting: false,
    },
    {
      type: "badge",
      columnName: "Approval Status",
      dataField: "isActive",
      columnIcon: "",
      isSorting: true,
      isAction: true,
    },
    {
      type: "multiActionIcon",
      columnName: "Action",
      dataField: "multiIcon",
      columnIcon: "",
      isSorting: true,
    },
  ];

  // columnlist = [
  //   {
  //     type: "checkbox",
  //     columnName: "Checkbox",
  //     dataField: "checkbox",
  //     isSorting: true,
  //   },

  //   {
  //     columnName: "UserId",
  //     dataField: "admin_id",
  //     type: "text",
  //     isSorting: false,
  //   },
  //   {
  //     columnName: "User Name",
  //     dataField: "user_name",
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
  //   }, {
  //     columnName: "Location",
  //     dataField: "districts",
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
  //     type: "multiActionIcon",
  //     columnName: "Action",
  //     dataField: "multiIcon",
  //     columnIcon: "",
  //     isSorting: true,
  //   },
  // ];

  // columnList2: any;
  // dataList2: any;

  columnList2 = [{
    columnName: "Pincode",
    dataField: "pincode",
    type: "text",
    isSorting: false,
  },
  {
    columnName: "District",
    dataField: "district",
    type: "text",
    isSorting: false,
  },
  {
    type: "text",
    columnName: "Area",
    dataField: "area",
    isSorting: true,
  },

  {
    type: "Action",
    columnName: "Action",
    dataField: "multiIcon",
    columnIcon: "",
    isSorting: true,
  },
  ];


  dataList2 = [
    {
      "pincode": "632312",
      "district": "tiruvanamalai",
      "area": "kilarasampattu",
      "multiIcon": ",i-[hm--trash01]]"
      
    },
    {
      "pincode": "123456",
      "district": "sampledistrict",
      "area": "samplearea",
      "multiIcon": ",i-[hm--trash01]]"
    },
    {
      "pincode": "987654",
      "district": "anotherdistrict",
      "area": "anotherarea",
      "multiIcon": ",i-[hm--trash01]]"
    },
    {
      "pincode": "111111",
      "district": "somedistrict",
      "area": "somearea",
      "multiIcon": ",i-[hm--trash01]]"
    },
    {
      "pincode": "444444",
      "district": "thirddistrict",
      "area": "thirdarea",
      "multiIcon": ",i-[hm--trash01]]"
    }
  ];



  // dataList = [
  //   {
  //     id: "CU01",
  //     userName: "Ramesh",
  //     location: "Yelagiri",
  //     mobileNo: "+91 - 9876543210",
  //     email: "oliviaRihye@gmail.com",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //     is_active:true


  //   },
  //   {
  //     id: "CU02",
  //     userName: "Suresh",
  //     location: "Pallikonda",
  //     mobileNo: "+91 - 9876543210",
  //     email: "oliviaRihye@gmail.com",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //     is_active:true

  //   },
  //   {
  //     id: "CU02",
  //     userName: "LingeshWar",
  //     location: "KolliHill",
  //     mobileNo: "+91 - 9876543210",
  //     email: "oliviaRihye@gmail.com",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //     is_active:true

  //   },
  //   {
  //     id: "CU06",
  //     userName: "Natali",
  //     location: "Pichavaram",
  //     mobileNo: "+91 - 9876543210",
  //     email: "oliviaRihye@gmail.com",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //     is_active:true

  //   },
  //   {
  //     id: "CU04",
  //     userName: "Mathew",
  //     location: "Vinayagapuram",
  //     mobileNo: "+91 - 9876543210",
  //     email: "oliviaRihye@gmail.com",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //     is_active:true

  //   },
  //   {
  //     id: "CU05",
  //     userName: "Candice",
  //     location: "Mudhumalai",
  //     mobileNo: "+91 - 9876543210",
  //     email: "oliviaRihye@gmail.com",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //     is_active:true

  //   },
  // ];



  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter();


  tabVariant = ''
  pageList = [25, 50, 75, 100];
  total = 10;


  public userManagementRoDetails: any;
  // dataList: any;
  districtList: any;
  totalCount: number = 1;

  search_user_type_id: number | undefined
  search_by: string | undefined
  pageNo: number = 0;
  pageSize: number = 10;

  areaList: any;
  private subscription: Subscription = new Subscription;


  constructor(private router: Router, private apiService: ApiService) {

    // this.subscription.add(this.apiService.getUserManagementDetails(2, this.pageSize, this.pageNo, this.search_by, this.search_user_type_id).subscribe((data) => {
    //   this.userManagementRoDetails = data;
    //   this.dataList = this.userManagementRoDetails.userList.data;
    //   this.totalCount = data.userList.totalCount
    //   console.log("Ro Data", data);
    // }));


  }

ngOnInit(){
  this.getList(10,0,null)
}

  
  async getList(limit:number,index:number,search:string|null){
    try {
      this.adminsList = await this.apiService.getUserManagementRO(limit,index,search);

      console.error("data",this.adminsList);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Handle error if needed
    }
  }

  addOnClick(event: any) {
    this.isEditScenario = false;
    this.isSlideOverVisible = !this.isSlideOverVisible;
  };
  tabChange(event: any) {
    this.onSelectTabs.emit(event);
    this.router.navigate([event.routerLink])
  }
  tableOnSearch(event: any) {
    this.search_by = event;
    // this.subscription.add(this.apiService.getUserManagementRO().subscribe((data) => {
    //   this.userManagementRoDetails = data;
    //   this.adminsList = this.getUserManagementRO.userList.data;
    //   this.totalCount = data.userList.totalCount
    // }));
  }

  editIconClick(event: any) {
    this.isEditScenario = true;
    this.isSlideOverVisible = !this.isSlideOverVisible;
  }

  pincodeChange(event: any) {

    // this.subscription.add(this.apiService.getPincodes(event.target.value).subscribe((data) => {
    //   console.log("district list and area list", data['data'][0]['attributes']['district_list'], data['data'][0]['attributes']['area_list'])
    //   this.districtList = data['data'][0]['attributes']['district_list']
    //   this.areaList = data['data'][0]['attributes']['area_list']
    // })
    // )

  }

  openDetailedView(event: any) {
   // console.log("Detail_view", event)
  }

  multiIconClick(event: any) {
   // console.log("Delete", event);
    if (event.type == 'edit') {
      this.isSlideOverVisible = true;
      this.isEditScenario = true
    }
  }

  deleteOnClick(event: any) { }
  // pageOnChange(event: any) {
  //   this.pageNo = event;
  //   this.subscription.add(this.apiService.getUserManagementDetails(2, this.pageSize, this.pageNo, this.search_by, this.search_user_type_id).subscribe((data) => {
  //     this.userManagementRoDetails = data;
  //     this.adminsList = this.userManagementRoDetails.userList.data;
  //     this.totalCount = data.userList.totalCount
  //   }));
  // }
  pageOnChange(event:any){

  const index =  (event.activePage -1)*10
  const limit = event.listPerPage;
  this.getList(limit,index,null)
  }
  editButtonClick(event: any) { }
  firstNameChange(event: any) { }
  lastNameChange(event: any) { }
  mobileChange(event: any) { }
  emailChange(event: any) { }
  passwordChange(event: any) { }
  changePswdOnClick(event: any) { }
  orgChange(event: any) { }
  userIdChange(event: any) { }
  roleChange(event: any) { }
  areaChange(event: any) { }
  districtChange(event: any) { }
  addressChange(event: any) { }
  deleteonClick(event: any) { }
  cancelOnClick(event: any) {
    this.isSlideOverVisible = false;
  }
  updateOnClick(event: any) { }
}
