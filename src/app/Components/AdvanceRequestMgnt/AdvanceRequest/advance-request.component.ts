import { ChangeDetectorRef, Component, OnInit } from "@angular/core";
import { ApiService } from "@app/api.service";
import { ActivatedRoute, Router } from "@angular/router";
import { SaplingServiceService } from "@app/Services/SaplingRequest/sapling-service.service";
import { AuthService } from "@app/Services/Common/auth.service";
import { QueryParam, QueryParam3 } from "@app/Interface/QueryParams/query-param";
import { Column } from "@app/Interface/QueryParams/filter";
import { DfoService } from "@app/Services/UsersMgnt/DFO/dfo.service";
import { AlertService } from "@app/Services/Common/alert.service";
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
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
  financialYear: string = "";
  financialYearList: any[] = [];
  searchBy: string = "";
  queryOptions!: QueryParam;
  selectedItem: any;
  divisionFilter: string = "";
  tabName: string = "Request";
  isExport: boolean = true;

  assignQueryParam(roleId: number) {
    switch (roleId) {
      case 3:
        this.queryOptions = {
          index: 0,
          limit: 100,
          district: "",
          circle: "",
          searchBy: "",
          ranges: "",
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
          district: "",
          circle: "",
          searchBy: "",
          ranges: "",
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
  queryOptionsForm: FormGroup = this.fb.group({
    financialYear: ['']
  });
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


  constructor(
    public apiService: ApiService,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private adminService: DfoService,
    private advanceSapling: AdvancesaplingServiceService,
    private saplingService: SaplingServiceService,
    private fb: FormBuilder,
    private alertService: AlertService
  ) {

  }


  ngOnInit(): void {
    const roleId = this.authService.getAdminRoleID();
    this.adminId = this.authService.getAdminId();
    const workLocationDistrict = this.authService.getWorkLocationDistrict();
    if (roleId != 3) {
      this.divisionFilter = this.authService.getWorkLocationDistrict();
      this.getAdminDetails();
      // this.loadTableData(

      // );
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
    if (tab != null && this.advanceSapling.getTabDetails()) {
      this.tabList.forEach((tabItem) => {
        if (tabItem.name === tab) {
          tabItem.current = true;
        } else {
          tabItem.current = false;
        }
      });
      this.tabChange({ name: tab });
      this.loadTableData(

      );
    }
    else {
      this.loadTableData(

      );
    }
  }

  onSelectYear(selectedYear: any) {
    if (!selectedYear?.value) return;

    // Update query options with selected year
    // this.queryOptions.financialYear = selectedYear.value;

    // // Update dropdown form control with same structure as financialYearList
    // this.queryOptionsForm.patchValue({
    //   financialYear: {
    //     key: selectedYear.value,
    //     value: selectedYear.value
    //   }
    // }, { emitEvent: false });

    // Reset pagination
    this.index = 0;
    this.queryOptions.index = 0;

    // Force change detection before loading data
    this.cdr.detectChanges();

    // Load new data with the selected financial year
    this.loadTableData(true);
  }

  getAdminDetails() {
    this.adminService.getDFODetails(this.adminId).subscribe((data: any) => {
      this.circle = data.adminsDetail.workLocationCircle;
    });
  }


  loadTableData(event = false) {
    this.loading = true;

    this.queryOptions.limit = this.limit;
    this.queryOptions.index = this.index;
    this.queryOptions.searchBy = this.searchBy;
    this.queryOptions.filters[0].fieldValue = this.executedStatus;

    this.advanceSapling.getadvanceRequest(this.queryOptions).subscribe(
      (response: any) => {
        this.loading = false;
        if (response) {
          // Handle financial year list and current year
          if (response.financialYearList && !event) {
            const requestsList = response.financialYearList.map((item: any) => ({
              key: item.financial_year,
              value: item.financial_year
            }));
            if (this.financialYearList.length == 0
            ) {
              this.financialYearList = requestsList
            }

            // Set initial financial year only if not already set
            if (!this.queryOptions.financialYear && response.financialYear) {
              this.queryOptions.financialYear = response.financialYear;
              this.queryOptionsForm.patchValue({
                financialYear: response.financialYear
              }, { emitEvent: false });
            }
          }
          // Set the current FY from the API response
          if (response.financialYear) {
            // this.financialYear = response.financialYear;

            // Use setTimeout to ensure the dropdown is updated after the list is populated
            // setTimeout(() => {
            //   this.queryOptionsForm.patchValue({
            //     financialYear: this.financialYear,
            //   }, { emitEvent: false });
            // }, 0);

            // Update queryOptions with the current FY
            // this.queryOptions.financialYear = this.financialYear;
          }
          if (response.saplingRequestsList) {
            // Clear existing data first
            this.dataList = [];

            // Map new data
            this.dataList = response.saplingRequestsList.map((item: any) => ({
              ...item,
              isChecked: false,
              formattedStartDate: new Date(item.eventStartDate).toLocaleDateString('en-US', {
                month: 'long',
                year: 'numeric'
              }),
              approvedByAndRole: `${item.adminFirstName || ''} ${item.adminLastName || ''} ${item.role ? '- ' + item.role : ''}`
            }));

            // Update total count
            this.total = response.total || 0;
          }

          this.cdr.detectChanges();
        }
      },
      (error: any) => {
        this.loading = false;
        console.error("Error fetching sapling request table list:", error);
      }
    );
  }

  iconClickView(event: any) {
    if (event.type === "edit") {
    } else {
    }
  }

  onExportFile() {
    if (this.isExport) {
      this.loading = true;

    this.queryOptions.limit = this.limit;
    this.queryOptions.index = this.index;
    this.queryOptions.searchBy = this.searchBy;
    this.queryOptions.filters[0].fieldValue = this.executedStatus;
    this.advanceSapling.getadvanceRequest(this.queryOptions).subscribe(
        (response: any) => {
          this.loading = false;
          if (response && response.bufferData.data) {
            this.saveExcelFile(response.bufferData.data, response.fileName);
            this.alertService.show(
              "successNew",
              "topCenter",
              "Report Downloaded Successfully",
              3000
            );
          } else {
            this.alertService.show(
              "dangerNew",
              "topCenter",
              "Invalid response format.",
              3000
            );
          }
        },
        (error: any) => {
          this.loading = false;
          this.alertService.show(
            "dangerNew",
            "topCenter",
            "No data found.",
            3000
          );
        }
      );
    }
  }

  saveExcelFile(bufferData: any[], fileName: string): void {
    const workbook = XLSX.read(bufferData, { type: 'array' });
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const data: Blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    saveAs(data, fileName);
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
        break;
      case "Approved":
        this.executedStatus = "Approved";
        this.columnlist = this.getApprovedColumnList();
        break;
      case "Rejected":
        this.executedStatus = "Rejected";
        this.columnlist = this.getRejectedColumnList();
        break;
      default:
        break;
    }

    // Additional logic for preserving financial year and loading data
    // const preservedYear = this.queryOptions.financialYear;
    // this.queryOptionsForm.patchValue({
    //   financialYear: {
    //     key: preservedYear,
    //     value: preservedYear
    //   }
    // }, { emitEvent: false });

    this.cdr.detectChanges();
    this.loadTableData(true);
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

    );
  }

  pageOnChange(event: any) {
    this.limit = event.listPerPage;
    this.index = (event.activePage - 1) * 10;
    this.loadTableData(

    );
  }

  onPerpagechange(event: any) {
    this.index = 0;
    this.limit = event.listPerPage;
    this.loadTableData(

    );
  }
}


