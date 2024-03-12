import { ChangeDetectorRef, Component, OnInit } from "@angular/core";
import { ApiService } from "@app/api.service";
<<<<<<< HEAD
import { ActivatedRoute, Router } from "@angular/router";
import { SaplingServiceService } from "@app/Services/SaplingRequest/sapling-service.service";
import { AuthService } from "@app/Services/Common/auth.service";
import { QueryParam } from "@app/Interface/QueryParams/query-param";
=======
import { ActivatedRoute,  Router } from "@angular/router";
import { SaplingServiceService } from '@app/Services/SaplingRequest/sapling-service.service';
import { AuthService } from '@app/Services/Common/auth.service';
import { QueryParam } from '@app/Interface/QueryParams/query-param';
import { Column } from '@app/Interface/QueryParams/filter';
>>>>>>> f2e02952b0035d535efeaf67549414aed0420353

@Component({
  selector: "app-advance-request",
  templateUrl: "./advance-request.component.html",
  styleUrls: ["./advance-request.component.css"],
})
<<<<<<< HEAD
export class AdvanceRequestComponent implements OnInit {
  openDetailedView(event: any) {
    // console.log("Event:", event);
    // console.log("Router:", this.router);

    const saplingId = event?.saplingRequestId; // Using optional chaining in case event is undefined
    if (saplingId) {
      this.loading = true;
      this.saplingService.setSaplingId(saplingId);
      this.loading = false;
      // console.log("Navigating to saplingdetails");
      // console.log("saplingId",saplingId);

      this.router.navigate(["/layout/advancesaplingDetail"]);
    } else {
      console.error("saplingId not found in event:", event);
    }
  }
  loading: boolean = false;
  // tab list
  tabList = [
    {
      name: "Request",
      routerLink: "",
      current: true,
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
  ];

  // table
  columnlist = [
    // {
    //   type: "checkbox",
    //   columnName: "Checkbox",
    //   dataField: "checkbox",
    //   isSorting: true,
    // },
    {
      columnName: "Requester Name",
      dataField: "fullName",
      type: "text",
      isSorting: false,
      subText: {
        type: "subText",
        subDataField: "district",
        rowCellClass: "text-gray-400 text-xs",
      },
    },
    {
      columnName: "Request Date",
      dataField: "requestedOn",
      type: "date",
      isSorting: false,
    },
    {
      type: "select",
      columnName: "RO Approval Status",
      dataField: "executedStatus",

      isSorting: false,
    },
    // {
    //   type: "Action",
    //   columnName: "Action",
    //   dataField: "Action",
    //   isSorting: true,
    //   isAction: true,
    //   subStatus: "icon",
    // },
  ];

  dataList: any;

=======

export class AdvanceRequestComponent implements OnInit{
  loading:boolean=false;
  columnlist: Column[] = [];
  dataList: any;
>>>>>>> f2e02952b0035d535efeaf67549414aed0420353
  pageList = [10, 25, 50, 75, 100];
  total: number = 20;
  limit: number = 10;
  index: number = 0;
<<<<<<< HEAD
  executedStatus: string = "Pending";
  searchBy: string = "";

  queryOptions!: QueryParam;

  // detail view
  selectedItem: any;

  constructor(
    public apiService: ApiService,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private saplingService: SaplingServiceService
  ) {}
  ngOnInit(): void {
    // this.pageOnChange(event);

    const roleId = this.authService.getAdminRoleID();

    this.assignQueryParam(roleId);
    const districtFilter = this.queryOptions.filters.find(
      (filter) => filter.fieldName === "district"
    );

    if (districtFilter) {
      districtFilter.fieldValue = this.authService.getWorkLocationDistrict();
    }

    this.executedStatus = "Pending";
    this.loadTableData(
      this.limit,
      this.index,
      this.executedStatus,
      this.searchBy
    );
  }

  async loadTableData(
    limit: number,
    index: number,
    executedStatus: string,
    searchBy: string
  ) {
    this.queryOptions.limit = limit;
    this.queryOptions.index = index;
    this.queryOptions.filters[0].fieldValue = executedStatus;
    this.queryOptions.filters[1].fieldValue = searchBy;
    this.loading = true;
    const response = await this.apiService.getadvanceRequest(this.queryOptions);
    if (response) {
      this.loading = false;
      this.dataList = response.saplingRequestsList;
      this.total = response.total;
      this.cdr.detectChanges();
      // console.log("dsgh",this.dataList);
    }
  }
=======
  executedStatus: string = 'Pending'
  searchBy: string = ''
  queryOptions!: QueryParam
  selectedItem: any;

>>>>>>> f2e02952b0035d535efeaf67549414aed0420353

  assignQueryParam(roleId: number) {
    switch (roleId) {
      case 3:
        this.queryOptions = {
          index: 0,
          limit: 100,
          orderByTable: "saplingRequests",
          orderByField: "saplingRequestId",
          sort: "DESC",
          aggregator: "and",
          filters: [
            {
              tableName: "saplingRequests",
              fieldName: "executedStatus",
              operator: "=",
              fieldValue: "Pending",
            },
            {
              tableName: "users",
              fieldName: "fullName",
              operator: "Ilike",
              fieldValue: "",
            },
            {
              tableName: "saplingRequests",
              fieldName: "currentBooking",
              operator: "=",
              fieldValue: false,
            },
            {
              tableName: "users",
              fieldName: "isActive",
              operator: "=",
              fieldValue: true,
            },
            {
              tableName: "users",
              fieldName: "isDeleted",
              operator: "=",
              fieldValue: false,
            },
<<<<<<< HEAD
          ],
=======


          ]
>>>>>>> f2e02952b0035d535efeaf67549414aed0420353
        };
        break;

      case 1:
        this.queryOptions = {
          index: 0,
          limit: 100,
          orderByTable: "saplingRequests",
          orderByField: "saplingRequestId",
          sort: "DESC",
          aggregator: "and",
          filters: [
            {
              tableName: "saplingRequests",
              fieldName: "executedStatus",
              operator: "=",
              fieldValue: "Pending",
            },
            {
              tableName: "users",
              fieldName: "fullName",
              operator: "Ilike",
              fieldValue: "",
            },
            {
              tableName: "users",
              fieldName: "district",
              operator: "=",
              fieldValue: "",
            },
            {
              tableName: "saplingRequests",
              fieldName: "currentBooking",
              operator: "=",
              fieldValue: false,
            },
            {
              tableName: "users",
              fieldName: "isActive",
              operator: "=",
              fieldValue: true,
            },
            {
              tableName: "users",
              fieldName: "isDeleted",
              operator: "=",
              fieldValue: false,
            },
          ],
        };
        break;

      default:
        break;
    }
  }

<<<<<<< HEAD
=======

  // tab list
  tabList = [
    {
      name: "Request",
      routerLink: "",
      current: true,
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
  ];



  constructor(public apiService: ApiService, private authService: AuthService, private route: ActivatedRoute, private router: Router, private cdr: ChangeDetectorRef, private saplingService: SaplingServiceService) {

  }
  ngOnInit(): void {
    const userDetail = this.authService.getUserData().adminsDetail
    this.assignQueryParam(userDetail.roleId)
    const districtFilter = this.queryOptions.filters.find(filter => filter.fieldName === "district");
    if (districtFilter) {
      districtFilter.fieldValue = userDetail.workLocationDistrict
    }
    this.executedStatus = 'Pending'
    this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy)
  }



  async loadTableData(limit: number, index: number, executedStatus: string, searchBy: string) {
    this.queryOptions.limit = limit
    this.queryOptions.index = index
    this.queryOptions.filters[0].fieldValue = executedStatus
    this.queryOptions.filters[1].fieldValue = searchBy
     this.loading=true;
    const response = await this.apiService.getadvanceRequest(this.queryOptions)
    if (response) {
      this.loading = false;
      this.dataList = response.saplingRequestsList
      this.total = response.total
      this.cdr.detectChanges()
    }
  }


>>>>>>> f2e02952b0035d535efeaf67549414aed0420353
  iconClickView(event: any) {
    if (event.type === "edit") {
      // console.log('event edit',event);
    } else {
      // console.log('event delete',event);
    }
  }

<<<<<<< HEAD
  tabChange(event: any) {
    switch (event.name) {
      case "Request":
        this.executedStatus = "Pending";
        this.loadTableData(
          this.limit,
          this.index,
          this.executedStatus,
          this.searchBy
        );
        break;
      case "Transfer to Ro":
        this.executedStatus = "Transferred to RO";
        this.loadTableData(
          this.limit,
          this.index,
          this.executedStatus,
          this.searchBy
        );
        break;
      case "Approved":
        this.executedStatus = "Approved";
        this.loadTableData(
          this.limit,
          this.index,
          this.executedStatus,
          this.searchBy
        );

        break;
      case "Rejected":
        this.executedStatus = "Rejected";
        this.loadTableData(
          this.limit,
          this.index,
          this.executedStatus,
          this.searchBy
        );
=======

  openDetailedView(event: any) {
    const saplingId = event?.
    saplingRequestId; // Using optional chaining in case event is undefined
    if (saplingId) {
      this.loading = true;
      this.saplingService.setSaplingId(saplingId);
      this.loading=false;
      this.router.navigate(["/layout/advancesaplingDetail"]);
    } else {
      console.error("saplingId not found in event:", event);
    }
  }


  tabChange(event: any) {
    switch (event.name) {
      case "Request":
        this.executedStatus = 'Pending'
        this.columnlist = this.getDefaultColumnList();
        this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy)
        break;
      case "Approved":
        this.executedStatus = 'Approved'
        this.columnlist = this.getApprovedColumnList(); //column list for 'Approved' tab
        this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy)

        break;
      case "Rejected":
        this.executedStatus = 'Rejected'
        this.columnlist = this.getRejectedColumnList(); //column list for 'Rejected' tab
        this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy)
>>>>>>> f2e02952b0035d535efeaf67549414aed0420353
        break;

      default:
        break;
    }
  }

  getDefaultColumnList():Column[]  {
    return [
      {
        columnName: "Requester Name",
        dataField: "fullName",
        type: "text",
        isSorting: false,
        subText: {
          type: "subText",
          subDataField: "district",
          rowCellClass: "text-gray-400 text-xs",
        },
      },
      {
        columnName: "Request Date",
        dataField: "requestedOn",
        type: "date",
        isSorting: false,
      },
      {
        type: "select",
        columnName: "RO Approval Status",
        dataField: "executedStatus",

        isSorting: false,

      },

      ];

<<<<<<< HEAD
=======

}


getApprovedColumnList():Column[] {
  return [
    {
      columnName: "Requester Name",
      dataField: "fullName",
      type: "text",
      isSorting: false,
      subText: {
        type: "subText",
        subDataField: "district",
        rowCellClass: "text-gray-400 text-xs",
      },
    },
    {
      columnName: "Request Date",
      dataField: "requestedOn",
      type: "date",
      isSorting: false,
    },
    {
      type: "select",
      columnName: "RO Approval Status",
      dataField: "executedStatus",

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

getRejectedColumnList() {
  return [
    {
      columnName: "Requester Name",
      dataField: "fullName",
      type: "text",
      isSorting: false,
      subText: {
        type: "subText",
        subDataField: "district",
        rowCellClass: "text-gray-400 text-xs",
      },
    },
    {
      columnName: "Request Date",
      dataField: "requestedOn",
      type: "date",
      isSorting: false,
    },
    {
      type: "select",
      columnName: "RO Approval Status",
      dataField: "executedStatus",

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
>>>>>>> f2e02952b0035d535efeaf67549414aed0420353
  showDetailView(item: any) {
    this.selectedItem = item;
  }


  handleRowCheckboxChange(selectedRowIds: any[], checked: boolean) {
    // console.log("Selected Row IDs:", selectedRowIds);
    // this.isSelected = true;
    // this.selectedRowIds = selectedRowIds
  }

  tableOnSearch(event: any) {
<<<<<<< HEAD
    this.searchBy = event.target.value;

    this.loadTableData(
      this.limit,
      this.index,
      this.executedStatus,
      this.searchBy
    );
=======
    this.searchBy = event.target.value
    this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy)
>>>>>>> f2e02952b0035d535efeaf67549414aed0420353
  }


  pageOnChange(event: any) {
    this.limit = event.listPerPage;
    this.index = (event.activePage - 1) * 10;
<<<<<<< HEAD

    this.loadTableData(
      this.limit,
      this.index,
      this.executedStatus,
      this.searchBy
    );
  }

  onPerpagechange(event: any) {
=======
    this.loadTableData(this.limit, this.index, this.executedStatus, this.searchBy)
  }


  onPerpagechange(event:any){
>>>>>>> f2e02952b0035d535efeaf67549414aed0420353
    this.index = 0;
    this.limit = event.listPerPage;
    this.loadTableData(
      this.limit,
      this.index,
      this.executedStatus,
      this.searchBy
    );
  }
}
