import { ChangeDetectorRef, Component, OnInit } from "@angular/core";
import { ApiService } from "@app/api.service";
import { Router } from "@angular/router";
import { SaplingServiceService } from "@app/Services/SaplingRequest/sapling-service.service";
import { AuthService } from "@app/Services/Common/auth.service";
import { QueryParam } from "@app/Interface/QueryParams/query-param";
import { Column } from "@app/Interface/QueryParams/filter";

@Component({
  selector: "sapling-management-component, SaplingManagementComponent",
  templateUrl: './SaplingManagement.component.html', styleUrls: ['./SaplingManagement.component.css']
})
export class SaplingManagementComponent implements OnInit {
i: any;
cancelOn($event: any) {
throw new Error('Method not implemented.');
}
closeSlides() {
  this.isSlideOverOpen = false; // Set the flag to close the slide-over component
}

onSubmit() {
throw new Error('Method not implemented.');
}
 

  isSlideOverOpen: boolean= false;

  total: number = 0;
  currentTabIndex: number = 0;
  limit: number = 10;
  index: number = 0;
  searchValue = "";
  public saplingDetails = [];
  formDisabled: boolean = false;
  formEditable: boolean = false;
  tableName: string = '';
  id: string = '';
  selectedItem: any;
  selectedRowIds: any = []
  dataList: any[] = [];
  autoApproved: boolean | undefined;
  loading: boolean = false;



  constructor(public apiService: ApiService, private saplingService: SaplingServiceService, private authService: AuthService, private router: Router, private cdr: ChangeDetectorRef) {

  }
  assignQueryParam(roleId: number) {
    switch (roleId) {
      case 3:
        this.queryOptions = {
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
              "tableName": "users",
              "fieldName": "fullName",
              "operator": "Ilike",
              "fieldValue": ""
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

      case 1:
        this.queryOptions = {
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
              "tableName": "users",
              "fieldName": "fullName",
              "operator": "Ilike",
              "fieldValue": ""
            },
            {
              "tableName": "users",
              "fieldName": "district",
              "operator": "=",
              "fieldValue": ""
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

  queryOptions!: QueryParam

  columnlist: Column[] = [];
  executedStatus: string = 'Pending'
  searchBy: string = ''

  ngOnInit(): void {
    const userDetail = this.authService.getUserData().adminsDetail;

  // <- Call to loadTableData
    // Assign query parameters based on user role
    this.assignQueryParam(userDetail.roleId);

    // Modify district filter if exists
    const districtFilter = this.queryOptions.filters.find(filter => filter.fieldName === "district");
    if (districtFilter) {
      districtFilter.fieldValue = userDetail.workLocationDistrict;
    }

    this.executedStatus = 'Pending';
    this.columnlist = this.getDefaultColumnList(); // <- Should be called after assigning executedStatus
    this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy); 
  }

  FilterIcon(event: any) {
    if (!this.isSlideOverOpen) {
      this.cdr.detectChanges();
      this.isSlideOverOpen = true;
    }
  }

  async loadTableData(limit: number, index: number, executedStatus: string, searchBy: string) {
    this.queryOptions.limit = this.limit;
    this.queryOptions.index = this.index;
    this.queryOptions.filters[0].fieldValue = executedStatus;
    this.queryOptions.filters[1].fieldValue = searchBy;
    console.log("limitt", limit);
    console.log("index", index);
    this.loading = true;
    const response = await this.apiService.getSaplingsTableList(this.queryOptions);
    this.loading = false;
    if (response && 'saplingRequestsList' in response) {
      this.dataList =  response.saplingRequestsList;
      this.total = 0;
      this.total =  response.total;

      console.log("data", this.dataList);
      console.log("total", this.total);
    }
  }

  // loat the table data for schemes
  //   async getTableData(payload: QueryParam) {
  //     try {
  //       console.log(payload,'payload');
  //       // this.loading = true;
  //       const response = await this.apiService.getSaplingsTableList(payload);
  //       // this.loading = false;
  //       // Check if response is defined and contains schemesList
  //       if (response && 'saplingRequestsList' in response) {
  //         this.dataList = (response as SaplingsTableResponse).saplingRequestsList;
  //         this.total = 0;
  //         this.total = (response as SaplingsTableResponse).total;

  //          console.log("data",this.dataList);
  //          console.log("total",this.total);


  //       } else {
  //         // Handle the case when response is undefined or schemesList is not present
  //         console.error('Invalid response format');
  //       }
  //     } catch (error) {
  //       // Handle error here
  //       console.error('Error fetching schemes table list:', error);
  //     }
  // }





  tableOnSearch(event: any) {

    this.searchBy = event.target.value
    // this.autoApproved= event.target.value
    const autoApproved = true || false
    this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy)
  }

  openDetailedView(event: any) {
    console.log("Event:", event);
    console.log("Router:", this.router);

    const saplingId = event?.saplingRequestId; // Using optional chaining in case event is undefined
    if (saplingId) {
      this.saplingService.setSaplingId(saplingId);
      console.log("Navigating to saplingdetails");
      console.log("saplingId", saplingId);

      this.router.navigate(["/layout/saplingDetail"]);
    } else {
      console.error("saplingId not found in event:", event);
    }
  }


  // Edit and Delete button click event function

  iconClickView(event: any) {
    if (event.type === 'edit') {
      // console.log('event edit',event);
    }
    else {
      // console.log('event delete',event);
    }
  }
  closeSlide(event: any) {
    // Reset the flag once the slide-over is closed
    this.isSlideOverOpen = false;
  }

  cancelButtonClick($event: any) {
    this.isModalVisible = false;
  }
  isModalVisible = false;
  AddSaplingsClick($event: any) {
    this.isModalVisible = !this.isModalVisible
  }
  // ngOnInit(): void {
  //   this.dataList = this.RequestDataList

  //     // this.route.params.subscribe(params => {
  //   this.tableName = params['TableName'];
  //   this.id = params['id'] ? params['id'].toString() : '';
  //   if (this.tableName && this.id) {
  //     this.apiService.GetDataById(this.tableName, parseInt(this.id)).subscribe(
  //       (data:any) => {
  //         this.fillFormWithData(data);
  //       },
  //       (error: any) => {
  //         console.error('Error fetching data by ID:', error);
  //       }
  //     );
  //   }
  // });
  // this.form = this.formBuilder.group({});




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
//  columnlist = [
//     {
//       type: "checkbox",
//       columnName: "Checkbox",
//       dataField: "checkbox",
//       isSorting: true,
//     },
//     {
//       columnName: "Event Name",
//       dataField: "eventName",
//       type: "text",
//       isSorting: false,
//       subText: {
//         type: "subText",
//         subDataField: "district",
//         rowCellClass: "text-gray-400 text-xs",
//       },
//     },
//     {
//       columnName: "Event Date",
//       dataField: "eventStartDate",
//       type: "date",
//       isSorting: false,
//     },
//     {
//       columnName: "Requester Name",
//       dataField: "fullName",
//       type: "text",
//       isSorting: false,
//     },
//     {
//       columnName: "Nursery Name",
//       dataField: "nurseryName",
//       type: "text",
//       isSorting: false,
//     },
//     {
//       columnName: "Approval Status",
//       dataField: "executedStatus",
//       columnIcon: "",
//       isAction: true,
//       type: "select",
//       isSorting: false,
//     },

//   ];

  pageList = [10, 25, 50, 75, 100];

  excutedName = ''
  // tabChange(event: any) {
  //   // console.log(event ,'event tabbb');
  //   switch (event.name) {
  //     case "Request":
  //       this.queryOptions.filters[0].fieldValue = "Pending";
  //       this.getTableData(this.queryOptions);
  //       break;
  //     case "Transfer to Ro":
  //       this.queryOptions.filters[0].fieldValue = "Transferred to RO";
  //       this.getTableData(this.queryOptions);
  //       break;
  //     case "Approved":
  //       this.queryOptions.filters[0].fieldValue = "Approved";
  //       this.getTableData(this.queryOptions);
  //       break;
  //     case "Rejected":
  //       this.queryOptions.filters[0].fieldValue = "Rejected";
  //       this.getTableData(this.queryOptions);
  //       break;
  //     case "Auto Approved":
  //       this.queryOptions.filters[2].fieldValue = "true";
  //       this.getTableData(this.queryOptions);
  //       break;
  //       case "Transfer to Ro":
  //         this.queryOptions.filters[0].fieldValue = "Transferred to RO";
  //         this.getTableData(this.queryOptions);
  //         break;
  //         case "Approved":
  //           this.queryOptions.filters[0].fieldValue = "Approved";
  //           this.getTableData(this.queryOptions);
  //           break;
  //       case "Rejected":
  //         this.queryOptions.filters[0].fieldValue = "Rejected";
  //         this.getTableData(this.queryOptions);
  //         break;
  //         case "Auto Approved":
  //           this.queryOptions.filters[0].fieldValue = "Approved";
  //           this.queryOptions.filters[2].fieldValue = "true";
  //         this.getTableData(this.queryOptions);
  //         break;
  //     default:
  //       break;
  //   }


  // }

  tabChange(event: any) {
    switch (event.name) {
        case "RO Request":
            this.executedStatus = 'Pending';
            this.index = 0;
            this.queryOptions.filters[5].fieldValue = false;
            this.columnlist = this.getDefaultColumnList(); // Update column list for 'Request' tab
            this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy);
            this.isSlideOverOpen=false;
            console.log("roreq");

            break;
            case "DFO Request":
            this.executedStatus = 'Pending';
            this.index = 0;
            this.queryOptions.filters[5].fieldValue = false;
            this.columnlist = this.getDefaultColumnList(); // Update column list for 'Request' tab
            this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy);
            this.isSlideOverOpen=false;
            break;
        case "Transfer to Ro":
            this.executedStatus = 'Transferred to RO';
            this.index = 0;
            this.queryOptions.filters[5].fieldValue = false;
            this.columnlist = this.getDefaultColumn(); // Update column list for 'Transfer to Ro' tab
            this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy);
            this.isSlideOverOpen=false;
            console.log("datass", this.executedStatus);
            break;
        case "Approved":
            this.executedStatus = 'Approved';
            this.index = 0;
            this.queryOptions.filters[5].fieldValue = false;
            this.columnlist = this.getApprovedColumnList(); // Update column list for 'Approved' tab
            this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy);
            this.isSlideOverOpen=false;
            break;
        case "Rejected":
            this.executedStatus = 'Rejected';
            this.index = 0;
            this.queryOptions.filters[5].fieldValue = false;
            this.columnlist = this.getRejectedColumnList(); // Update column list for 'Rejected' tab
            this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy);
            this.isSlideOverOpen = false;
            break;
        case "Auto Approved":
            this.executedStatus = 'Approved';
            this.index = 0;
            this.queryOptions.filters[5].fieldValue = true;
            this.columnlist = this.getDefaultColumn(); // Update column list for 'Auto Approved' tab
            this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy);
            this.isSlideOverOpen=false;
            break;
        default:
            break;
    }
}

// Function to get default column list
getDefaultColumnList():Column[]  {
    return [
        {
          type: "checkbox",
          columnName: "Checkbox",
          dataField: "checkbox",
          isSorting: true,
        },
        {
          columnName: "Event Name",
          dataField: "eventName",
          type: "text",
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

getDefaultColumn():Column[]  {
  return [

      {
        columnName: "Event Name",
        dataField: "eventName",
        type: "text",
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
      type: "text",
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
      dataField: "approved by",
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
      type: "text",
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
      dataField: "approved by",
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
    console.log("eventt", event);

    console.log("listss", event.listPerPage);

    this.limit = event.listPerPage;
    this.index = (event.activePage - 1) * 10;
    // this.autoApproved = true || false;
    console.log("liomiuy", this.queryOptions.limit);
    console.log("indexxx", this.index);



    this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy);
  }


  deleteButtonClick(event: any) { }

  deleteIconClick(event: any) { }

  approveOnClick(event: any) {

    if (event.isConfirmed) {
      const payload = {
        saplingRequestIds: this.selectedRowIds
      }
      this.apiService.multiApproval(payload)
    }
    this.selectedRowIds = []
    // this.queryOptions.filters[0].fieldValue = "Pending";
    this.index = 0;
    this.searchBy = ''
    this.executedStatus = "Pending";
    this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy)

    // this.cdr.detectChanges()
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
    // this.queryOptions.filters[0].fieldValue = "Pending";
    this.index = 0;
    this.searchBy = ''
    this.executedStatus = "Pending";
    // this.getTableData(this.queryOptions);
    this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy)

  }

  tranferToROClick(event: any) {
    if (event.isConfirmed) {
      const payload = {
        saplingRequestIds: this.selectedRowIds
      }


      this.apiService.multiTransfertoRO(payload)
    }
    this.selectedRowIds = []
    // this.queryOptions.filters[0].fieldValue = "Pending";
    this.index = 0;
    this.searchBy = ''
    this.executedStatus = "Pending";
    // this.getTableData(this.queryOptions);
    this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy)


  }

  cancelOnClick(event: any) {
    this.selectedRowIds = []
    // this.queryOptions.filters[0].fieldValue = "Pending";
    this.index = 0;
    this.searchBy = ''
    this.executedStatus = "Pending";
    // this.getTableData(this.queryOptions);
    this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy)

  }
}
