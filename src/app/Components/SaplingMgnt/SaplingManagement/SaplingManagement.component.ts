import {
  ChangeDetectorRef,
  Component,
  HostListener,
  OnInit,
} from "@angular/core";
import { ApiService } from "@app/api.service";
import { Router } from "@angular/router";
import { SaplingServiceService } from "@app/Services/SaplingRequest/sapling-service.service";
import { AuthService } from "@app/Services/Common/auth.service";
import {
  QueryParam,
  QueryParam3,
} from "@app/Interface/QueryParams/query-param";
import { Column } from "@app/Interface/QueryParams/filter";
import { MasterDataApiService } from "@app/Services/Common/MasterDataApi/master-data-api.service";
import { getLocaleMonthNames } from "@angular/common";
import { DfoService } from "@app/Services/UsersMgnt/DFO/dfo.service";
import { AlertService } from "@app/Services/Common/alert.service";
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { FormBuilder, FormGroup } from "@angular/forms";
import { district } from "@app/Interface/Ro/district";

@Component({
  selector: "sapling-management-component, SaplingManagementComponent",
  templateUrl: "./SaplingManagement.component.html",
  styleUrls: ["./SaplingManagement.component.css"],
})
export class SaplingManagementComponent {
  adminId: number = 0;
  roleId: number = 0;

  tabName: string = "RO Request";

  // table data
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
      name: "Transfer to RO",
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
    // {
    //   name: "Auto Approved",
    //   routerLink: "",
    //   current: false,
    // },
  ];

  columnlist: Column[] = [];
  dataList: any[] = [];
  total: number = 0;
  selectedCount: number = 0;
  pageList = [10, 25, 50, 75, 100];

  // multi approve, delete, reject, transfer to ro
  selectedRowIds: any = [];

  // filter option
  isSlideOverOpen: boolean = false;
  tempData: any[] = [];
  limit: number = 10;
  index: number = 0;
  searchBy: string = "";
  tabRoleId: number = 0;
  districtFilter: string = "";
  circleFilter: string = "";
  divisionFilter: string = "";
  rangeFilter: string = "";
  executedStatus: string = "Pending";
  autoApprove: boolean = false;
  isExport: boolean = true;
  adminData: any[] = [];
  showCustomSelection: boolean = false;
  // temp variable
  circleFilter1: string = "";
  divisionFilter1: string = "";
  rangeFilter1: string = "";

  isFilterEdit: boolean = false;

  loading: boolean = false;

  // filter division list
  filterCircleList: any[] = [];
  filterDivisionList: any[] = [];
  districtList: any[] = [];
  adminDistrictList: any = "";
  filterRangeList: any[] = [];
  slideOverWidth: any = "25%";
  financialYearList: any[] = [];
  queryOptions: QueryParam = {
    searchBy: this.searchBy,
    district: this.districtFilter,
    circle: this.circleFilter,
    division: this.divisionFilter,
    ranges: this.rangeFilter,
    roleId: this.tabRoleId,
    index: this.index,
    limit: this.limit,
    orderByTable: "saplingRequests",
    orderByField: "saplingRequestId",
    sort: "DESC",
    aggregator: "and",
    filters: [
      {
        tableName: "saplingRequests",
        fieldName: "executedStatus",
        operator: "=",
        fieldValue: this.executedStatus,
      },
      {
        tableName: "saplingRequests",
        fieldName: "currentBooking",
        operator: "=",
        fieldValue: true,
      },
      {
        tableName: "saplingRequests",
        fieldName: "autoApproved",
        operator: "=",
        fieldValue: this.autoApprove,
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
    financialYear: ''
  };
  queryOptionsForm!: FormGroup;
  districts: district | null = null;

  constructor(
    private saplingService: SaplingServiceService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private masterDataService: MasterDataApiService,
    private adminService: DfoService,
    private alertService: AlertService,
    private fb: FormBuilder
  ) {
    this.queryOptionsForm = this.fb.group({
      financialYear: [''] // Initialize with empty string or default value if needed
    });
  }


  ngOnInit(event: any) {
    this.tabRoleId = 2;
    this.executedStatus = "Pending";
    this.columnlist = this.getDefaultColumnList();
    this.adminId = this.authService.getAdminId();
    this.roleId = this.authService.getAdminRoleID();
    this.isExport = this.roleId !== 3;
    if (this.roleId !== 3) {
      this.getAdminDetails();
    } else {
      this.districtListSapling();
    }
    const tab = this.saplingService.getTabName();
    if (tab != null && this.saplingService.getTabDetails()) {
      this.tabList.forEach((tabItem) => {
        if (tabItem.name === tab) {
          tabItem.current = true;

        } else {
          tabItem.current = false;
        }
      });
      this.tabChange({ name: tab })
    }
    else {
      this.loadTableData();


    }

  }

  // Function to get default column list
  getDefaultColumnList(): Column[] {
    const isDFO = this.authService.isAdmin();
    const columns: Column[] = [
      {
        columnName: "Requirement",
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
        columnName: "Planting Schedule ",
        dataField: "formattedStartDate",
        type: "text",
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
        columnName: "District",
        dataField: "district",
        type: "text",
        isSorting: false,
      },
      {
        columnName: "Circle",
        dataField: "circle",
        type: "text",
        isSorting: false,
      },
      {
        columnName: "Division",
        dataField: "division",
        type: "text",
        isSorting: false,
      },
      {
        columnName: "Range",
        dataField: "ranges",
        type: "text",
        isSorting: false,
      },
      {
        columnName: "Total Sapling",
        dataField: "saplingTotalCount",
        type: "number",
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

    // // Add checkbox column only if the user is not a superadmin
    // if (isDFO && this.tabRoleId == 1) {
    //   columns.unshift({
    //     type: "checkbox",
    //     columnName: "Checkbox",
    //     dataField: "checkbox",
    //     isSorting: true,
    //   });
    // }
    return columns;
  }

  getDefaultColumnListDFO(): Column[] {
    const isDFO = this.authService.isAdmin();
    if (!isDFO) {
      const columns: Column[] = [
        {
          columnName: "Requirement",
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
          columnName: "Planting Schedule ",
          dataField: "formattedStartDate",
          type: "text",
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
          columnName: "District",
          dataField: "district",
          type: "text",
          isSorting: false,
        },
        {
          columnName: "Circle",
          dataField: "circle",
          type: "text",
          isSorting: false,
        },
        {
          columnName: "Division",
          dataField: "division",
          type: "text",
          isSorting: false,
        },
        {
          columnName: "Range",
          dataField: "ranges",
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
      return columns;
    } else {
      const columns: Column[] = [
        {
          columnName: "Checkbox",
          dataField: "isChecked",
          type: "checkbox",
          isSorting: false,
          isActive: true
        },
        {
          columnName: "Requirement",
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
          columnName: "Planting Schedule ",
          dataField: "formattedStartDate",
          type: "text",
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
          columnName: "District",
          dataField: "district",
          type: "text",
          isSorting: false,
        },
        {
          columnName: "Circle",
          dataField: "circle",
          type: "text",
          isSorting: false,
        },
        {
          columnName: "Division",
          dataField: "division",
          type: "text",
          isSorting: false,
        },
        {
          columnName: "Range",
          dataField: "ranges",
          type: "text",
          isSorting: false,
        },
        {
          columnName: "Total Sapling",
          dataField: "saplingTotalCount",
          type: "number",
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
      return columns;
    }
  }

  // Function to get column list for Request tab
  getDefaultColumn(): Column[] {
    return [
      {
        columnName: "Requirement",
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
        columnName: "Planting Schedule ",
        dataField: "formattedStartDate",
        type: "text",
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
        columnName: "District",
        dataField: "district",
        type: "text",
        isSorting: false,
      },
      {
        columnName: "Circle",
        dataField: "circle",
        type: "text",
        isSorting: false,
      },
      {
        columnName: "Division",
        dataField: "division",
        type: "text",
        isSorting: false,
      },
      {
        columnName: "Range",
        dataField: "ranges",
        type: "text",
        isSorting: false,
      },
      {
        columnName: "Total Sapling",
        dataField: "saplingTotalCount",
        type: "number",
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
  getApprovedColumnList(): Column[] {
    return [
      {
        columnName: "Requirement",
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
        columnName: "Planting Schedule ",
        dataField: "formattedStartDate",
        type: "text",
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
        columnName: "District",
        dataField: "district",
        type: "text",
        isSorting: false,
      },
      {
        columnName: "Circle",
        dataField: "circle",
        type: "text",
        isSorting: false,
      },
      {
        columnName: "Division",
        dataField: "division",
        type: "text",
        isSorting: false,
      },
      {
        columnName: "Range",
        dataField: "ranges",
        type: "text",
        isSorting: false,
      },
      {
        columnName: "Total Sapling",
        dataField: "saplingTotalCount",
        type: "number",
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
        columnName: "Requirement",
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
        columnName: "Planting Schedule ",
        dataField: "formattedStartDate",
        type: "text",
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
        columnName: "District",
        dataField: "district",
        type: "text",
        isSorting: false,
      },
      {
        columnName: "Circle",
        dataField: "circle",
        type: "text",
        isSorting: false,
      },
      {
        columnName: "Division",
        dataField: "division",
        type: "text",
        isSorting: false,
      },
      {
        columnName: "Range",
        dataField: "ranges",
        type: "text",
        isSorting: false,
      },
      {
        columnName: "Total Sapling",
        dataField: "saplingTotalCount",
        type: "number",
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

  onSelectYear(selectedYear: any) {
    // Update the form control value
    this.queryOptionsForm.get('financialYear')?.setValue(selectedYear.value);
    // Now call the function to load table data with the updated queryOptions
    this.loadTableData(true);
  }

  loadTableData(event = false) {
    this.queryOptions.limit = this.limit;
    this.queryOptions.index = this.index;
    this.queryOptions.roleId = this.tabRoleId;
    this.queryOptions.searchBy = this.searchBy;
    this.queryOptions.district = this.districtFilter;
    this.queryOptions.circle = this.circleFilter;
    this.queryOptions.division = this.divisionFilter;
    this.queryOptions.ranges = this.rangeFilter;
    this.queryOptions.filters[0].fieldValue = this.executedStatus;
    this.queryOptions.filters[2].fieldValue = this.autoApprove;
    this.queryOptions.financialYear = this.queryOptionsForm?.value?.financialYear;

    this.loading = true;
    this.saplingService.getSaplingRequestTableData(this.queryOptions).subscribe(
      (response: any) => {
        this.loading = false;
        if (response && response.saplingRequestsList) {

          this.dataList = response.saplingRequestsList.map((item: any) => {
            const eventStartDate = new Date(item.eventStartDate);
            const formattedStartDate = eventStartDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
            return { ...item, isChecked: false, formattedStartDate, approvedByAndRole: `${item["adminFirstName"]} ${item["adminLastName"]} - ${item["role"]}` };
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
        } else {
          console.error("Invalid response format");
        }
      },
      (error: any) => {
        this.loading = false;
        console.error("Error fetching saplingRequest table list:", error);
      }
    );
  }

  onExportFile() {
    if (this.isExport) {
      this.queryOptions.limit = this.total;
      this.queryOptions.index = this.index;
      this.queryOptions.roleId = this.tabRoleId;
      this.queryOptions.searchBy = this.searchBy;
      this.queryOptions.district = this.districtFilter;
      this.queryOptions.circle = this.circleFilter;
      this.queryOptions.division = this.divisionFilter;
      this.queryOptions.ranges = this.rangeFilter;
      this.queryOptions.filters[0].fieldValue = this.executedStatus;
      this.queryOptions.filters[2].fieldValue = this.autoApprove;

      this.loading = true;
      this.saplingService.getSaplingRequestExport(this.queryOptions).subscribe(
        (response: any) => {
          this.loading = false;
          if (response && response.bufferData.data) {
            this.saveExcelFile(response.bufferData.data, response.fileName); // Call saveExcelFile method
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

  districtListSapling() {
    this.districtList = [];
    this.loading = true;
    this.masterDataService.getDistrictDetail().subscribe(
      (response: any) => {
        this.loading = false;
        const distList = response.districtList;
        const districtList = distList.map((r: any) => ({ key: r.district, value: r.district }));
        this.districtList = districtList;
      },
      (error) => {
        console.error(error);
      }
    )
  }
  districtFilterChange(event: any) {
    this.districtFilter = event.value;
    this.circleFilter = "";
    this.divisionFilter = "";
    this.rangeFilter = "";
    if (event.value !== null) {
      this.districts = { district: event.value };
    }
    this.getCircleListByDistrict(event.value);
  }

  getCircleListByDistrict(district: any) {
    this.loading = true;
    return new Promise<void>(resolve => {
      this.masterDataService.getCircleListByDistrictNursery(district).subscribe(
        (response: any) => {
          this.loading = false;
          const demoCircleList = response.circleList.map((item: any) => ({
            key: item.circle,
            value: item.circle,
          }));
          this.filterCircleList = demoCircleList;
          this.cdr.detectChanges();
          resolve();
        },
        (error) => {
          console.error(error);
        }
      )
    })
  }

  setDivisionList(event: any) {
    this.loading = true;
    this.circleFilter = event.value;
    this.divisionFilter = "";
    this.rangeFilter = "";
    return new Promise<void>(resolve => {
      this.masterDataService
        .getDivisionListByCircle(this.districtFilter, this.circleFilter)
        .subscribe((data1: any) => {
          this.loading = false;
          const divisionalList = data1.divisionList.map((item: any) => ({
            key: item.division,
            value: item.division,
          }));
          this.filterDivisionList = divisionalList;
          this.cdr.detectChanges();
          resolve();
        }, (error) => {
          console.error(error);
        }
        );
    })
  }

  setRangeList(event: any) {
    this.loading = true;
    this.divisionFilter = event.value;
    this.rangeFilter = "";
    return new Promise<void>(resolve => {
      this.masterDataService
        .getRangeListByDivision(this.districtFilter, this.divisionFilter)
        .subscribe((data2: any) => {
          this.loading = false;
          const rangeList = data2.rangeList.map((item: any) => ({
            key: item.range,
            value: item.range,
          }));
          this.filterRangeList = rangeList;
          this.cdr.detectChanges();
          resolve();
        }, (error) => {
          console.error(error);
        }
        );
    })

  }

  onSelecCircleFilter(circle: any) {
    this.circleFilter = circle.valuekey;
    this.divisionFilter = "";
    this.rangeFilter = "";
    this.setDivisionList(circle.valuekey);
  }

  onSelectDivisionFilter(division: any) {
    this.divisionFilter = division.valuekey;
    this.rangeFilter = "";
    this.setRangeList(division.valuekey);
  }

  onSelectRangeFilter(event: any) {
    this.rangeFilter = event.value;
  }

  filterIcon(event: any) {
    if (!this.isSlideOverOpen) {
      this.isSlideOverOpen = true;
    }
  }


  onSubmit() {
    this.isFilterEdit = true;
    this.isSlideOverOpen = false;
    this.tempData = [];
    const data = {
      district: this.districtFilter,
      circle: this.circleFilter,
      division: this.divisionFilter,
      range: this.rangeFilter
    }
    this.tempData.push(data);
    this.loadTableData();
  }

  clearFilterValues() {
    if (this.roleId == 3) {
      this.districtFilter = "";
    }
    this.circleFilter = "";
    this.divisionFilter = "";
    this.rangeFilter = "";
    this.filterCircleList = [];
    this.filterDivisionList = [];
    this.filterRangeList = [];
  }

  async clearFilter(event: any) {
    this.tempData = [];
    this.isFilterEdit = false;
    // this.isSlideOverOpen = false;
    this.clearFilterValues();
    this.resetQueryParams(this.roleId);
    if (this.roleId !== 3) {
      this.getCircleListByDistrict(event);
    }
    await this.loadTableData();
  }

  tableOnSearch(event: any) {
    this.searchBy = event.target.value;
    this.loadTableData();
  }

  openDetailedView(event: any) {
    const saplingId = event?.saplingRequestId; // Using optional chaining in case event is undefined
    if (saplingId) {
      this.saplingService.setSaplingId(saplingId);
      this.saplingService.setTabName(this.tabName);
      // this.saplingService.setSaplingId({id :saplingId,tabName:event.name});

      this.router.navigate(["/layout/saplingDetail"]);
    } else {
      console.error("saplingId not found in event:", event);
    }
  }

  getAdminDetails() {
    this.loading = true;
    return new Promise<void>((resolve, reject) => {
      this.adminService.getDFODetails(this.adminId).subscribe((response: any) => {
        this.loading = false;
        this.adminData.push(response.adminsDetail);
        if (Array.isArray(this.adminData)) {
          const admin = this.adminData[0];
          this.districtList = [{
            key: admin.workLocationDistrict,
            value: admin.workLocationDistrict
          }];
          this.districtFilter = admin.workLocationDistrict;
          this.getCircleListByDistrict(this.districtFilter);
          resolve();
        } else {
          reject(); // Reject if adminData is not an array
        }
      }, error => {
        reject(error); // Reject with the error if there is one
      });
    });
  }

  // Edit and Delete button click event function
  iconClickView(event: any) {
    if (event.type === "edit") {
    } else {
    }
  }
  closeSlideOver(event: any) {
    this.isSlideOverOpen = false;
    if (!this.isFilterEdit) {
      this.resetQueryParams(this.roleId);
    }
    if (this.tempData && this.tempData.length > 0) {
      this.checkData(event);
    } else {
      this.resetQueryParams(this.roleId);
    }
  }

  checkData(event: any) {
    // this.getCircleListByDistrict(this.districtFilter);
    // this.setDivisionList(this.circleFilter);
    // this.setRangeList(this.divisionFilter);
  }

  @HostListener("window:resize", ["$event"])
  onResize(event: any) {
    this.adjustSlideOverWidth(window.innerWidth);
  }

  adjustSlideOverWidth(windowWidth: number) {
    if (windowWidth >= 1200) {
      this.slideOverWidth = "25%";
    } else if (windowWidth >= 992) {
      this.slideOverWidth = "35%";
    } else if (windowWidth >= 768) {
      this.slideOverWidth = "45%";
    } else {
      this.slideOverWidth = "50%";
    }
  }

  resetQueryParams(roleId: number) {
    switch (roleId) {
      case 3:
        this.limit = 10;
        this.index = 0;
        this.searchBy = "";
        this.districtFilter = "";
        this.circleFilter = "";
        this.divisionFilter = "";
        this.rangeFilter = "";
        break;
      case 1:
        this.limit = 10;
        this.index = 0;
        this.searchBy = "";
        this.circleFilter = "";
        this.divisionFilter = "";
        this.rangeFilter = "";
        break;
      default:
        break;
    }
  }

  tabChange(event: any) {
    this.tabName = event.name;
    switch (event.name) {
      case "RO Request":
        this.executedStatus = "Pending";
        this.index = 0;
        this.limit = 10;
        this.tabRoleId = 2;
        this.autoApprove = false;
        this.searchBy = "";
        if (this.roleId == 3) {
          this.districtFilter = "";
          this.circleFilter = "";
          this.divisionFilter = "";
          this.rangeFilter = "";
        }
        this.columnlist = this.getDefaultColumnList(); // column list for 'Request' tab
        this.loadTableData();
        this.isSlideOverOpen = false;
        this.cdr.detectChanges();

        break;
      case "DFO Request":
        this.executedStatus = "Pending";
        this.index = 0;
        this.limit = 10;
        this.tabRoleId = 1;
        this.autoApprove = false;
        this.searchBy = "";
        if (this.roleId == 3) {
          this.districtFilter = "";
          this.circleFilter = "";
          this.divisionFilter = "";
          this.rangeFilter = "";
        }
        this.columnlist = this.getDefaultColumnListDFO(); // column list for 'Request' tab
        this.loadTableData();
        this.isSlideOverOpen = false;
        this.cdr.detectChanges();

        break;
      case "Transfer to RO":
        this.executedStatus = "Transferred to RO";
        this.index = 0;
        this.limit = 10;
        this.tabRoleId = 0;
        this.autoApprove = false;
        this.searchBy = "";
        if (this.roleId == 3) {
          this.districtFilter = "";
          this.circleFilter = "";
          this.divisionFilter = "";
          this.rangeFilter = "";
        }
        this.columnlist = this.getDefaultColumn(); // column list for 'Transfer to Ro' tab
        this.loadTableData();
        this.isSlideOverOpen = false;
        this.cdr.detectChanges();

        break;
      case "Approved":
        this.executedStatus = "Approved";
        this.index = 0;
        this.limit = 10;
        this.tabRoleId = 0;
        this.autoApprove = false;
        this.searchBy = "";
        if (this.roleId == 3) {
          this.districtFilter = "";
          this.circleFilter = "";
          this.divisionFilter = "";
          this.rangeFilter = "";
        }
        this.columnlist = this.getApprovedColumnList(); //column list for 'Approved' tab
        this.loadTableData();
        this.isSlideOverOpen = false;
        this.cdr.detectChanges();

        break;
      case "Rejected":
        this.executedStatus = "Rejected";
        this.index = 0;
        this.limit = 10;
        this.tabRoleId = 0;
        this.autoApprove = false;
        this.searchBy = "";
        if (this.roleId == 3) {
          this.districtFilter = "";
          this.circleFilter = "";
          this.divisionFilter = "";
          this.rangeFilter = "";
        }
        this.columnlist = this.getRejectedColumnList(); //column list for 'Rejected' tab
        this.loadTableData();
        this.isSlideOverOpen = false;
        this.cdr.detectChanges();

        break;
      case "Auto Approved":
        this.executedStatus = "Approved";
        this.index = 0;
        this.index = 0;
        this.limit = 10;
        this.tabRoleId = 0;
        this.autoApprove = true;
        this.searchBy = "";
        if (this.roleId == 3) {
          this.districtFilter = "";
          this.circleFilter = "";
          this.divisionFilter = "";
          this.rangeFilter = "";
        }
        this.columnlist = this.getDefaultColumn(); // column list for 'Auto Approved' tab
        this.loadTableData();
        this.isSlideOverOpen = false;
        this.cdr.detectChanges();
        break;
      default:
        break;
    }
  }

  // handleRowCheckboxChange(selectedRowIds: any[], checked: boolean): void {
  //   const updatedSelectedRowIds: number[] = []; // Temporary array to store updated row IDs

  //   // Convert all row IDs to numbers
  //   selectedRowIds.forEach(rowId => {
  //     const numericRowId = Number(rowId);
  //     if (!isNaN(numericRowId)) { // Ensure it's a valid number
  //       updatedSelectedRowIds.push(numericRowId);
  //     }
  //   });

  //   // Perform operations on updatedSelectedRowIds array
  //   updatedSelectedRowIds.forEach(rowId => {
  //     if (checked) {
  //       if (!this.selectedRowIds.includes(rowId)) {
  //         this.selectedRowIds.push(rowId);
  //       }
  //     } else {
  //       const index = this.selectedRowIds.indexOf(rowId);
  //       if (index !== -1) {
  //         this.selectedRowIds.splice(index, 1);
  //       }
  //     }
  //   });

  //   if (selectedRowIds.length === 0) {
  //     this.selectedRowIds = [];
  //   }
  //   this.updateSelectedCount();
  // }

  onSelectAllItem(isChecked: any) {
    if (isChecked) {
      // Add all IDs to selectedRowIds
      this.selectedRowIds = this.dataList.map(item => item.saplingRequestId);
    } else {
      // Clear selectedRowIds
      this.selectedRowIds = [];
    }

    this.dataList = this.dataList.map((item) => {
      item.isChecked = isChecked;
      return item;
    })
    this.updateSelectedCount();
  }

  onSelectItem(selectedItem: any) {
    this.dataList = this.dataList.map(item => {
      if (item.saplingRequestId === selectedItem.saplingRequestId) {
        item.isChecked = selectedItem.isChecked;
        if (item.isChecked) {
          // Add to selectedRowIds if checked
          if (!this.selectedRowIds.includes(item.saplingRequestId)) {
            this.selectedRowIds.push(item.saplingRequestId);
          }
        } else {
          // Remove from selectedRowIds if unchecked
          this.selectedRowIds = this.selectedRowIds.filter((id: any) => id !== item.saplingRequestId);
        }
      }
      return item;
    });
    this.updateSelectedCount();
  }

  updateSelectedCount() {
    this.selectedCount = this.dataList.filter(item => item.isChecked).length;
  }

  pageOnChange(event: any) {
    this.limit = event.listPerPage;
    this.index = (event.activePage - 1) * 10;
    this.selectedRowIds = [];
    this.selectedCount = 0;
    this.loadTableData();
  }

  onPerpagechange(event: any) {
    this.index = 0;
    this.limit = event.listPerPage;
    this.loadTableData();
  }

  clearSelectedRows() {
    this.selectedRowIds = [];
    this.selectedCount = 0;
    this.cdr.detectChanges();
  }

  approveOnClick(event: any) {
    if (event.isConfirmed) {
      const payload = {
        saplingRequestIds: this.selectedRowIds,
      };
      this.loading = true;
      this.saplingService.multiApproval(payload).subscribe((response: any) => {
        this.loading = false;
        if (response && response["error"] === false) {
          this.limit = 10;
          this.index = 0;
          this.searchBy = "";
          this.executedStatus = "Pending";

          this.loadTableData();

          this.alertService.show(
            "successNew",
            "topCenter",
            "Request Approved Successfully",
            3000
          );
        } else if (response && response["error"] === true) {
          this.alertService.show(
            "dangerNew",
            "topCenter",
            "Failed to Approve Request. Try again.",
            3000
          );
        }
      }); (error: any) => {
        console.error("Error request approve:", error);
        this.alertService.show(
          "dangerNew",
          "topCenter",
          "Failed to Approve Request. Try again.",
          3000
        );
        this.loading = false;
      }

    }
    this.clearSelectedRows();
    this.cdr.detectChanges();
  }

  rejectOnClick(event: any) {
    if (event.isConfirmed) {
      const payload = {
        saplingRequestIds: this.selectedRowIds,
        rejectedResaon: event.reason,
      };
      this.saplingService.multiReject(payload).subscribe((response: any) => {
        this.loading = false;
        if (response && response["error"] === false) {
          this.limit = 10;
          this.index = 0;
          this.searchBy = "";
          this.executedStatus = "Pending";

          this.loadTableData();

          this.alertService.show(
            "successNew",
            "topCenter",
            "Request Rejected Successfully",
            3000
          );
        } else if (response && response["error"] === true) {
          this.alertService.show(
            "dangerNew",
            "topCenter",
            "Failed to Reject Request. Try again.",
            3000
          );
        }
      }); (error: any) => {
        console.error("Error Reject Request:", error);
        this.alertService.show(
          "dangerNew",
          "topCenter",
          "Failed to Reject Request. Try again.",
          3000
        );
        this.loading = false;
      }
    }
    this.clearSelectedRows();
    this.cdr.detectChanges();
  }

  tranferToROClick(event: any) {
    if (event.isConfirmed) {
      const payload = {
        saplingRequestIds: this.selectedRowIds,
      };
      this.saplingService
        .multiTransfertoRO(payload)
        .subscribe((response: any) => {
          this.loading = false;
          if (response && response["error"] === false) {
            this.limit = 10;
            this.index = 0;
            this.searchBy = "";
            this.executedStatus = "Pending";

            this.loadTableData();

            this.alertService.show(
              "successNew",
              "topCenter",
              "Request Transfered Successfully",
              3000
            );
          } else if (response && response["error"] === true) {
            this.alertService.show(
              "dangerNew",
              "topCenter",
              "Failed to Transfer Request. Try again.",
              3000
            );
          }
        }); (error: any) => {
          console.error("Error Transfer Request:", error);
          this.alertService.show(
            "dangerNew",
            "topCenter",
            "Failed to Transfer Request. Try again.",
            3000
          );
          this.loading = false;
        }
    }
    this.clearSelectedRows();
    this.cdr.detectChanges();
  }

  cancelOnClick(event: any) {
    this.clearSelectedRows();
    this.index = 0;
    this.searchBy = "";
    this.executedStatus = "Pending";
    this.autoApprove = false;
    this.loadTableData();
  }
}
