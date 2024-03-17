import { ChangeDetectorRef, Component, OnInit } from "@angular/core";
import { ApiService } from "@app/api.service";
import { Router } from "@angular/router";
import { SaplingServiceService } from "@app/Services/SaplingRequest/sapling-service.service";
import { AuthService } from "@app/Services/Common/auth.service";
import { QueryParam, QueryParam3 } from "@app/Interface/QueryParams/query-param";
import { Column } from "@app/Interface/QueryParams/filter";
import { MasterDataApiService } from "@app/Services/Common/MasterDataApi/master-data-api.service";
import { getLocaleMonthNames } from "@angular/common";
import { DfoService } from "@app/Services/UsersMgnt/DFO/dfo.service";

@Component({
  selector: "sapling-management-component, SaplingManagementComponent",
  templateUrl: './SaplingManagement.component.html', styleUrls: ['./SaplingManagement.component.css']
})
export class SaplingManagementComponent implements OnInit {
  isSlideOverOpen: boolean= false;
  total: number = 0;
  currentTabIndex: number = 0;
  limit: number = 10;
  index: number = 0;
  searchValue = "";
  adminId: number = 0;
  selectedCircle: string = "";
selectedDivision: string = "";
selectedRange: string = "";


  public saplingDetails = [];
  formDisabled: boolean = false;
  formEditable: boolean = false;
  tableName: string = '';
  id: string = '';
  selectedItem: any;
  selectedRowIds: any = []
  dataList: any[] = [];
  dataLists: any[] = [];
  dataListcircle:any[]=[];
  dataListrange:any[]=[];
  autoApproved: boolean | undefined;
  loading: boolean = false;
  queryOptions!: QueryParam3
  columnlist: Column[] = [];
  executedStatus: string = 'Pending'
  searchBy: string = ''
  isModalVisible = false;
  pageList = [10, 25, 50, 75, 100];
  excutedName = ''
  text: string = '';

  assignQueryParam(roleId: number) {
    switch (roleId) {
      case 3:
        this.queryOptions = {
          "searchBy": "",
          "circle": "",
          "division":"",
          "ranges": "",
          "index": 0,
          "limit": 100,
          "orderByTable": "saplingRequests",
          "orderByField": "saplingRequestId",
          "sort": "DESC",
          "aggregator": "and",
          "filters": [
            {
              "tableName": "saplingRequests",
              "fieldName": "executedStatus",
              "operator": "=",
              "fieldValue": "Pending"
            },
            // {
            //   "tableName": "users",
            //   "fieldName": "fullName",
            //   "operator": "Ilike",
            //   "fieldValue": ""
            // },
            {
              "tableName": "saplingRequests",
              "fieldName": "currentBooking",
              "operator": "=",
              "fieldValue": true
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
            },
            {
              "tableName": "saplingRequests",
              "fieldName": "autoApproved",
              "operator": "=",
              "fieldValue": false       // auto - > true /  false
            },


          ]
        };
        break;

      case 1:
        this.queryOptions = {
          "searchBy": "",
          "circle": "",
          "division":"",
          "ranges": "",
          "index": 0,
          "limit": 100,
          "orderByTable": "saplingRequests",
          "orderByField": "saplingRequestId",
          "sort": "DESC",
          "aggregator": "and",
          "filters": [

            {
              "tableName": "saplingRequests",
              "fieldName": "executedStatus",
              "operator": "=",
              "fieldValue": "Pending"
            },
            {
              "tableName": "saplingRequests",
              "fieldName": "currentBooking",
              "operator": "=",
              "fieldValue": true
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
            },
            {
              "tableName": "saplingRequests",
              "fieldName": "autoApproved",
              "operator": "=",
              "fieldValue": false       // auto - > true /  false
            },
          ]
        };
        break;

      default:

        break;
    }

  }


  constructor(public apiService: ApiService, private saplingService: SaplingServiceService, private authService: AuthService, private router: Router, private cdr: ChangeDetectorRef, private masterDataService: MasterDataApiService,private adminService: DfoService) {

  }
   ngOnInit() {
    const roleId = this.authService.getAdminRoleID()

    this.adminId = this.authService.getAdminId();


    if (roleId != 3) {
      this.divisionFilter = this.authService.getWorkLocationDistrict();
      this.setRangeList(this.divisionFilter)
       this.getAdminDetails();
      this.hiddenDivisionFilter = false
      this.hiddenRangeFilter = false
    }
    // Assign query parameters based on user role
    this.assignQueryParam(roleId);
    this.onSelecCircleFilter(event);
    this.getCircleList();
    // Modify district filter if exists
    const districtFilter = this.queryOptions.filters.find(filter => filter.fieldName === "district");
    if (districtFilter) {
      districtFilter.fieldValue =this.authService.getWorkLocationDistrict()
    }
    this.executedStatus = 'Pending';
    this.columnlist = this.getDefaultColumnList();
    this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy);
  }



  FilterIcon(event: any) {
    if (!this.isSlideOverOpen) {
      this.cdr.detectChanges();
      this.isSlideOverOpen = true;
    }
  }

  async loadTableData(limit: number, index: number, executedStatus: string, searchBy: string) {
    const roleId = this.authService.getAdminRoleID()
    this.queryOptions.limit = this.limit;
    this.queryOptions.index = this.index;
    this.queryOptions.filters[0].fieldValue = executedStatus;
    if(roleId === 3){
    this.queryOptions.circle = this.selectedCircle;
    this.queryOptions.division=this.selectedDivision;
    this.queryOptions.ranges=this.selectedRanges;
    }
    else{
    this.queryOptions.circle = this.circleFilter;
    this.queryOptions.division=this.authService.getWorkLocationDistrict();
    this.queryOptions.ranges=this.selectedRanges;
    }


    this.queryOptions.searchBy=this.searchBy;
    this.loading = true;
    const response = await this.apiService.filtercircledivisionrange(this.queryOptions);
    this.loading = false;
    if (response && 'saplingRequestsList' in response) {
      this.dataList = response.saplingRequestsList.map((item : any)  => {
        const approvedByAndRole = `${item["first_name"]} - ${item["role"]}`;
        return { ...item, approvedByAndRole };
      });
      this.total = 0;
      this.total =  response.total;
    }
  }
  onSelecCircleFilter(event1: any) {
    this.selectedCircle = event1.value;
    this.setDivisionList(event1.valuekey);
    this.filterDivisionList=""
    this.filterRangeList=""
    this.hiddenDivisionFilter= false


  }
  onSelectDivisionFilter(event2: any) {

    this.selectedDivision = event2.value;
    this.setRangeList(event2.valuekey);
    this.hiddenRangeFilter = false
  }
  getCircleList() {
    this.masterDataService.getCircleList().subscribe((data: any) => {
      const circleList = data.circleList.map((item: any) => ({
        key: item.circle,
        value: item.circle,
      }));
      this.selectedCircle=data.value
      this.circleList = circleList;
      this.filterCircleList = circleList;
      this.cdr.detectChanges();
    });
  }

  onSelectRangeFilter(event: any) {
    this.selectedRanges = event.value;
  }

  circleList: any;
  divisionalList: any;
  rangeList: any;
  selectedRanges:any;
  filterCircleList: any;
  filterRangeList: any;
  filterDivisionList: any;
  circleFilter: string = "";
  divisionFilter: string = "";
  rangeFilter: string = "";
  roleId: number = 0;
  hiddenDivisionFilter: boolean = true;
  hiddenRangeFilter: boolean = true;
  initFilterForm() {
    if (this.roleId !== 3) {
      this.rangeFilter = "";
      return;
    }
    this.circleFilter = "";
    this.divisionFilter = "";
    this.rangeFilter = "";
  }

  setRangeList(division: string) {

    this.masterDataService
      .getRangeListByDivision(division)
      .subscribe((data2: any) => {
        const rangeList = data2.rangeList.map((item: any) => ({
          key: item.range,
          value: item.range,
        }));
        this.rangeList = rangeList;
        this.filterRangeList = rangeList;
        this.selectedRange= rangeList.value;
      });
  }

  setDivisionList(circle: string) {
    this.masterDataService
      .getDivisionListByCircle(circle)
      .subscribe((data1: any) => {
        const divisionalList = data1.divisionList.map((item: any) => ({
          key: item.division,
          value: item.division,
        }));
        this.divisionalList = divisionalList;
       this.filterDivisionList = this.divisionalList;
      });

  }

  onCircleSelect(event: any) {

    this.setDivisionList(event.valuekey);
  }



//   async onCircleSelect(data: any) {
//     // Clear the arrays
//     this.dataLists = [{key:'select the range',value:'select the circle for division'}];
//     this.dataListrange = [{key:'select the range',value:'select the division for range'}];
//     // Fetch division data
//     await this.getdivision(data);

//     // Set the placeholder based on the state of dataLists
//   }



//   async getdivision(data:any){
//   try {
//     // Call your API to fetch divisions related to the selected circle

//     const response = await this.apiService.getfilterdivision(data.value);

//     this.selectedCircle = data.value;
//     console.log("selectedd",this.selectedCircle);

//     // Update the division list based on the selected circle
//     this.dataLists = response.divisionList.map((division: any) => {
//       return { value: division.division, key: division.division };
//     });
//   } catch (error) {
//     console.error("Error fetching divisions:", error);
//     // Handle error
//   }
// }


// async getrange(data:any){
//   try {
//     // Call your API to fetch divisions related to the selected circle
//     const response = await this.apiService.getfilterrange(data.value);
//     this.selectedDivision=data.value;
//     console.log("selran",this.selectedDivision);
//     // Update the division list based on the selected circle
//     this.dataListrange = response.rangeList.map((range: any) => {
//       return { value: range.range, key: range.range };
//     });
//   } catch (error) {
//     console.error("Error fetching divisions:", error);
//     // Handle error
//   }
// }


//   async onCircleSelectrange(data:any) {
//    await this.getrange(data);
//   }


//   getCircleList() {
//     this.masterDataService.getCircleList().subscribe((data: any) => {
//       this.dataListcircle = data.circleList.map((item: any) => ({
//         key: item.circle,
//         value: item.circle,
//       }));
//       this.cdr.detectChanges();
//     });
//   }


//   async onrange(data: any){
//     this.selectedRange = data.value;
//   }


  tableOnSearch(event: any) {

    this.searchBy = event.target.value
    this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy)
  }


  openDetailedView(event: any) {
    const saplingId = event?.saplingRequestId; // Using optional chaining in case event is undefined
    if (saplingId) {
      this.saplingService.setSaplingId(saplingId);

      this.router.navigate(["/layout/saplingDetail"]);
    } else {
      console.error("saplingId not found in event:", event);
    }
  }

  circle: any;
  workLocationDistrict: string = "";
  circleFilters:string="";
  getAdminDetails() {
    this.adminService.getDFODetails(this.adminId).subscribe((data: any) => {
      this.circle = data.adminsDetail.workLocationCircle;
      this.circleFilter = data.adminsDetail.workLocationCircle;
      this.setDivisionList(this.circle);
      this.setRangeList(this.workLocationDistrict);
    });
  }
  // Edit and Delete button click event function
  iconClickView(event: any) {
    if (event.type === 'edit') {
    }
    else {
    }
  }


  closeSlide(event: any) {
    // Reset the flag once the slide-over is closed
    this.isSlideOverOpen = false;
  }


  cancelOn($event: any) {
    throw new Error('Method not implemented.');
  }


  closeSlides() {
    this.isSlideOverOpen = false; //  flag to close the slide-over component
  }


  onSubmit() {
    this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy)

  }


  cancelButtonClick($event: any) {
    this.isModalVisible = false;
  }


  AddSaplingsClick($event: any) {
    this.isModalVisible = !this.isModalVisible
  }

//List of tabs
  tabList = [
    {
      name: "RO Request",
      routerLink: "",
      current: true,
    },
    {
      name: "DFO Request",
      routerLink: "",
      current: false,
    },
    {
      name: "Transfer to Ro",
      routerLink: "",
      current: false,
    },
    {
      name: "Approved",
      routerLink: "",
      current: false,
    },
    {
      name: "Rejected",
      routerLink: "",
      current: false,
    },
    {
      name: "Auto Approved",
      routerLink: "",
      current: false,
    },

  ];


  tabChange(event: any) {

    switch (event.name) {
        case "RO Request":
            this.executedStatus = 'Pending';
            this.index = 0;
            this.queryOptions.filters[5].fieldValue = false;
            this.columnlist = this.getDefaultColumnList(); // column list for 'Request' tab
            this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy);
            this.isSlideOverOpen=false;
            break;
            case "DFO Request":
            this.executedStatus = 'Pending';
            this.index = 0;
            this.queryOptions.filters[4].fieldValue = false;
            this.columnlist = this.getDefaultColumnList(); // column list for 'Request' tab
            this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy);
            this.isSlideOverOpen=false;
            break;
        case "Transfer to Ro":
            this.executedStatus = 'Transferred to RO';
            this.index = 0;
            this.queryOptions.filters[4].fieldValue = false;
            this.columnlist = this.getDefaultColumn(); // column list for 'Transfer to Ro' tab
            this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy);
            this.isSlideOverOpen=false;
            break;
        case "Approved":
            this.executedStatus = 'Approved';
            this.index = 0;
            this.queryOptions.filters[4].fieldValue = false;
            this.columnlist = this.getApprovedColumnList(); //column list for 'Approved' tab
            this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy);
            this.isSlideOverOpen=false;
            break;
        case "Rejected":
            this.executedStatus = 'Rejected';
            this.index = 0;
            this.queryOptions.filters[4].fieldValue = false;
            this.columnlist = this.getRejectedColumnList(); //column list for 'Rejected' tab
            this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy);
            this.isSlideOverOpen = false;
            break;
        case "Auto Approved":
            this.executedStatus = 'Approved';
            this.index = 0;
            this.queryOptions.filters[4].fieldValue = true;
            this.columnlist = this.getDefaultColumn(); // column list for 'Auto Approved' tab
            this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy);
            this.isSlideOverOpen=false;
            break;
        default:
            break;
    }
}

// Function to get default column list
getDefaultColumnList(): Column[] {
  const isAdmin = this.authService.isAdmin(); // Assuming isAdmin() returns true if the user is not a superadmin
  const columns: Column[] = [
    {
      columnName: "Event Name",
      dataField: "eventName",
      type: "headerText",
      isSorting: false,
      subText: {
        type: "subText",
        subDataField: "district",
        rowCellClass: "text-gray-500 text-xs",
      },
    },
    {
      columnName: "Event Date",
      dataField: "eventStartDate",
      type: "date",
      isSorting: false,
    },
    {
      columnName: "Requester Name",
      dataField: "fullName",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Nursery Name",
      dataField: "nurseryName",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Approval Status",
      dataField: "executedStatus",
      columnIcon: "",
      isAction: true,
      type: "select",
      isSorting: false,
    },
  ];

  // Add checkbox column only if the user is not a superadmin
  if (!isAdmin) {
    columns.unshift({
      type: "checkbox",
      columnName: "Checkbox",
      dataField: "checkbox",
      isSorting: true,
    });
  }

  return columns;
}

// Function to get column list for Request tab
getDefaultColumn():Column[]  {
  return [

      {
        columnName: "Event Name",
        dataField: "eventName",
        type: "headerText",
        isSorting: false,
        subText: {
          type: "subText",
          subDataField: "district",
          rowCellClass: "text-gray-400 text-xs",
        },
      },
      {
        columnName: "Event Date",
        dataField: "eventStartDate",
        type: "date",
        isSorting: false,
      },
      {
        columnName: "Requester Name",
        dataField: "fullName",
        type: "text",
        isSorting: false,
      },
      {
        columnName: "Nursery Name",
        dataField: "nurseryName",
        type: "text",
        isSorting: false,
      },
      {
        columnName: "Approval Status",
        dataField: "executedStatus",
        columnIcon: "",
        isAction: true,
        type: "select",
        isSorting: false,
      },

    ];


}

// Function to get column list for 'Approved' tab
getApprovedColumnList():Column[] {
  return [

    {
      columnName: "Event Name",
      dataField: "eventName",
      type: "headerText",
      isSorting: false,
      subText: {
        type: "subText",
        subDataField: "district",
        rowCellClass: "text-gray-400 text-xs",
      },
    },
    {
      columnName: "Event Date",
      dataField: "eventStartDate",
      type: "date",
      isSorting: false,
    },
    {
      columnName: "Requester Name",
      dataField: "fullName",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Nursery Name",
      dataField: "nurseryName",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Approval Status",
      dataField: "executedStatus",
      columnIcon: "",
      isAction: true,
      type: "select",
      isSorting: false,
    },
    {
      columnName: "Approved by",
      dataField: "approvedByAndRole",
      type: "text",
      isSorting: false,
    },

  ];
}

// Function to get column list for 'Rejected' tab
getRejectedColumnList() {
  return [
    {
      columnName: "Event Name",
      dataField: "eventName",
      type: "headerText",
      isSorting: false,
      subText: {
        type: "subText",
        subDataField: "district",
        rowCellClass: "text-gray-400 text-xs",
      },
    },
    {
      columnName: "Event Date",
      dataField: "eventStartDate",
      type: "date",
      isSorting: false,
    },
    {
      columnName: "Requester Name",
      dataField: "fullName",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Nursery Name",
      dataField: "nurseryName",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Approval Status",
      dataField: "executedStatus",
      columnIcon: "",
      isAction: true,
      type: "select",
      isSorting: false,
    },
    {
      columnName: "Rejected by",
      dataField: "approvedByAndRole",
      type: "text",
      isSorting: false,
    },

  ];
}


  showDetailView(item: any) {
    this.selectedItem = item;
  }


  handleRowCheckboxChange(selectedRowIds: any[], checked: boolean) {
    this.selectedRowIds = selectedRowIds
  }



  pageOnChange(event: any) {


    this.limit = event.listPerPage;
    this.index = (event.activePage - 1) * 10;
    // this.autoApproved = true || false;



    this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy);
  }


  approveOnClick(event: any) {

    if (event.isConfirmed) {
      const payload = {
        saplingRequestIds: this.selectedRowIds
      }
      this.apiService.multiApproval(payload)
    }
    this.selectedRowIds = []
    this.index = 0;
    this.searchBy = ''
    this.executedStatus = "Pending";
    this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy)
     this.cdr.detectChanges()
  }


  rejectOnClick(event: any) {
    if (event.isConfirmed) {
      const payload = {
        saplingRequestIds: this.selectedRowIds,
        rejectedResaon: event.reason
      }
      this.apiService.multiReject(payload)
    }
    this.selectedRowIds = []
    this.index = 0;
    this.searchBy = ''
    this.executedStatus = "Pending";
    this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy)
  }
  // getErrorMessageForControl(controlName: string): string {
  //   return this.validService.getErrorMessageForControl(
  //     controlName,
  //     this.schemesForm
  //   );
  // }

  // datalist: any[]=[{"key":1,"value":2},
  //                   {            }
  //                 ]


  tranferToROClick(event: any) {
    if (event.isConfirmed) {
      const payload = {
        saplingRequestIds: this.selectedRowIds
      }
      this.apiService.multiTransfertoRO(payload)
    }
    this.selectedRowIds = []
    this.index = 0;
    this.searchBy = ''
    this.executedStatus = "Pending";
    this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy)
  }


  cancelOnClick(event: any) {
    this.selectedRowIds = []
    this.index = 0;
    this.searchBy = ''
    this.executedStatus = "Pending";
    this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy)

  }
}
