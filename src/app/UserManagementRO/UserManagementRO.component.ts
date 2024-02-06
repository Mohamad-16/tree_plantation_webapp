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



  isSlideOverVisible = false;
  isEditScenario = false;


  tabList = [
    {
      name: "User",
      routerLink: "/usermanagementuser",
      current: false,
    },
    {
      name: "Range Officer",
      routerLink: "/usermanagementro",
      current: true,
    },
    {
      name: "Admin",
      routerLink: "/usermanagementadmin",
      current: false,
    },
  ];
  columnlist = [
    {
      type: "checkbox",
      columnName: "Checkbox",
      dataField: "checkbox",
      isSorting: true,
    },
    {
      columnName: "Id",
      dataField: "admin_id",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "User Name",
      dataField: "user_name",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Location",
      dataField: "districts",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Mobile No",
      dataField: "mobile_number",
      type: "number",
      isSorting: false,
    },
    {
      type: "email",
      columnName: "Email",
      dataField: "email_id",
      isSorting: true,
    },
    {
      type: "multiActionIcon",
      columnName: "Action",
      dataField: "multiIcon",
      columnIcon: "",
      isSorting: true,
    },
  ];
  // dataList = [
  //   {
  //     id: "CU01",
  //     userName: "Ramesh",
  //     location: "Yelagiri",
  //     mobileNo: "+91 - 9876543210",
  //     email: "oliviaRihye@gmail.com",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //   },
  //   {
  //     id: "CU02",
  //     userName: "Suresh",
  //     location: "Pallikonda",
  //     mobileNo: "+91 - 9876543210",
  //     email: "oliviaRihye@gmail.com",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //   },
  //   {
  //     id: "CU02",
  //     userName: "LingeshWar",
  //     location: "KolliHill",
  //     mobileNo: "+91 - 9876543210",
  //     email: "oliviaRihye@gmail.com",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //   },
  //   {
  //     id: "CU06",
  //     userName: "Natali",
  //     location: "Pichavaram",
  //     mobileNo: "+91 - 9876543210",
  //     email: "oliviaRihye@gmail.com",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //   },
  //   {
  //     id: "CU04",
  //     userName: "Mathew",
  //     location: "Vinayagapuram",
  //     mobileNo: "+91 - 9876543210",
  //     email: "oliviaRihye@gmail.com",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //   },
  //   {
  //     id: "CU05",
  //     userName: "Candice",
  //     location: "Mudhumalai",
  //     mobileNo: "+91 - 9876543210",
  //     email: "oliviaRihye@gmail.com",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //   },
  // ];



  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter();


  tabVariant = ''
  pageList = [25, 50, 75, 100];
  total = 10;


  public userManagementRoDetails: any;
  dataList: any;
  districtList: any;
  totalCount: number = 1;

  areaList: any;
  private subscription: Subscription = new Subscription;


  constructor(private router: Router, private apiService: ApiService) {

    this.subscription.add(this.apiService.getUserManagementDetails(2, 2, 0).subscribe((data) => {
      this.userManagementRoDetails = data;
      this.dataList = this.userManagementRoDetails.userList.data;
      this.totalCount = data.userList.totalCount
      console.log("Ro Data", data);
    }));


  }



  addOnClick(event: any) {
    this.isEditScenario = false;
    this.isSlideOverVisible = !this.isSlideOverVisible;
  };
  ngOnInit(): void {
    console.log('UserManagementRoComponent initialized');
  }

  tabChange(event: any) {
    console.log(event, 'event roooo');
    this.onSelectTabs.emit(event);
    this.router.navigate([event.routerLink])
  }

  tableOnSearch(event: any) { }

  editIconClick(event: any) {
    this.isEditScenario = true;
    this.isSlideOverVisible = !this.isSlideOverVisible;
  }

  pincodeChange(event: any) {
    console.log("Changed_Pincode", event.target.value);

    this.subscription.add(this.apiService.getPincodes(event.target.value).subscribe((data) => {
      console.log("district list and area list", data['data'][0]['attributes']['district_list'], data['data'][0]['attributes']['area_list'])
      this.districtList = data['data'][0]['attributes']['district_list']
      this.areaList = data['data'][0]['attributes']['area_list']
    })
    )

  }

  deleteOnClick(event: any) { }
  pageOnChange(event: any) {

    this.subscription.add(this.apiService.getUserManagementDetails(2, 2, 0).subscribe((data) => {
      this.userManagementRoDetails = data;
      this.dataList = this.userManagementRoDetails.userList.data;
      this.totalCount = data.userList.totalCount
      console.log("Ro Data", data);
    }));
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
