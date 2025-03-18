import { Component, OnInit } from "@angular/core";
import { QueryParam } from "@app/Interface/QueryParams/query-param";
import { RequestExecutedResponse } from "@app/Interface/RequestExecution/ro_dfo";
import { AuthService } from "@app/Services/Common/auth.service";
import { DashboardService } from "@app/Services/Dashboard/dashboard.service";
import { SchemeService } from "@app/Services/Schemes/scheme.service";
import { DfoService } from "@app/Services/UsersMgnt/DFO/dfo.service";
import { UserService } from "@app/Services/UsersMgnt/User/user.service";
import { FormBuilder, FormGroup } from '@angular/forms';

// Add these column definitions before the class declaration
const RO_COLUMNS = [
  {
    columnName: 'Officer Name',
    dataField: 'officerName',
    type: 'text'
  },
  {
    columnName: 'Approved',
    dataField: 'approvedCount',
    type: 'text'
  },
  {
    columnName: 'Rejected',
    dataField: 'rejectedCount',
    type: 'text'
  },
  {
    columnName: 'Pending',
    dataField: 'pendingCount',
    type: 'text'
  },
  {
    columnName: 'Direct',
    dataField: 'directCount',
    type: 'text'
  }
];

const DFO_COLUMNS = [
  {
    columnName: 'Officer Name',
    dataField: 'officerName',
    type: 'text'
  },
  {
    columnName: 'Approved',
    dataField: 'approvedCount',
    type: 'text'
  },
  {
    columnName: 'Rejected',
    dataField: 'rejectedCount',
    type: 'text'
  },
  {
    columnName: 'Pending',
    dataField: 'pendingCount',
    type: 'text'
  }
];

@Component({
  selector: "dashboard-component, DashboardComponent",
  templateUrl: './Dashboard.component.html', styleUrls: ['./Dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  dashBoardDetails: any;
  schemesList: any;
  totalUsers: any;
  totalSchemes: any;
  saplingsPlanting: any;
  ROCount: any;
  saplingsPlantingByRO: any;
  nurseryCount: any;
  requestExecutedByRO: any;
  requestExecutedByDFO: any;
  districtData: string = "";
  financialYear: string = "";
  loading: boolean = false;
  queryOptionsForm: FormGroup;
  roQueryForm: FormGroup;
  dfoQueryForm: FormGroup;
  financialYearList: any[] = [];

  // Reference the column definitions
  roColumns = RO_COLUMNS;
  dfoColumns = DFO_COLUMNS;

  constructor(
    public dashboardService: DashboardService,
    private adminService: DfoService,
    private userService: UserService,
    private schemeService: SchemeService,
    private authService: AuthService,
    private fb: FormBuilder
  ) {
    this.queryOptionsForm = this.fb.group({
      financialYear: [''] // Set default value
    });
    // Initialize form groups
    this.roQueryForm = this.fb.group({
      financialYear: [this.financialYear] // Set default value
    });

    this.dfoQueryForm = this.fb.group({
      financialYear: [this.financialYear] // Set default value
    });

    this.financialYearList = []; // Initialize financial year list
  }

  async ngOnInit() {
    try {
      // Fetch the current financial year from AuthService
      this.financialYear = this.authService.getCurrentFinancialYear();
      console.log("Current Financial Year:", this.financialYear);

      // Patch form values with the current financial year
      this.roQueryForm.patchValue({
        financialYear: this.financialYear
      }, { emitEvent: false });

      this.dfoQueryForm.patchValue({
        financialYear: this.financialYear
      }, { emitEvent: false });

      // Load financial year data from the API
      await this.loadFinancialYearData();

      // Load dashboard data
      await this.loadDashboardData();
    } catch (error) {
      console.error('Error in ngOnInit:', error);
    }
  }

  private async loadFinancialYearData() {
    try {
      // Fetch the current financial year from AuthService
      const currentFinancialYear = this.authService.getCurrentFinancialYear();
      console.log("Current Financial Year:", currentFinancialYear);

      // Fetch financial year data from the API
      const response = await this.dashboardService.getFinancialYearList(currentFinancialYear).toPromise();
      console.log("API Response:", response); // Log the API response

      // Check if the response contains the expected data
      if (response && !response.error && response.financialYearList?.financialYearList) {
        // Extract the nested financial year list from the response
        const financialYearData = response.financialYearList.financialYearList;

        // Map the financial year data to the financialYearList array
        this.financialYearList = financialYearData.map((item: any) => ({
          key: item.financial_year, // Use 'financial_year' as the key
          value: item.financial_year, // Use 'financial_year' as the value
          selected: item.financial_year === response.financialYear // Mark the current financial year as selected
        }));

        // Log the mapped financialYearList for debugging
        console.log("Mapped financialYearList:", this.financialYearList);

        // Set the current financial year (if provided by the API)
        if (response.financialYear) {
          this.financialYear = response.financialYear;
          this.roQueryForm.patchValue({ financialYear: this.financialYear });
          this.dfoQueryForm.patchValue({ financialYear: this.financialYear });
        }
      } else {
        console.error("Unexpected response format:", response);
      }
    } catch (error) {
      console.error('Error loading financial year data:', error);
    }
  }

  async onSelectYear(event: any) {
    const selectedYear = event.key;
    this.authService.storeFinancialYear(selectedYear);
    this.financialYear = selectedYear;
    this.loadDashboardData();
  }

  onSelectROYear(event: any) {
    const selectedYear = event.key;
    this.authService.storeFinancialYear(selectedYear); // Store the selected year
    this.financialYear = selectedYear; // Update the local property
    this.getRequestRO(); // Reload RO data
  }

  onSelectDFOYear(event: any) {
    const selectedYear = event.key;
    this.authService.storeFinancialYear(selectedYear); // Store the selected year
    this.financialYear = selectedYear;
    this.getRequestDFO();
  }

  private async loadDashboardData() {
    this.loading = true;
    try {
      await this.getList();
      await this.getScheme();
      await this.getSapling();
      await this.getRequestRO();
      await this.getRequestDFO();
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      this.loading = false;
    }
  }

  setDefault() {
    return new Promise<void>((resolve, reject) => {
      this.districtData = "";
      const storedFY = this.authService.getStoredFinancialYear();
      this.queryOptionsForm.patchValue({
        financialYear: storedFY
      }, { emitEvent: false });

      const roleID = this.authService.getAdminRoleID();
      const adminID = this.authService.getAdminId();
      if (roleID != 3) {
        this.adminService.getDFODetails(adminID).subscribe((data: any) => {
          this.districtData = data.adminsDetail.workLocationDistrict;
          resolve(); // Resolve when the district data is set
        }, error => {
          console.error('Error in setDefault:', error);
          reject(error); // Reject if there's an error
        });
      } else {
        resolve(); // Resolve immediately if roleID is 3
      }
    });
  }

  async getList() {

    try {

      const userData = {
        "searchBy": "",
        "circle": "",
        "division": "",
        "ranges": "",
        "index": 0,
        "limit": 1,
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
          },
          {
            "tableName": "users",
            "fieldName": "user_type_id",
            "operator": "<=",
            "fieldValue": 3
          }
        ]
      }
      this.loading = true;
      this.userService.getUsersList(userData).subscribe(
        response => {
          this.loading = false;
          // Handle successful response here
          this.totalUsers = response.total;
        },
        error => {
          this.loading = false;
          // Handle error here
          console.error(error);

        }
      );
    } catch (error) {
      this.loading = false;
      console.error('Error fetching tatal user data:', error);
    }

    try {
      const totalScheme: QueryParam = {
        "searchBy": "",
        "circle": "",
        "division": "",
        "ranges": "",
        "index": 0,
        "limit": 1,
        "orderByTable": "schemes",
        "orderByField": "scheme_id",
        "sort": "desc",
        "aggregator": "and",
        "filters": [
          {
            "tableName": "schemes",
            "fieldName": "isDeleted",
            "operator": "=",
            "fieldValue": false
          }
        ]
      }  //  get data at total 
      this.loading = true;
      this.schemeService.getSchemesTableList(totalScheme).subscribe(
        response => {
          this.loading = false;
          // Handle successful response here
          this.totalSchemes = response.total;
        },
        error => {
          this.loading = false;
          // Handle error here
          console.error(error);

        }
      )
    } catch (error) {
      this.loading = false;
      console.error('Error total schemes list:', error);
    }

    try {
      this.loading = true;
      this.dashboardService.getSaplingPlanted("user").subscribe(
        (response: any) => {
          this.loading = false;
          if (response && response.total !== undefined) {
            this.saplingsPlanting = response.total;
          } else {
            console.error('Invalid response format:', response);
            this.saplingsPlanting = 0;
          }
        },
        error => {
          this.loading = false;
          console.error('Error fetching sapling count:', error);
          this.saplingsPlanting = 0;
        }
      );
    } catch (error) {
      this.loading = false;
      console.error('Error in sapling count try-catch:', error);
      this.saplingsPlanting = 0;
    }

    try {
      const ROCount = {
        "roleTypeId": 2,
        "index": 0,
        "limit": 10,
        "searchBy": "",
        "circle": "",
        "division": "",
      }
      this.loading = true;
      this.dashboardService.getROCount(ROCount).subscribe(
        (response: any) => {
          this.loading = false;
          if (response && response.total !== undefined) {
            this.ROCount = response.total;
          } else {
            console.error('Invalid response format:', response);
            this.ROCount = 0;
          }
        },
        error => {
          this.loading = false;
          console.error('Error fetching sapling count:', error);
          this.ROCount = 0;
        }
      );
    } catch (error) {
      this.loading = false;
      console.error('Error in sapling count try-catch:', error);
      this.ROCount = 0;
    }

    try {
      const nurserylist = {
        index: 0,
        limit: 10,
        orderByTable: "nurseries",
        orderByField: "nurseryId",
        sort: "desc",
        searchBy: "",
        district: "",
        circle: "",
        division: "",
        ranges: ""
      };

      this.loading = true;
      this.dashboardService.getNurseryCount(nurserylist).subscribe(
        (response: any) => {
          this.loading = false;
          if (response && response.total !== undefined) {
            this.nurseryCount = response.total;
          } else {
            console.error('Invalid response format:', response);
            this.nurseryCount = 0;
          }
        },
        error => {
          this.loading = false;
          console.error('Error fetching sapling count:', error);
          this.nurseryCount = 0;
        }
      );
    } catch (error) {
      this.loading = false;
      console.error('Error in sapling count try-catch:', error);
      this.nurseryCount = 0;
    }

    try {
      this.loading = true;
      this.dashboardService.getSaplingPlantedByRO("ro").subscribe(
        (response: any) => {
          this.loading = false;
          if (response && response.total !== undefined) {
            this.saplingsPlantingByRO = response.total;
          } else {
            console.error('Invalid response format:', response);
            this.saplingsPlantingByRO = 0;
          }
        },
        error => {
          this.loading = false;
          console.error('Error fetching sapling count:', error);
          this.saplingsPlantingByRO = 0;
        }
      );
    } catch (error) {
      this.loading = false;
      console.error('Error in sapling count try-catch:', error);
      this.saplingsPlantingByRO = 0;
    }
  }

  async getScheme() {
    try {
      this.loading = true;
      this.dashboardService.getUpcomingschemes(this.districtData).subscribe(
        response => {
          // Handle successful response here
          this.dashBoardDetails = response;
          this.loading = false;
        },
        error => {
          // Handle error here
          console.error(error);
          this.loading = false;

        }
      )
    } catch (error) {
      this.loading = false;
      console.error('Error fetching dashboard data:', error);
    }
  }

  async getSapling() {
    try {
      this.loading = true;
      this.dashboardService.getSaplingRequest(this.districtData).subscribe(
        response => {
          // Handle successful response here
          this.schemesList = response;
          this.loading = false;
        },
        error => {
          // Handle error here
          this.loading = false;
          console.error(error);
        }
      )
    } catch (error) {
      this.loading = false;
      console.error('Error fetching schemes list:', error);
    }
  }

  async getRequestRO() {
    try {
      const currentFinancialYear = this.roQueryForm.get('financialYear')?.value;
      const requestParams = {
        roleId: 2,
        financialYear: currentFinancialYear,
      };

      this.loading = true;
      this.dashboardService.getRequestExecutedByRO(requestParams).subscribe({
        next: (response: RequestExecutedResponse) => {
          if (response && response.executedStatusList) {
            this.requestExecutedByRO = {
              total: response.executedStatusList.length,
              requestsList: response.executedStatusList
            };
          } else {
            console.error('Invalid response format:', response);
            this.requestExecutedByRO = {
              total: 0,
              requestsList: []
            };
          }
          this.loading = false;
        },
        error: (error) => {
          console.error('Error fetching RO execution data:', error);
          this.requestExecutedByRO = {
            total: 0,
            requestsList: []
          };
          this.loading = false;
        }
      });
    } catch (error) {
      this.loading = false;
      console.error('Error in getRequestRO:', error);
      this.requestExecutedByRO = {
        total: 0,
        requestsList: []
      };
    }
  }

  async getRequestDFO() {
    try {
      const currentFinancialYear = this.dfoQueryForm.get('financialYear')?.value;
      const requestParams = {
        roleId: 1,
        financialYear: currentFinancialYear,
      };
      this.loading = true;
      this.dashboardService.getRequestExecutedByDFO(requestParams).subscribe({
        next: (response: RequestExecutedResponse) => {
          if (response && response.executedStatusList) {
            this.requestExecutedByDFO = {
              total: response.executedStatusList.length,
              requestsList: response.executedStatusList
            };
          } else {
            console.error('Invalid response format:', response);
            this.requestExecutedByDFO = {
              total: 0,
              requestsList: []
            };
          }
          this.loading = false;
        },
        error: (error) => {
          console.error('Error fetching DFO execution data:', error);
          this.requestExecutedByDFO = {
            total: 0,
            requestsList: []
          };
          this.loading = false;
        }
      });
    } catch (error) {
      this.loading = false;
      console.error('Error in getRequestDFO:', error);
      this.requestExecutedByDFO = {
        total: 0,
        requestsList: []
      };
    }
  }
}


