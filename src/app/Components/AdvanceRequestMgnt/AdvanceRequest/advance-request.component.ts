import { ChangeDetectorRef, Component, OnInit } from "@angular/core";
import { ApiService } from "@app/api.service";
import { ActivatedRoute, Router } from "@angular/router";
import { SaplingServiceService } from "@app/Services/SaplingRequest/sapling-service.service";
import { AuthService } from "@app/Services/Common/auth.service";
import { QueryParam3 } from "@app/Interface/QueryParams/query-param";
import { Column } from "@app/Interface/QueryParams/filter";
import { DfoService } from "@app/Services/UsersMgnt/DFO/dfo.service";
import { AdvancesaplingServiceService } from "@app/Services/AdvanceSaplingRequest/advancesapling-service.service";
import { FormBuilder, FormGroup } from "@angular/forms";

@Component({
  selector: "app-advance-request",
  templateUrl: "./advance-request.component.html",
  styleUrls: ["./advance-request.component.css"],
})
export class AdvanceRequestComponent implements OnInit {
  loading: boolean = false;
  columnlist: Column[] = [];
  dataList: any;
  pageList = [10, 25, 50, 75, 100];
  total: number = 20;
  limit: number = 10;
  circle: any;
  adminId: number = 0;
  index: number = 0;
  executedStatus: string = "Pending";
  financialYearList: any[] = [];
  searchBy: string = "";
  queryOptions!: QueryParam3;
  selectedItem: any;
  divisionFilter: string = "";
  tabName: string = "Request";

  assignQueryParam(roleId: number) {
    switch (roleId) {
      case 3:
        this.queryOptions = {
          index: 0,
          limit: 100,
          district:"",
          circle:"",
          searchBy:"",
          ranges:"",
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

      case 1:
        this.queryOptions = {
          index: 0,
          limit: 100,
          district:"",
          circle:"",
          searchBy:"",
          ranges:"",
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
  queryOptionsForm!: FormGroup;

  constructor(
    public apiService: ApiService,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private adminService: DfoService,
    private advanceSapling: AdvancesaplingServiceService,
    private saplingService: SaplingServiceService,
    private fb: FormBuilder
  ) {
    this.queryOptionsForm = this.fb.group({
      financialYear: [''] //by default empty string
    });
  }


  ngOnInit(): void {
    const roleId = this.authService.getAdminRoleID();
    this.adminId = this.authService.getAdminId();
    const workLocationDistrict = this.authService.getWorkLocationDistrict();
   if(roleId!=3){
   this.divisionFilter = this.authService.getWorkLocationDistrict();
   this.getAdminDetails();
   }
    this.assignQueryParam(roleId);
    const districtFilter = this.queryOptions.filters.find(
      (filter) => filter.fieldName === "district"
    );
    if (districtFilter) {
      districtFilter.fieldValue = workLocationDistrict;
    }
    this.executedStatus = "Pending";
    this.columnlist = this.getDefaultColumnList();
    const tab = this.advanceSapling.getTabName();
    if (tab!=null && this.advanceSapling.getTabDetails()) {
      this.tabList.forEach((tabItem) => {
        if (tabItem.name === tab) {
          tabItem.current = true;
        } else {
          tabItem.current = false;
        }
      });
      this.tabChange({name:tab})
    }
    else{      
      this.loadTableData(
        this.limit,
        this.index,
        this.executedStatus,
        this.searchBy
      );
    }
  }

  onSelectYear(selectedYear: any) {
    // Update the form control value
    this.queryOptionsForm.get('financialYear')?.setValue(selectedYear.value);
    // Now call the function to load table data with the updated queryOptions
    this.loadTableData(
      this.limit,
      this.index,
      this.executedStatus,
      this.searchBy,
      true
    );  
  }

  getAdminDetails() {
    this.adminService.getDFODetails(this.adminId).subscribe((data: any) => {
      this.circle = data.adminsDetail.workLocationCircle;
    });
  }


  async loadTableData(
    limit: number,
    index: number,
    executedStatus: string,
    searchBy: string,
    event = false
  ) {
    const roleId = this.authService.getAdminRoleID()
    this.queryOptions.limit = limit;
    this.queryOptions.index = index;
    this.queryOptions.filters[0].fieldValue = executedStatus;
    this.queryOptions.searchBy = searchBy;
    this.queryOptions.financialYear = this.queryOptionsForm?.value?.financialYear;
    this.loading = true;
    if(roleId!=3){
      this.queryOptions.circle = this.circle;
      this.queryOptions.district=this.authService.getWorkLocationDistrict();
    }
    const response = await this.apiService.getadvanceRequest(this.queryOptions);
    if(response && response.saplingRequestsList){
      this.loading = false;
        this.dataList = response.saplingRequestsList.map((item : any)  => {
          const requestDate = new Date(item.requestedOn);
          const formattedrequestDate = requestDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
          return { ...item, formattedrequestDate,approvedByAndRole: `${item["adminFirstName"]} ${item["adminLastName"]} - ${item["role"]}` };
        });
        this.total = response.total;
        if (!event) {
          this.financialYearList = response.financialYearList.map((item: any) => ({ key: item.financial_year, value: item.financial_year }));
          const temp = this.financialYearList.find(item => {
            return item.key === this.queryOptions.financialYear;
          })
          this.queryOptionsForm.get('financialYear')?.setValue(temp?.key);
        }
        this.cdr.detectChanges();      
    }else {
      console.error("Invalid response format");
    }
  }


  iconClickView(event: any) {
    if (event.type === "edit") {
    } else {
    }
  }


  openDetailedView(event: any) {
    const saplingId = event?.saplingRequestId; // Using optional chaining in case event is undefined
    if (saplingId) {
      this.loading = true;
      this.advanceSapling.setSaplingId(saplingId);
      this.saplingService.setTabName(this.tabName);
      this.loading = false;
      this.router.navigate(["/layout/advancesaplingDetail"]);
    } else {
      console.error("saplingId not found in event:", event);
    }
  }


  tabChange(event: any) {
    this.tabName = event.name;
    switch (event.name) {
      case "Request":
        this.executedStatus = "Pending";
        this.columnlist = this.getDefaultColumnList();
        this.loadTableData(
          this.limit,
          this.index,
          this.executedStatus,
          this.searchBy
        );
        break;
      case "Approved":
        this.executedStatus = "Approved";
        this.columnlist = this.getApprovedColumnList(); //column list for 'Approved' tab
        this.loadTableData(
          this.limit,
          this.index,
          this.executedStatus,
          this.searchBy
        );
        break;
      case "Rejected":
        this.executedStatus = "Rejected";
        this.columnlist = this.getRejectedColumnList(); //column list for 'Rejected' tab
        this.loadTableData(
          this.limit,
          this.index,
          this.executedStatus,
          this.searchBy
        );
        break;

      default:
        break;
    }
  }


  getDefaultColumnList(): Column[] {
    return [
      {
        columnName: "Requester Name",
        dataField: "fullName",
        type: "headerText",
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
        columnName: "Total Sapling",
        dataField: "saplingTotalCount",
        type: "number",
        isSorting: false,
      },
      {
        type: "select",
        columnName: "RO Approval Status",
        dataField: "executedStatus",
        isSorting: false,
      },
    ];
  }


  getApprovedColumnList(): Column[] {
    return [
      {
        columnName: "Requester Name",
        dataField: "fullName",
        type: "headerText",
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
        dataField: "approvedByAndRole",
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
        type: "headerText",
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
    // this.isSelected = true;
    // this.selectedRowIds = selectedRowIds
  }

  tableOnSearch(event: any) {
    this.searchBy = event.target.value;
    this.loadTableData(
      this.limit,
      this.index,
      this.executedStatus,
      this.searchBy
    );
  }

  pageOnChange(event: any) {
    this.limit = event.listPerPage;
    this.index = (event.activePage - 1) * 10;
    this.loadTableData(
      this.limit,
      this.index,
      this.executedStatus,
      this.searchBy
    );
  }

  onPerpagechange(event: any) {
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
