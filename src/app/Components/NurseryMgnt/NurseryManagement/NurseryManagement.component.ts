import { ChangeDetectorRef, Component, HostListener, OnDestroy, OnInit } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { ApiService } from "@app/api.service";
import {
  FormBuilder,
  FormGroup,
  ValidationErrors,
  Validators,
} from "@angular/forms";
import { Router } from "@angular/router";
import { AuthService } from "@app/Services/Common/auth.service";
import { CommonService } from "@app/Services/Common/common.service";
import { QueryParam } from "@app/Interface/QueryParams/query-param";
import { NurseryService } from "@app/Services/NurseryMgnt/nursery.service";
import { AlertService } from "@app/Services/Common/alert.service";
import { ValidateService } from "@app/Services/Common/validate.service";
import { UserService } from "@app/Services/UsersMgnt/User/user.service";
import { RoService } from "@app/Services/UsersMgnt/RangeOfficer/ro.service";
import { MasterDataApiService } from "@app/Services/Common/MasterDataApi/master-data-api.service";
import { environment } from "environments/environment";
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { district } from "@app/Interface/Ro/district";

interface CircleItem {
  key: string;
  value: string;
}

@Component({
  selector: "nursery-management-component, NurseryManagementComponent",
  templateUrl: "./NurseryManagement.component.html",
  styleUrls: ["./NurseryManagement.component.css"],
})
export class NurseryManagementComponent implements OnInit, OnDestroy {
  isSlideOverVisible = false;
  adminData: any[] = [];
  roleHide: boolean = false;
  isSlideOverOpen: boolean = false;
  nurseryForm!: FormGroup;
  dataList: any[] = [];
  editID: any;
  getIndex: number = 0;
  rangeofficerID: number = 0;
  editSenario: boolean = false;
  searchValue = "";
  loading: boolean = false;
  saplingDataList: any[] = [];
  adminID: number = 0;
  selectedSapling: any;
  nurserySaplingDataList: any[] = [];
  quantity: number | null = null;
  submitted: boolean = false;
  editSapling: boolean = false;
  checklatLng: boolean = true;
  limit = 10;
  pageList = [10, 25, 50, 75, 100];
  total = 0;
  slideOverWidth: string = '25%';
  circleList: CircleItem[] = [];
  districtFilterList: CircleItem[] = [];
  divisionList: CircleItem[] = [];
  districts: district | null = null;
  districtList: any[] = [];
  rangeList: CircleItem[] = [];
  filterCircleList: CircleItem[] = [];
  filterDivisionList: CircleItem[] = [];
  filterRangeList: CircleItem[] = [];
  circleFilter: string = '';
  divisionFilter: string = '';
  rangeFilter: string = '';
  districtFilter: string = '';
  rangeOfficerList: any[] = [];
  isInputValid: boolean = false;
  tempRangeOfficer: any[] = [];
  tempData: any[] = [];
  isExport: boolean = true;

  constructor(
    private http: HttpClient,
    private apiService: ApiService,
    private cdr: ChangeDetectorRef,
    private route: Router,
    private fb: FormBuilder,
    private nurseryService: NurseryService,
    private authservice: AuthService,
    private commonService: CommonService,
    private alertService: AlertService,
    private validService: ValidateService,
    private userService: UserService,
    private roService: RoService,
    private masterService: MasterDataApiService,
  ) { }

  // Sapling Table column List

  saplingList = [
    {
      columnName: "Name",
      dataField: "saplingName",
      subStatus: "avatar",
      subImageDataField: "saplingImage",
      cellClassKey: "cellClass",
      subImagePosition: "right",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Saplings Quantity",
      dataField: "totalQuantity",
      type: "number",
      isSorting: false,
    },
    {
      type: "multiActionEdit",
      columnName: "Action",
      dataField: "multiIcon",
      isSorting: true,
      isAction: true,
      subStatus: "icon",
    },
  ];

  // Table column Array

  columnList = [
    {
      columnName: "Name",
      dataField: "nurseryName",
      type: "headerText",
      subText: {
        type: "subText",
        subDataField: "subText",
        rowCellClass: "text-gray-400 text-xs",
      },
      isSorting: false,
    },
    {
      columnName: "Owner",
      dataField: "owner",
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
      dataField: "area",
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
      columnName: "Total Sapling",
      dataField: "totalSapling",
      type: "number",
      isSorting: false,
    },
    {
      type: "badge",
      columnName: "Status",
      dataField: "isActive",
      columnIcon: "",
      isSorting: true,
      isAction: true,
    }
  ];

  saplingPayload: QueryParam = {
    index: 0,
    limit: 1000,
    orderByTable: "saplings",
    orderByField: "saplingName",
    sort: "asc",
    aggregator: "and",
    filters: [
      {
        tableName: "saplings",
        fieldName: "isActive",
        operator: "=",
        fieldValue: true,
      },
    ],
  };
  roleID: number = 0;
  // ngOnInit Function call

  async ngOnInit() {
    this.roleID = this.authservice.getAdminRoleID();
    this.adminID = await this.authservice.getAdminId()
    this.InicialForm();
    this.checkRole();
    if (this.roleID !== 3) {
      this.getCircleListByDistrict(this.districtFilter);
    }
    await this.InicialsetValue();
  }

  // Inicial form

  InicialForm() {
    this.nurseryForm = this.fb.group({
      nurseryName: ["", Validators.required],
      isActive: [true],
      owner: ["", Validators.required],
      mobileNumber: [
        "",
        Validators.compose([
          this.validService.indianMobileValidator(),
          Validators.required,
        ]),
      ],
      email: ["", Validators.compose([Validators.email, Validators.required])],
      district: [""],
      division: ["", Validators.required],
      circle: ["", Validators.required],
      range: ["", Validators.required],
      latLng: ["", Validators.required],
      addressLine1: [""],
      rangeOfficer: ["", Validators.required],
      updated_by: [this.adminID],
    });
    this.nurseryForm.markAsPristine();
    this.nurseryForm.markAsUntouched();
  }

  //set values in the circle & division
  InicialsetValue() {
    return new Promise<void>((resolve, reject) => {
      let roleID = this.authservice.getAdminRoleID();
      this.isExport = roleID !== 3;
      this.loading = true;
      if (roleID != 3) {
        this.circleList = [];
        this.divisionList = [];
        this.rangeList = [];
        this.adminID = this.authservice.getAdminId();
        this.userService.UserRODFODetils(this.adminID).subscribe(
          (response: any) => {
            this.loading = false;
            this.adminData.push(response.adminsDetail);
            if (Array.isArray(this.adminData)) {
              const admin = this.adminData[0];
              // this.circleList = [{
              //   key: admin.workLocationCircle,
              //   value: admin.workLocationCircle
              // }];
              // this.filterCircleList = [{
              //   key: admin.workLocationCircle,
              //   value: admin.workLocationCircle
              // }]
              // this.divisionList = [{
              //   key: admin.workLocationDistrict,
              //   value: admin.workLocationDistrict
              // }];
              // this.filterDivisionList = [{
              //   key: admin.workLocationDistrict,
              //   value: admin.workLocationDistrict
              // }]
              this.districtList = [{
                key: admin.workLocationDistrict,
                value: admin.workLocationDistrict
              }]
              this.districtFilter = admin.workLocationDistrict;
              // this.circleFilter = admin.workLocationCircle;
              // this.divisionFilter = admin.workLocationDistrict;
              this.getNurseryList(this.getIndex, this.limit, this.searchValue, admin.workLocationDistrict, admin.workLocationCircle, admin.division, "");

              resolve();
            }
            else {
              reject();
            }
          },
          (error) => {
            reject();
            console.error(error, 'details page error');
          }
        );
      } else {
        this.districtListNursery();
        this.getCircleList();
        this.getNurseryList(this.getIndex, this.limit, this.searchValue, "", "", "", "");
        resolve();
      }
    });
  }

  districtListNursery() {
    this.districtList = [];
    this.loading = true;
    this.adminID = this.authservice.getAdminId();
    this.masterService.getDistrictDetail().subscribe(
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
  districtChange(event: any) {
    this.nurseryForm.patchValue({
      circle: '',
      division: '',
      range: ''
    });
    this.circleList = [];
    this.divisionList = [];
    this.rangeList = [];
    this.getCircleListByDistrict(event.value);
  }
  getCircleList() {
    this.filterCircleList = [];
    this.masterService.getCircleList().subscribe((data: any) => {
      const circleList = data.circleList.map((item: any) => ({
        key: item.circle,
        value: item.circle,
      }));
      this.filterCircleList = circleList;
    })
  }

  // getRangeData(division: any) {
  //   this.rangeList = [];
  //   this.filterRangeList = [];
  //   this.loading = true;
  //   this.roService.divisionbyRange(division).subscribe(
  //     (response) => {
  //       this.loading = false;
  //       const demoRange = response.rangeList;
  //       const rangeList = demoRange.map((r: any) => ({ key: r.range, value: r.range }));
  //       this.rangeList = rangeList;
  //       this.filterRangeList = rangeList;
  //     },
  //     (error) => {
  //       console.error(error);
  //     }
  //   )
  // }

  getCircleListByDistrict(district: any) {
    this.loading = true;
    return new Promise<void>(resolve => {
      this.masterService.getCircleListByDistrictNursery(district).subscribe(
        (response: any) => {
          this.loading = false;
          const demoCircleList = response.circleList;
          this.circleList = demoCircleList;
          this.cdr.detectChanges();
          resolve();
        },
        (error) => {
          console.error(error);
        }
      )
    })
  }

  onCircleSelectionChange(event: any) {
    this.nurseryForm.patchValue({
      division: '',
      range: ''
    });
    this.divisionList = [];
    this.rangeList = [];
    this.divisionListSet(event.value); // Fetch divisions based on selected circle
  }


  divisionListSet(circle: any) {
    this.loading = true;
    return new Promise<void>(resolve => {
      this.masterService.getDivisionListByCircle(this.districtFilter, circle).subscribe(
        (response: any) => {
          this.loading = false;
          this.divisionList = response.divisionList.map((division: any) => ({
            key: division.division,
            value: division.division
          }));
          this.cdr.detectChanges();
          resolve();
        },
        (error) => {
          console.error(error); // Handle error
        }
      );
    })
  }
  divisionChange(event: any) {
    this.nurseryForm.patchValue({
      range: ''
    });
    this.rangeList = [];
    this.getRangeData(event.value); // Fetch range data based on selected division
  }


  getRangeData(division: any) {
    this.loading = true;
    return new Promise<void>(resolve => {
      this.roService.divisionbyRange(this.districtFilter, division).subscribe(
        (response) => {
          this.loading = false;
          const demoRange = response.rangeList;
          const rangeList = demoRange.map((r: any) => ({ key: r.range, value: r.range }));
          this.rangeList = rangeList;
          this.cdr.detectChanges();
          resolve();
        },
        (error) => {
          console.error(error);
        }
      )
    })
  }

  rangeChange(event: any) {
    this.nurseryForm.get('range')?.setValue(event.value);
    this.getRangeOfficer();
  }
  // check & change role by ID

  checkRole() {
    let roleID = this.authservice.getAdminRoleID();
    if (roleID === 3) {
      this.roleHide = true;
      this.columnList = this.columnList.filter(column => column.type !== "multiActionIcon");
    } else {
      this.roleHide = false;
      this.columnList.push({
        type: "multiActionIcon",
        columnName: "Action",
        dataField: "multiIcon",
        isSorting: true,
        isAction: true,
        subStatus: "icon",
      } as any);
    }
  }

  transformArrayToObjects(arr: string[]): { key: string; value: string }[] {
    return arr.map((item, index) => ({
      key: (index + 1).toString(),
      value: item,
    }));
  }
  FilterIcon(event: any) {
    if (!this.isSlideOverOpen) {
      this.isSlideOverOpen = !this.isSlideOverOpen;
    }
  }

  async closeSlide() {
    this.isSlideOverOpen = false;
    if (this.tempData && this.tempData.length > 0) {
      this.checkData();
    } else {
      this.clearFilter();
      this.InicialsetValue();
    }
    // await this.InicialsetValue();
  }

  // circlebydivision(event: any) {
  //   this.filterDivisionList = [];
  //   this.masterService.getDivisionListByCircle(event).subscribe(
  //     (response: any) => {
  //       this.loading = false;
  //       const division = response.divisionList?.[0]?.division;
  //       this.filterDivisionList = [
  //         {
  //           key: division,
  //           value: division,
  //         },
  //       ];
  //     },
  //     (error: any) => {
  //       console.error(error);

  //     }
  //   )
  // }

  async onFilterSubmit() {
    this.tempData = [];
    const data = {
      district: this.districtFilter,
      circle: this.circleFilter,
      division: this.divisionFilter,
      range: this.rangeFilter
    }
    this.tempData.push(data);
    this.isSlideOverOpen = false;
    this.getIndex = 0
    this.getNurseryList(this.getIndex, this.limit, this.searchValue, this.districtFilter, this.circleFilter, this.divisionFilter, this.rangeFilter);
  }

  clearFilter() {
    if (this.roleID == 3) {
      this.districtFilter = "";
    }
    this.circleFilter = "";
    this.divisionFilter = "";
    this.rangeFilter = "";
    this.filterCircleList = [];
    this.filterDivisionList = [];
    this.filterRangeList = [];
  }

  checkData() {
    this.getRangeData(this.divisionFilter);
  }

  async clearSlide(event: any) {
    this.tempData = [];
    // this.isSlideOverOpen = false;  //cancel and clear button fix to complete filter
    this.clearFilter();
    this.getCircleListByDistrict(event.value);
    await this.InicialsetValue();
  }

  // Get Nursery List Function

  async getNurseryList(index: number, limit: number, search: string, district: string, circle: string, division: string, range: string) {
    const payload = {
      index: index,
      limit: limit,
      orderByTable: "nurseries",
      orderByField: "nurseryId",
      sort: "desc",
      searchBy: search ? search : "",
      district: district ? district : "",
      circle: circle ? circle : "",
      division: division ? division : "",
      ranges: range ? range : "",
    };
    this.dataList = [];
    this.loading = true;
    this.nurseryService.getNurseryList(payload).subscribe(
      (totalData: any) => {
        this.dataList = totalData.nurseriesList;
        this.total = totalData.total;
        this.loading = false;
      },
      (error: any) => {
        console.error(error, "error");
        this.loading = false;
      }
    );
  }

  // queryOption=
  //Get Nursery Report Export
  downloadExcel(index: number, limit: number, search: string, district: string, circle: string, division: string, range: string) {
    const payload = {
      searchBy: search ? search : "",
      district: district ? district : "",
      circle: circle ? circle : "",
      division: division ? division : "",
      ranges: range ? range : "",
      index: index,
      limit: limit,
      orderByTable: "nurseries",
      orderByField: "nurseryId",
      sort: "desc",
    };
    this.loading = true;
    this.nurseryService.getNurseryExport(payload).subscribe((response: any) => {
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
    }, (error: any) => {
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
  saveExcelFile(bufferData: any[], fileName: string): void {
    const workbook = XLSX.read(bufferData, { type: 'array' });
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const data: Blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    saveAs(data, fileName);
  }
  onExportFile() {
    if (this.isExport) {
      const indexValue = 0;
      const limitValue = this.total;
      const searchValue = "";
      const districtValue = this.districtFilter;
      const circleValue = this.circleFilter;
      const divisionValue = this.divisionFilter;
      const rangeValue = this.rangeFilter;
      this.downloadExcel(indexValue, limitValue, searchValue, districtValue, circleValue, divisionValue, rangeValue);
    }

  }

  // Add nursery Event

  AddNurseryClick(event: any) {
    this.rangeOfficerList = [];
    this.checklatLng = true;
    this.getCircleListByDistrict(event);
    this.nurserySaplingDataList = [];
    this.isSlideOverVisible = !this.isSlideOverVisible;
    this.getSaplingList(this.saplingPayload);
  }

  // Search Event

  tableOnSearch(event: any) {
    this.searchValue = event.target.value;
    this.getNurseryList(this.getIndex, this.limit, this.searchValue, this.districtFilter, this.circleFilter, this.divisionFilter, this.rangeFilter);
  }

  // Lat and Lng Event

  latlngCheck(event: any) {
    if (event) {
      this.checklatLng = false;
    }
    else {
      this.checklatLng = true;
    }
  }

  // Edit and Delete button

  async editDeleteClick(event: any) {
    this.rangeofficerID = 0;
    // edit senario        
    if (event.type === "edit") {
      this.editSenario = true;
      this.isSlideOverVisible = true;

      if (event.data.latitude && event.data.longtitude) {
        this.checklatLng = false;
      } else {
        this.checklatLng = true;
      }

      this.rangeofficerID = event.data.rangeOfficerId;

      this.editID = Number(event.data.nurseryId);

      // Populate circle, division, and range based on existing data
      const selectedCircle = event.data.circle;
      const selectedDivision = event.data.division;
      const selectedRange = event.data.area;
      const selectDistrict = event.data.district;

      await this.getCircleListByDistrict(selectDistrict); // Ensure circle list is fetched first
      await this.divisionListSet(selectedCircle);
      await this.getRangeData(selectedDivision); // Fetch and set range data

      // Set selected values in form controls
      this.nurseryForm.get(['circle'])?.setValue(selectedCircle);
      this.nurseryForm.get(['division'])?.setValue(selectedDivision);
      this.nurseryForm.get(['range'])?.setValue(selectedRange);
      this.getRangeOfficer();
      this.mapDataEditFormat(event.data);

      const payload: QueryParam = {
        index: 0,
        limit: 10,
        orderByTable: "nurserySaplings",
        orderByField: "nurserySaplingId",
        sort: "asc",
        aggregator: "and",
        filters: [
          {
            tableName: "nurserySaplings",
            fieldName: "nurseryId",
            operator: "=",
            fieldValue: this.editID,
          },
        ],
      };
      this.nurseryService.getNurserySaplingList(payload).subscribe(
        (response: any) => {
          if (!response.error) {
            this.nurserySaplingDataList = [];
            const newdata = response.nurserySaplingsList;
            if (newdata && Array.isArray(newdata)) {
              newdata.forEach((data: any) => {
                const obj = {
                  saplingId: Number(data.saplingId),
                  saplingName: data.saplingName,
                  totalQuantity: data.totalQuantity,
                };
                this.nurserySaplingDataList.push(obj);
              });
              this.editSaplingList(this.saplingPayload);
            }
            return;
          } else {
            return;
          }
        },
        (error: any) => {
          console.error(error, "error");
        }
      );
    }

    //delete senario

    if (event.type === "delete") {

      if (event.conformation["isConfirmed"] == true) {
        const id = Number(event.data.nurseryId);
        this.nurseryService.nurseryDelete(id).subscribe(
          (response: any) => {
            if (!response.error) {
              this.loading = false;
              const messageType = "successNew"; // Example message type
              const position = "topCenter"; // Example position
              const message = "Delete nursery successfully."; // Dynamic message
              this.alertService.show(messageType, position, message, 3000);
            } else {
              const messageType = "dangerNew"; // Example message type
              const position = "topCenter"; // Example position
              const message = "Failed to delete nursery. Try again."; // Dynamic message
              this.alertService.show(messageType, position, message, 5000);
              this.loading = false;
            }
            const district = this.districtFilter;
            const circle = this.circleFilter;
            const division = this.divisionFilter;
            const range = this.rangeFilter;
            this.getNurseryList(this.getIndex, this.limit, this.searchValue, district, circle, division, range);
          },
          (error: any) => {
            const messageType = "dangerNew"; // Example message type
            const position = "topCenter"; // Example position
            const message = error?.error?.message || "Failed to delete nursery. Try again."; // Dynamic message
            this.alertService.show(messageType, position, message, 5000);
            this.loading = false;
            console.error(error, "error");
          }
        );
      }


    }
  }

  IsActiveChange(event: any) {
    this.nurseryForm.get('isActive')?.setValue(event);
  }

  // pagination function

  async pageOnChange(event: any) {
    this.getIndex = (event.activePage - 1) * event.listPerPage;
    this.limit = event.listPerPage;
    const district = this.districtFilter;
    const circle = this.circleFilter;
    const division = this.divisionFilter;
    const range = this.rangeFilter;
    this.getNurseryList(this.getIndex, this.limit, this.searchValue, district, circle, division, range);
  }

  onPerpagechange(event: any) {
    this.getIndex = 0;
    this.limit = event.listPerPage;
    const district = this.districtFilter;
    const circle = this.circleFilter;
    const division = this.divisionFilter;
    const range = this.rangeFilter;
    this.getNurseryList(this.getIndex, this.limit, this.searchValue, district, circle, division, range);
  }

  mapDataEditFormat(event: any) {
    const latlong = event.latitude + ', ' + event.longtitude;
    this.nurseryForm.get("nurseryName")?.setValue(event.nurseryName);
    this.nurseryForm.get("owner")?.setValue(event.owner);
    this.nurseryForm.get("mobileNumber")?.setValue(event.mobileNumber);
    this.nurseryForm.get("email")?.setValue(event.emailId);
    this.nurseryForm
      .get("latLng")
      ?.setValue(
        event.latitude ? event.latitude : "",
        event.longtitude ? event.longtitude : ""
      );
    this.nurseryForm.get("addressLine1")?.setValue(event.addressLine1);
    this.nurseryForm.get('range')?.setValue(event.area);
    // this.nurseryForm.get('rangeOfficer')?.setValue(event.);
    this.nurseryForm.get('isActive')?.setValue(event.isActive)
    this.nurseryForm.get('latLng')?.setValue(latlong ? latlong : "")
    return;
  }

  // Range Officer

  getRangeOfficer() {
    let payload = {
      index: 0,
      limit: 10,
      orderByTable: "officerAreas",
      orderByField: "officerAreaId",
      sort: "desc",
      aggregator: "and",
      filters: [
        {
          "tableName": "officerAreas",
          "fieldName": "division",
          "operator": "=",
          "fieldValue": this.nurseryForm.get('division')?.value
        },
        {
          "tableName": "officerAreas",
          "fieldName": "area",
          "operator": "=",
          "fieldValue": this.nurseryForm.get('range')?.value
        },
        {
          "tableName": "officerAreas",
          "fieldName": "isActive",
          "operator": "=",
          "fieldValue": true
        },
        {
          "tableName": "admins",
          "fieldName": "isActive",
          "operator": "=",
          "fieldValue": true
        },
        {
          "tableName": "admins",
          "fieldName": "isDeleted",
          "operator": "=",
          "fieldValue": false
        }
      ]
    };

    // Store current sapling data before making the API call
    const currentSaplingData = [...this.nurserySaplingDataList];

    this.rangeOfficerList = [];
    this.roService.getFieldOfficer(payload).subscribe(
      (response) => {
        const rangeofficedata = response.officerAreasList;
        
        // Check if there are already 3 range officers
        if (rangeofficedata.length >= 3) {
          this.alertService.show(
            "warningNew",
            "topCenter",
            "Maximum 3 Range Officers can be assigned to a single range.",
            3000
          );
          // Restore sapling data and return early
          this.nurserySaplingDataList = currentSaplingData;
          return;
        }

        if (this.editSenario) {
          this.tempRangeOfficer = [];
          const selectedOfficer = rangeofficedata.find((data: any) => this.rangeofficerID === data.adminId);
          const rangeofficer = `${selectedOfficer?.firstName} ${selectedOfficer?.lastName}`;
          const rangelist = rangeofficedata.map((data: any) => {
            return {
              key: Number(data.adminId),
              value: `${data.firstName} ${data.lastName}`,
            };
          });

          this.rangeOfficerList = rangelist;
          const index = this.rangeOfficerList.findIndex((data: any) => data.value === rangeofficer);
          const data = index >= 0 ? index : 0;
          const rangeofflist = [
            {
              key: this.rangeOfficerList?.[data]?.key,
              value: this.rangeOfficerList?.[data]?.value,
            },
          ];

          this.tempRangeOfficer = rangeofflist;
          this.nurseryForm.get("rangeOfficer")?.patchValue(rangeofflist?.[0]?.value);
        } else {
          const rangelist = rangeofficedata.map((data: any) => {
            return {
              key: Number(data.adminId),
              value: `${data.firstName} ${data.lastName}`,
            };
          });
          this.rangeOfficerList = rangelist;
        }
        // Restore sapling data after API call
        this.nurserySaplingDataList = currentSaplingData;
      },
      (error) => {
        console.error(error, 'error');
        // Restore sapling data even if there's an error
        this.nurserySaplingDataList = currentSaplingData;
      }
    )
  }

  // Add Nursery Function

  onSubmit() {
    this.nurseryForm.markAllAsTouched();
    this.submitted = true;
    
    // Create a copy of the sapling data without modifying the original
    const saplingDetails = this.nurserySaplingDataList.map((item: any) => ({
      saplingId: Number(item.saplingId),
      totalQuantity: item.totalQuantity
    }));

    const index = this.rangeOfficerList.findIndex((data: any) => data.value === this.nurseryForm.get('rangeOfficer')?.value);
    const data = index >= 0 ? index : 0;
    const rangeofflist = [
      {
        key: this.rangeOfficerList?.[data]?.key,
        value: this.rangeOfficerList?.[data]?.value,
      },
    ];
    this.nurseryForm.get("rangeOfficer")?.patchValue(rangeofflist?.[data]?.key);

    if (this.nurseryForm.valid) {
      let payload = this.mapDataToPostFormat(this.nurseryForm.value);
      // Update the saplingDetails in the payload
      payload.saplingDetails = saplingDetails;
      
      this.loading = true;
      this.nurseryService.addNursery(payload).subscribe(
        (response: any) => {
          if (!response.error) {
            this.loading = false;
            this.nurseryForm.reset();
            const messageType = "successNew";
            const position = "topCenter";
            const message = "New nursery added successfully.";
            this.alertService.show(messageType, position, message, 3000);
          } else {
            this.loading = false;
            const messageType = "dangerNew";
            const position = "topCenter";
            const message = "Failed to add nursery. Try again.";
            this.alertService.show(messageType, position, message, 5000);
          }
          this.isSlideOverVisible = false;
          this.cancelOnClick(response);
          const district = this.districtFilter;
          const circle = this.circleFilter;
          const division = this.divisionFilter;
          const range = this.rangeFilter;
          this.getNurseryList(this.getIndex, this.limit, this.searchValue, district, circle, division, range);
        },
        (error: any) => {
          console.error(error, "error");
          const messageType = "dangerNew";
          const position = "topCenter";
          const message = error?.error?.message || "Failed to add nursery. Try again.";
          this.alertService.show(messageType, position, message, 5000);
          this.loading = false;
        }
      );
    } else {
      this.alertService.show(
        "dangerNew",
        "topCenter",
        "Please ensure all required fields are filled in.",
        3000
      );
    }
  }

  // Function to map input data to the post method

  mapDataToPostFormat(inputData: any): any {
    const latLngParts = inputData.latLng.split(',');
    const latitude = parseFloat(latLngParts[0].trim());
    const longitude = parseFloat(latLngParts[1].trim());
    return {
      nurseryName: inputData.nurseryName || "",
      owner: inputData.owner || "",
      emailId: inputData.email || "",
      mobileNumber: Number(inputData.mobileNumber),
      addressLine1: inputData.addressLine1,
      addressLine2: inputData.addressLine2 ? inputData.addressLine1 : "",
      district: this.districtFilter,
      circle: inputData.circle,
      division: inputData.division,
      area: inputData.range,
      // latitude: latitude,
      // longtitude: longitude,
      geo: {
        "lat": latitude,
        "long": longitude
      },
      isActive: true,
      saplingDetails: this.nurserySaplingDataList,
      rangeOfficerId: inputData.rangeOfficer
    };
  }

  mapDataToEditFormat(inputData: any): any {
    const latLngParts = inputData.latLng.split(',');
    const latitude = parseFloat(latLngParts[0].trim());
    const longitude = parseFloat(latLngParts[1].trim());
    return {
      nurseryName: inputData.nurseryName || "",
      owner: inputData.owner || "",
      emailId: inputData.email || "",
      mobileNumber: Number(inputData.mobileNumber),
      addressLine1: inputData.addressLine1,
      addressLine2: inputData.addressLine2 ? inputData.addressLine1 : "",
      circle: inputData.circle,
      division: inputData.division,
      area: inputData.range,
      // latitude: latitude,
      // longtitude: longitude,
      geo: {
        "lat": latitude,
        "long": longitude
      },
      isActive: inputData.isActive,
      saplingDetails: this.nurserySaplingDataList,
      rangeOfficerId: this.tempRangeOfficer?.[0]?.key
    };
  }

  // Function to check if a control has errors
  controlHasErrors(controlName: string): boolean {
    const control = this.nurseryForm.get(controlName);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  // Function to get error message for a specific control
  getErrorMessageForControl(controlName: string): string {
    const control = this.nurseryForm.get(controlName);
    if (!control || !control.errors) {
      return "";
    }

    const errors: ValidationErrors = control.errors;

    if (errors["required"]) {
      return "This field is required.";
    }

    if (errors["email"]) {
      return "Invalid email format.";
    }

    if (errors["minlength"]) {
      return `Value must be at least ${errors["minlength"].requiredLength} characters long.`;
    }

    if (errors["maxlength"]) {
      return `Value cannot exceed ${errors["maxlength"].requiredLength} characters.`;
    }

    if (errors["pattern"]) {
      return "Invalid format.";
    }

    if (errors["indianMobile"]) {
      return "Invalid mobile number or Enter 10 digit.";
    }
    if (controlName === 'latLng') {
      return "Please enter Latitude & Longitude value.";
    }
    return "";
  }

  rangeOfficerChange(event: any) {
    this.nurseryForm.get('rangeOfficer')?.patchValue(event.value);
  }


  closeSlideover(event: any) {

    this.isSlideOverVisible = false;
  }

  // cancel button function

  cancelOnClick(event: any) {
    this.nurseryForm.reset();
    this.rangeOfficerList = [];
    this.selectedSapling = null;
    this.quantity = null;
    this.submitted = false;
    this.editSenario = false;
    this.checklatLng = true;
    this.isSlideOverVisible = false;
  }

  // get sapling function

  async getSaplingList(payload: QueryParam) {
    try {
      const response = await this.apiService.getSablingsList(payload);
      // Check if response is defined and contains saplinglist
      if (response) {
        this.saplingDataList = [];
        const sapling = response.saplingsList;
        const url = environment.imageApiUrl;
        sapling.forEach((data: any) => {
          if (data.saplingImage) {
            data.saplingImage = url + data.saplingImage;
          }
          this.saplingDataList.push(data);
        })

      } else {
        // Handle the case when response is undefined or saplinglist is not present
        console.error("Invalid response format");
      }
    } catch (error) {
      // Handle error here
      console.error("Error fetching sapling table list:", error);
    }
  }

  // edit sapling function 

  async editSaplingList(payload: QueryParam) {
    try {
      const response = await this.apiService.getSablingsList(payload);
      // Check if response is defined and contains saplinglist
      this.saplingDataList = [];
      if (response) {
        this.saplingDataList = response.saplingsList;
        this.filterSapling(this.nurserySaplingDataList);
      } else {
        // Handle the case when response is undefined or saplinglist is not present
        console.error("Invalid response format");
      }
    } catch (error) {
      // Handle error here
      console.error("Error fetching sapling table list:", error);
    }
  }

  filterSapling(selectedSaplings: any[]) {
    if (selectedSaplings && selectedSaplings.length > 0) {
      // Create a copy of the original saplingDataList with all properties
      const originalSaplingList = this.saplingDataList.map(sapling => ({
        ...sapling,
        saplingId: Number(sapling.saplingId),
        saplingName: sapling.saplingName,
        saplingImage: sapling.saplingImage
      }));
      
      // Filter out selected saplings from the dropdown list while preserving the data structure
      this.saplingDataList = originalSaplingList.filter(sapling =>
        !selectedSaplings.some(selected => selected.saplingId === sapling.saplingId)
      );
    }
  }

  // Update Nursery function

  async updateData() {
    this.submitted = true;
    if (this.nurseryForm.valid) {
      const rangeofficer = this.nurseryForm.get('rangeOfficer')?.value;
      const index = this.rangeOfficerList.findIndex((data: any) => data.value === rangeofficer);
      const data = index >= 0 ? index : 0;
      const rangeofflist = [
        {
          key: this.rangeOfficerList?.[data]?.key,
          value: this.rangeOfficerList?.[data]?.value,
        },
      ];
      this.tempRangeOfficer = rangeofflist;
      let payload = this.mapDataToEditFormat(this.nurseryForm.value);
      this.loading = true;
      this.nurseryService.nurseryUpdate(this.editID, payload).subscribe(
        (response: any) => {
          if (!response.error) {
            this.loading = false;
            const messageType = "successNew"; // Example message type
            const position = "topCenter"; // Example position
            const message = "Update nursery successfully."; // Dynamic message
            this.alertService.show(messageType, position, message, 3000);
            this.nurseryForm.reset();
          } else {
            this.loading = false;
            const messageType = "dangerNew"; // Example message type
            const position = "topCenter"; // Example position
            const message = "Failed to update nursery. Try again."; // Dynamic message
            this.alertService.show(messageType, position, message, 5000);
          }
          this.isSlideOverVisible = false;
          this.cancelOnClick(response);
          const district = this.districtFilter;
          const circle = this.circleFilter;
          const division = this.divisionFilter;
          const range = this.rangeFilter;
          this.getNurseryList(this.getIndex, this.limit, this.searchValue, district, circle, division, range);
        },
        (error: any) => {
          const messageType = "dangerNew"; // Example message type
          const position = "topCenter"; // Example position
          const message = error?.error?.message || "Failed to update nursery. Try again."; // Dynamic message
          this.alertService.show(messageType, position, message, 5000);
          console.error(error, "error");
          this.loading = false;
        }
      );
    }
  }

  // Detail view function

  detailviewOnClick(event: any) {
    const nurseryId = event.nurseryId;

    this.nurseryService.setNurseryId(nurseryId);

    this.route.navigate(["layout/nurseryDetail"]);
  }

  // Sapling name change function

  saplingNameChange(event: any) {
    if (event && event.saplingName != null) {
      this.selectedSapling = {
        saplingId: Number(event.saplingId),
        saplingName: event.saplingName,
      };
      // this.updateAddButtonState();
    }
  }

  // Quantity change function

  quantityChange(event: any) {

    // Check if the event is a KeyboardEvent
    if (!(event instanceof KeyboardEvent)) {
      const quantityValue = parseInt(event);

      // Check if the parsed value is a valid number and greater than or equal to 0
      if (!isNaN(quantityValue) && quantityValue >= 0) {
        this.quantity = quantityValue;
        this.isInputValid = false;
      } else {
        this.isInputValid = true;
      }

    }
  }

  // add Sapling function

  addSapling($event: any) {
    if (this.selectedSapling && this.quantity !== null && this.quantity >= 0) {
      // Add your logic to add the sapling and quantity to the list
      this.editSapling = false;
      const newSapling = {
        saplingId: Number(this.selectedSapling.saplingId),
        saplingName: this.selectedSapling.saplingName,
        totalQuantity: this.quantity,
      };

      this.nurserySaplingDataList.push(newSapling);
      this.filterSapling(this.nurserySaplingDataList);

      // Clear inputs after adding
      this.selectedSapling = null;
      this.quantity = null;

      // this.updateAddButtonState();
    }
  }

  isValid(): boolean {
    return (
      !!this.selectedSapling && this.quantity !== null && this.quantity >= 0 && !this.isInputValid
    );
  }

  // sapling delete function

  async deleteButtonClick(event: any) {
    this.editSapling = true;
    const { saplingId, saplingName, totalQuantity } =
      event.data;

    // Filter out the item that matches the provided saplingId, saplingName, and quantity
    const updatedList = this.nurserySaplingDataList.filter(
      (item) =>
        item.saplingId !== saplingId || item.totalQuantity !== totalQuantity
    );

    if (event && event.data) {

      this.nurserySaplingDataList = updatedList;

      this.selectedSapling = {
        saplingId: saplingId,
        saplingName: saplingName,
      };
      this.quantity = totalQuantity;
    }
  }
  async clearSapling(event: any) {
    if (event) {
      this.selectedSapling = null;
      await this.editSaplingList(this.saplingPayload);
    }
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

  circleFilterData(event: any) {
    this.circleFilter = event.value;
    this.divisionFilter = "";
    this.rangeFilter = "";
    this.filterDivisionList = [];
    this.loading = true;
    this.masterService.getDivisionListByCircle(this.districtFilter, event.value).subscribe(
      (response: any) => {
        this.loading = false;
        this.filterDivisionList = response.divisionList.map((division: any) => ({
          key: division.division,
          value: division.division
        }));
      },
      (error: any) => {
        console.error(error);
      }
    )
  }

  divisionFilterData(event: any) {
    this.divisionFilter = event.value;
    this.rangeFilter = "";
    this.filterRangeList = [];
    this.loading = true;
    this.masterService.getRangeListByDivision(this.districtFilter, event.value).subscribe(
      (response) => {
        this.loading = false;
        this.filterRangeList = response.rangeList.map((r: any) => ({
          key: r.range, value: r.range
        }));
      },
      (error) => {
        console.error(error);
      }
    )
  }

  rangeFilterData(event: any) {
    this.rangeFilter = event.value;
  }

  cancelButtonClick($event: any) {
    this.isSlideOverOpen = false;
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.adjustSlideOverWidth(window.innerWidth);
  }

  adjustSlideOverWidth(windowWidth: number) {
    if (windowWidth >= 1200) {
      this.slideOverWidth = '25%';
    } else if (windowWidth >= 992) {
      this.slideOverWidth = '35%';
    } else if (windowWidth >= 768) {
      this.slideOverWidth = '45%';
    } else {
      this.slideOverWidth = '50%';
    }
  }

  ngOnDestroy(): void {
    this.roleHide = false;
    this.clearFilter();
    this.nurseryForm.reset();
  }
}
