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
      financialYear: [''] // Set default value
    });

    this.dfoQueryForm = this.fb.group({
      financialYear: [''] // Set default value
    });

    this.financialYearList = []; // Initialize financial year list
  }

  async ngOnInit() {
    try {
      await this.loadFinancialYearData(); // Load financial year data from API
      await this.loadDashboardData(); // Ensure this method is also called
    } catch (error) {
      console.error('Error in ngOnInit:', error);
    }
  }

  private async loadFinancialYearData() {
    try {
      // Fetch the current financial year from the API
      const response = await this.dashboardService.getFinancialYearList(this.financialYear).toPromise(); // Pass the current financial year      console.log("Financial Year Response:", response); // Log the response      console.log("Financial Year Response:", response); // Log the response

      this.financialYearList = response.financialYearList; // Assuming the API returns a list of financial years
      this.financialYear = response.currentFinancialYear; // Set the current financial year from the API response

      // Ensure financialYear is not empty before making the next API call
      if (!this.financialYear) {
        console.error("Current financial year is not set.");
        return; // Exit if financial year is not set
      }

      // Now use the financial year to get the financial year list
      const financialYearResponse = await this.dashboardService.getFinancialYearList(this.financialYear).toPromise();
      this.financialYearList = financialYearResponse.financialYearList; // Update the financial year list if needed

      // Update form values with the current financial year
      this.roQueryForm.patchValue({
        financialYear: this.financialYear
      }, { emitEvent: false });

      this.dfoQueryForm.patchValue({
        financialYear: this.financialYear
      }, { emitEvent: false });
    } catch (error) {
      console.error('Error loading financial year data:', error);
    }
  }

  onSelectYear(event: any) {
    const selectedYear = event.key;
    this.financialYear = selectedYear; // Update local financial year
    this.loadDashboardData(); // Reload dashboard data with new financial year
  }

  // Separate handlers for RO and DFO year selection
  onSelectROYear(event: any) {
    const selectedYear = event.key;
    this.getRequestRO();
  }

  onSelectDFOYear(event: any) {
    const selectedYear = event.key;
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


