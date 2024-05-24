import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
} from "@angular/core";

import { ApiService } from "@app/api.service";

import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from "@angular/forms";

import { AuthService } from "@app/Services/Common/auth.service";
import { Router } from "@angular/router";
import { environment } from "environments/environment";
import { AlertService } from "@app/Services/Common/alert.service";
import { QueryParam } from "@app/Interface/QueryParams/query-param";
import { createSchemes } from "@app/Interface/Schemes/createSchemes";
import { CommonService } from "@app/Services/Common/common.service";
import { ValidateService } from "@app/Services/Common/validate.service";
import { schemesSaplingsTableList } from "@app/Interface/Schemes/schemesSaplingsTableList";
import { schemesSaplingsTableListSelect } from "@app/Interface/Schemes/schemesSaplingsTableListSelect";
import { SchemeService } from "@app/Services/Schemes/scheme.service";
import { TimeFormatService } from "@app/Services/Common/time-formate.service";
import { Observable, Subscription, catchError, throwError } from "rxjs";
import { MasterDataApiService } from "@app/Services/Common/MasterDataApi/master-data-api.service";
import { DfoService } from "@app/Services/UsersMgnt/DFO/dfo.service";

@Component({
  selector: "schemes-component, SchemesComponent",
  templateUrl: "./Schemes.component.html",
  styleUrls: ["./Schemes.component.css"],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchemesComponent implements OnInit, OnDestroy {
  
  // loader
  loading: boolean = false;
  roleHide: boolean = false;
  isSlideOverOpen: boolean = false;
  // table data
  columnList = [
    {
      columnName: "Scheme Name",
      dataField: "schemeName",
      type: "headerText",
      isSorting: false,
      subText: {
        type: "subText",
        subDataField: "area",
        rowCellClass: "text-gray-400 text-xs",
      },
    },
    {
      columnName: "Scheme Start Date",
      dataField: "schemeStartDate",
      type: "date",
      isSorting: false,
    },
    {
      columnName: "Owner",
      dataField: "organizerName",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Mobile No",
      dataField: "organizerMobileNumber",
      type: "number",
      isSorting: false,
    },
    {
      columnName: "Total Sapling",
      dataField: "saplingTotalCount",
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
    },
  ];
  dataList: any;

  // Pagination
  pageList = [10, 25, 50, 75, 100];
  total: number = 0;
  validationDateRemove: boolean = false;
  validationTimeRemove: boolean = false;
  autoCompleteDataList: any[] = [];

  isSlideOverVisible: boolean = false;
  isEditScenario: boolean = false;
  isInputValid:boolean = false;
  // image handling
  isImageUpload: boolean = false;
  fileData: any = [];
  allowedTypes: any = ["image/png", "image/jpeg", "application/pdf"];
  allowedTypesImage: any = ["image/png", "image/jpeg", "image/jpg"];

  // add/edit form
  fb: FormBuilder = new FormBuilder();
  schemesForm!: FormGroup;
  imageForm!: FormGroup;

  noSaplingForm!: FormGroup;
  saplingListForm!: FormGroup;

  //for scheme sapling table
  columnList2 = [
    {
      columnName: "Name",
      dataField: "saplingName",
      subStatus: "avatar",
      subImageDataField: "imageData",
      cellClassKey: "cellClass",
      subImagePosition: "right",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Saplings Quantity",
      dataField: "saplingQuantity",
      type: "number",
      isSorting: false,
    },
    {
      type: "multiActionIconNew",
      columnName: "Action",
      dataField: "multiIcon",
      isSorting: true,
      isAction: true,
      subStatus: "icon",
    },
  ];
  circleList: any;
  divisionalList: any;
  rangeList: any;
  saplingDataList: any;
  schemesSaplingDataList: schemesSaplingsTableList[] = [];
  selectedSapling: schemesSaplingsTableListSelect | null = null;
  saplingQuantity: number | null = null;
  tempDetails:any[]=[];
  saplingEdit: boolean = false;
  saplingEditList: any = [];
  tempData:any[]=[];
  isNoSaplingNameFound: boolean = false;

  // role base view change
  adminId: number = 0;
  roleId: number = 0;
  adminData: any[] = [];
  districtList: any[] = [];
  // paginationlist
  limit: number = 10;
  index: number = 0;
  searchBy: string = "";
  districtFilter: string = "";
  circleFilter: string = "";
  divisionFilter: string = "";
  rangeFilter: string = "";

  // fliter params
  filterCircleList: any;
  filterRangeList: any;
  filterDivisionList: any;

  isFilterEdit: boolean = false;

  resetQueryParams(roleId: number) {
    switch (roleId) {
      case 3:
        this.limit = 10;
        this.index = 0;
        this.searchBy = "";
        // this.circleFilter = "";
        // this.divisionFilter = "";
        // this.rangeFilter = "";
        break;
      case 1:
        this.limit = 10;
        this.index = 0;
        this.searchBy = "";
        // this.rangeFilter = "";
        break;
      default:
        break;
    }
  }

  private schemeTableListSubscription: Subscription | undefined;

  queryOptionsSchemes: QueryParam = {
    searchBy: this.searchBy,
    district: this.districtFilter,
    circle: this.circleFilter,
    division: this.divisionFilter,
    ranges: this.rangeFilter,
    index: this.index,
    limit: this.limit,
    orderByTable: "schemes",
    orderByField: "scheme_id",
    sort: "desc",
    aggregator: "and",
    filters: [
      {
        tableName: "schemes",
        fieldName: "isDeleted",
        operator: "=",
        fieldValue: false,
      },
    ],
  };

  queryOptionsSaplings: QueryParam = {
    index: 0,
    limit: 1000,
    orderByTable: "saplings",
    orderByField: "saplingId",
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

  querySchemeSaplingList: QueryParam = {
    index: 0,
    limit: 30,
    orderByTable: "schemeSaplings",
    orderByField: "schemeId",
    sort: "asc",
    aggregator: "and",
    filters: [
      {
        tableName: "schemeSaplings",
        fieldName: "schemeId",
        operator: "=",
        fieldValue: 0,
      },
    ],
  };

  constructor(
    private route: Router,
    public apiService: ApiService,
    private alertService: AlertService,
    public authService: AuthService,
    private schemesService: SchemeService,
    private timeFormat: TimeFormatService,
    private commonService: CommonService,
    private validService: ValidateService,
    private cdr: ChangeDetectorRef,
    private validatorService: ValidateService,
    private masterDataService: MasterDataApiService,
    private adminService: DfoService
  ) {}

  ngOnInit(): void {
    // set the query param values

    this.roleId = this.authService.getAdminRoleID();
    this.adminId = this.authService.getAdminId();

    if (this.roleId != 3) {
      // this.divisionFilter = this.authService.getWorkLocationDistrict();
      this.getAdminDetails();
    }

    this.getSchemeTableData();
    this.initSchmesForm();

    this.checkRole();
    this.initSaplingListForm();
    // this.getCircleList();
  }

  getAdminDetails() {
    this.adminService.getDFODetails(this.adminId).subscribe((data: any) => {
      this.adminData.push(data.adminsDetail);
      if (Array.isArray(this.adminData)) {
        const admin = this.adminData[0];
        // this.districtList = [{
        //   key: admin.workLocationDistrict,
        //   value: admin.workLocationDistrict
        // }]
        // this.districtFilter = admin.workLocationDistrict;
      }
      // this.circleFilter = data.adminsDetail.workLocationCircle;
      // this.setDivisionList(this.circleFilter);
      // this.setRangeList(this.divisionFilter);
    });
  }
  districtChange(event: any) {
   console.info(event);
  }

  getSchemeTableData() {
    this.queryOptionsSchemes.limit = this.limit;
    this.queryOptionsSchemes.index = this.index;
    this.queryOptionsSchemes.district = this.districtFilter,
    this.queryOptionsSchemes.circle = this.circleFilter;
    this.queryOptionsSchemes.division = this.divisionFilter;
    this.queryOptionsSchemes.ranges = this.rangeFilter;
    this.queryOptionsSchemes.searchBy = this.searchBy;

    this.loading = true;

    this.schemeTableListSubscription = this.schemesService
      .getSchemesTableList(this.queryOptionsSchemes)
      .subscribe(
        (response: any) => {
          if (response && response.schemesList) {
            this.loading = false;

            this.dataList = response.schemesList;

            this.total = response.total;
            this.cdr.detectChanges();
          } else {
            this.loading = false;
            console.error("Invalid response format");
          }
        },
        (error: any) => {
          this.loading = false;
          console.error("Error fetching schemes table list:", error);
        }
      );
  }

  // check & change role by ID
  checkRole() {
    let roleID = this.authService.getAdminRoleID();
    if (roleID === 3) {
      this.roleHide = true;
      this.columnList.push({
        type: "multiActionIcon",
        columnName: "Action",
        dataField: "multiIcon",
        isSorting: true,
        isAction: true,
        subStatus: "icon",
      } as any);
    } else {
      this.roleHide = false;
      this.columnList = this.columnList.filter(
        (column) => column.type !== "Action"
      );
    }
  }

  // load the circle list
  // getCircleList() {
  //   this.masterDataService.getCircleList().subscribe((data: any) => {
  //     const circleList = data.circleList.map((item: any) => ({
  //       key: item.circle,
  //       value: item.circle,
  //     }));
  //     this.filterCircleList = circleList;
  //     this.circleFilter = this.circleFilter;

  //     this.cdr.detectChanges();
  //   });
  // }

  // create new schemes
  addScheme(payload: createSchemes) {
    this.loading = true;
    this.schemesService.createScheme(payload).subscribe(
      (response: any) => {
        this.loading = false;

        if (response && response["error"] === false) {
          this.isSlideOverVisible = false;

          this.alertService.show(
            "successNew",
            "topCenter",
            "New scheme added successfully",
            3000
          );

          this.limit = 10;
          this.index = 0;
          this.searchBy = "";
          this.getSchemeTableData();

          this.initSchmesForm();
        } else if (response && response["error"] === true) {
          this.alertService.show(
            "dangerNew",
            "topCenter",
            "Failed to add new scheme. Try again.",
            3000
          );
        }
      },
      (error: any) => {
        this.loading = false;
        console.error("Error adding scheme:", error);

        this.alertService.show(
          "dangerNew",
          "topCenter",
          "Failed to add new scheme. Try again.",
          3000
        );
      }
    );
  }
  // update schemes
  editScheme(payload: createSchemes, id: number) {
    this.loading = true;
    this.schemesService.updateScheme(payload, id).subscribe(
      (response: any) => {
        this.loading = false;
        if (response && response["error"] === false) {
          this.isSlideOverVisible = false;

          this.alertService.show(
            "successNew",
            "topCenter",
            "Scheme updated successfully",
            3000
          );

          this.limit = 10;
          this.index = 0;
          this.searchBy = "";
          this.validationDateRemove = false;
          this.validationTimeRemove = false;
          this.getSchemeTableData();
          this.initSchmesForm();
        } else if (response && response["error"] === true) {
          this.alertService.show(
            "dangerNew",
            "topCenter",
            "Failed to update scheme. Try again.",
            3000
          );
        }

        // Handle success here
      },
      (error: any) => {
        
        console.error("Error editing scheme:", error);
        
        this.alertService.show(
          "dangerNew",
          "topCenter",
          "Failed to update scheme. Try again.",
          3000
          );
        this.loading = false;
      }
    );
  }
  //get scheme details by id
  getSchemeById(id: number): Observable<any> {
    this.querySchemeSaplingList.filters[0].fieldValue = id;
    return this.schemesService.getSchemeById(id)
      .pipe(
        catchError((error) => {
          console.error("Error fetching scheme by ID:", error);
          return throwError(error);
        })
      );
  }
  // get scheme sapling details by scheme id
  getSchemeSablingList(payload: QueryParam) {
    this.loading = true;
    this.schemesService
      .getSchemesSablingList(payload)
      .pipe(
        catchError((error) => {
          console.error("Error fetching schemessAPLING table list:", error);
          return throwError(error);
        })
      )
      .subscribe(
        (response: any) => {
          this.loading = false;

          this.schemesSaplingDataList = [];
          this.assignSchemesSaplingDataList(
            this.mapToSchemesSaplingsTableList(response.schemeSaplingsList)
          );
        },
        (error) => {
          console.error("Error fetching schemessAPLING table list:", error);
        }
      );
  }
  getSaplingDropDownList(): void {
    this.schemesService.getSablingsList(this.queryOptionsSaplings).subscribe(
      (response) => {
        if (response) {
          const saplingsLisResponse = response.saplingsList.map(
            (sapling: any) => {
              return {
                ...sapling,
                saplingId: parseInt(sapling.saplingId),
              };
            }
          );

          this.saplingDataList = [];
          const saplingIdsToRemove = this.schemesSaplingDataList.map(
            (item) => item.saplingId
          );

          this.saplingDataList = saplingsLisResponse.filter(
            (sapling: any) =>
              !saplingIdsToRemove.includes(parseInt(sapling.saplingId))
          );

          this.cdr.detectChanges();
        }
      },
      (error) => {
        console.error("Error:", error);
      }
    );
  }

    initSchmesForm() {
      const currentDate = this.commonService.getCurrentDateTime(1);

      this.schemesForm = this.fb.group({
        schemeId: [0],
        schemeName: [
          "",
          [
            Validators.required,
            Validators.minLength(5),
            Validators.maxLength(350),
          ],
        ],
        attachment: [[]],
        description: ["" || null],
        venue: [
          "",
          [
            Validators.required,
            Validators.minLength(5),
            Validators.maxLength(350),
          ],
        ],
        addressLine1: ["" || null, Validators.maxLength(350)],
        // district: [this.districtFilter, ""],
        // circle: [this.circleFilter, Validators.required],
        // area: ["", Validators.required],
        // division: [this.divisionFilter, ""],
        schemeStartDate: [
          "",
          [Validators.required, this.validationDateRemove ? () => null : this.validatorService.notDayBeforeValidator()],
        ],
        // schemeEndDate: [null],
        schemeStartTime: [
          "",
          [
            Validators.required, this.validationTimeRemove ? () => null :
            this.validatorService.startTimeValidator(
              this.getSchemeStartDateValue
            ),
          ],
        ],

        schemeEndTime: [
          "",
          [
            Validators.required, this.validationTimeRemove ? () => null :
            this.validatorService.notBeforeOrEqualToCurrentTimeValidator(
              this.getSchemeStartTimeValue
            ),
          ],
        ], // Corrected typo here
        profileImage: [""],
        organizerName: ["" || null],
        organizerMobileNumber: [
          "" || null,
          [Validators.required, , this.validService.indianMobileValidator()],
        ],
        isActive: [true],
        createdBy: [this.adminId],
        updated_on: [currentDate],
        updated_by: [this.adminId],
      });
      this.updateSchemeStartDateValidator();
      this.updateSchemeTimeValidators();
      this.cdr.detectChanges();
    }

    updateSchemeStartDateValidator() {
      const schemeStartDateControl = this.schemesForm.get('schemeStartDate');
      if (schemeStartDateControl) {
        const validators = [Validators.required];
        if (!this.validationDateRemove) {
          validators.push(this.validatorService.notDayBeforeValidator());
        }
        schemeStartDateControl.setValidators(validators);
        schemeStartDateControl.updateValueAndValidity();
      }
    }
    
    // Function to update validators for schemeStartTime and schemeEndTime
    updateSchemeTimeValidators() {
      const schemeStartTimeControl = this.schemesForm.get('schemeStartTime');
      const schemeEndTimeControl = this.schemesForm.get('schemeEndTime');
      
      if (schemeStartTimeControl && schemeEndTimeControl) {
        const validatorsStartTime = [Validators.required];
        const validatorsEndTime = [Validators.required];
        
        if (!this.validationTimeRemove) {
          validatorsStartTime.push(this.validatorService.startTimeValidator(this.getSchemeStartDateValue));
          validatorsEndTime.push(this.validatorService.notBeforeOrEqualToCurrentTimeValidator(this.getSchemeStartTimeValue));
        }
        
        schemeStartTimeControl.setValidators(validatorsStartTime);
        schemeEndTimeControl.setValidators(validatorsEndTime);
        
        schemeStartTimeControl.updateValueAndValidity();
        schemeEndTimeControl.updateValueAndValidity();
      }
    }

    onValidationDateRemoveChange() {
      this.updateSchemeStartDateValidator();
      this.updateSchemeTimeValidators(); // Update validators for time fields
    }

  getSchemeStartDateValue = () =>
    this.schemesForm?.get("schemeStartDate")?.value;
  getSchemeStartTimeValue = () =>
    this.schemesForm?.get("schemeStartTime")?.value;

  initImageForm() {
    this.imageForm = this.fb.group({
      image: [""],
    });

    this.imageForm.reset();
  }
  initSaplingListForm() {
    this.saplingListForm = this.fb.group({
      schemeSaplingId: [0],
      saplingId: [0],
      saplingName: ["", this.externalValidationTrigger()],
      saplingQuantity: [
        null,
        [this.validatorService.validateQuantityGreaterThanZero()],
      ],
    });
  }

  initNosaplingform() {
    this.noSaplingForm = this.fb.group({
      error: this.fb.group({
        isedit: [false],
        schemesaplingList: [[]],
        saplingEditList: [],
        saplingForm: [],
      }),
    });

    this.noSaplingForm
      .get("error")
      ?.setValidators(this.validatorService.nosaplingvalidator());
  }

  // Function to check if a control has errors
  controlHasErrors(controlName: string): boolean {
    const control = this.schemesForm.get(controlName);
    return !!control && control.invalid && (control.touched || control.dirty);
  }
  saplingControlHasErrors(controlName: string): boolean {
    const control = this.saplingListForm.get(controlName);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  nosaplingControlHasErrors(controlName: string): boolean {
    if (!this.noSaplingForm) {
      return false;
    }
    const control = this.noSaplingForm.get(controlName);
    return !!control && control.invalid && (control.touched || control.dirty);
  }
  // Function to get error message for a specific control
  getErrorMessageForControl(controlName: string): string {
    return this.validService.getErrorMessageForControl(
      controlName,
      this.schemesForm
    );
  }
  getErrorMessageForsaplingControl(controlName: string): string {
    return this.validService.getErrorMessageForControl(
      controlName,
      this.saplingListForm
    );
  }

  getErrorMessageForsaplingTableControl(controlName: string): string {
    return this.validService.getErrorMessageForControl(
      controlName,
      this.noSaplingForm
    );
  }

  assignSchemesSaplingDataList(value: schemesSaplingsTableList[]): void {
    this.schemesSaplingDataList = value;
    this.getSaplingDropDownList();
    this.setValuesToNoSaplingform();
    this.cdr.detectChanges();
  }

  startSelectDate(event:any){

  }
  startSelectTime(event:any){
  }

  endSelectTime(event:any){
  }

  setValuesToNoSaplingform() {
    this.initNosaplingform();

    if (this.noSaplingForm && this.noSaplingForm.get("error")) {
      const errorGroup = this.noSaplingForm.get("error");

      if (errorGroup?.get("isedit")) {
        errorGroup.get("isedit")!.setValue(this.saplingEdit);
      }

      if (errorGroup?.get("schemesaplingList")) {
        errorGroup
          .get("schemesaplingList")!
          .setValue(this.schemesSaplingDataList);
      }

      if (errorGroup?.get("saplingEditList")) {
        errorGroup.get("saplingEditList")!.setValue(this.saplingEditList);
      }

      if (errorGroup?.get("saplingForm")) {
        errorGroup.get("saplingForm")!.setValue(this.saplingListForm.value);
      }
      this.noSaplingForm.markAllAsTouched();
    }
  }

  mapToSchemesSaplingsTableList(data: any[]): schemesSaplingsTableList[] {
    if (!Array.isArray(data)) {
      console.error("Data is not an array:", data);
      return [];
    }

    // Now you can safely call map on data
    return data.map((item) => ({
      saplingId: parseInt(item.saplingId),
      saplingName: item.saplingName || "",
      saplingQuantity: item.saplingQuantity || 0,
      schemeSaplingId: parseInt(item.schemeSaplingId),
    }));
  }

  addOnClick(event: any) {
    this.isImageUpload = false;
    this.validationDateRemove = false;
    this.validationTimeRemove = false;
    this.initSchmesForm();
    this.initSaplingListForm();
    this.isSlideOverVisible = !this.isSlideOverVisible;
    // this.getCircleList();
    this.initImageForm();
    this.getSaplingDropDownList();
    this.schemesSaplingDataList = [];
    this.getSaplingDropDownList();
    this.isEditScenario = false;
    this.saplingEdit = false;
  }

  openDetailedView(event: any) {
    const schemeId = event.schemeId;
    this.schemesService.storeSchemeId(schemeId);
    this.route.navigate(["layout/schemesDetail"]);
  }

  closeSlideover(event: any) {
    this.isSlideOverVisible = false;
  }

  // scheme image upload
  uploadImage(event: any) {
    const image = environment.imageApiUrl + event[0].fileName;
    const imagepath = this.commonService.removePrefix(
      image,
      environment.imageApiUrl
    );
    this.schemesForm.get("profileImage")?.setValue(event[0].fileName);
    this.imageForm.get("image")?.setValue(image);
    this.isImageUpload = true;
  }

  clearIconClick($event: Event) {
    this.isImageUpload = !this.isImageUpload;
  }

  tableOnSearch(event: any) {
    this.limit = 10;
    this.index = 0;
    this.searchBy = event.target.value;
    this.getSchemeTableData();
  }

  multiIconButtonClick(event: any) {
    this.saplingListForm.markAllAsTouched();
    const { saplingId, saplingName, saplingQuantity, schemeSaplingId } =
      event.data;
    const updatedList = this.schemesSaplingDataList.filter(
      (item) =>
        item.saplingId !== saplingId ||
        item.saplingName !== saplingName ||
        item.saplingQuantity !== saplingQuantity ||
        item.schemeSaplingId !== schemeSaplingId
    );

    if (this.saplingEditList.length === 0) {
      if (event.type === "delete") {
        if (schemeSaplingId !== 0) {
          this.loading = true;
          this.schemesService
            .deleteSchemesSapling(schemeSaplingId)
            .pipe(
              catchError((error) => {
                console.error("Error deleting scheme:", error);
                return throwError(error);
              })
            )
            .subscribe(
              (response: any) => {
                this.loading = false;
                if (response && response["error"] === false) {
                  this.alertService.show(
                    "successNew",
                    "topCenter",
                    "Scheme deleted successfully",
                    3000
                  );

                  this.querySchemeSaplingList.filters[0].fieldValue =
                    this.schemesForm.value.schemeId;
                  this.getSchemeSablingList(this.querySchemeSaplingList);
                }else{
                  this.loading = false;
                }
              },
              (error) => {
                console.error("Error deleting scheme:", error);
                this.alertService.show(
                  "dangerNew",
                  "topCenter",
                  "Failed to delete scheme sapling. Try again.",
                  3000
                );
                this.loading = false;
              }
            );
        } else {
          this.schemesSaplingDataList = updatedList;
          this.getSaplingDropDownList();

          this.cdr.detectChanges();
        }
      } else if (event.type === "edit") {
        this.initSaplingListForm();

        this.saplingEditList = {
          saplingId: saplingId,
          saplingName: saplingName,
          saplingQuantity: saplingQuantity,
          schemeSaplingId: schemeSaplingId,
        };

        if (this.saplingEditList.schemeSaplingId != 0) {
          console.error(
            this.saplingEditList.saplingId != 0,
            this.saplingEditList.schemeSaplingId,
            0
          );

          this.saplingEdit = true;
        }

        this.schemesSaplingDataList = updatedList;
        this.getSaplingDropDownList();

        this.saplingListForm.get("schemeSaplingId")?.setValue(schemeSaplingId);
        this.saplingListForm.get("saplingId")?.setValue(saplingId);
        this.saplingListForm.get("saplingName")?.setValue(saplingName);
        this.saplingListForm.get("saplingQuantity")?.setValue(saplingQuantity);

        this.setValuesToNoSaplingform();
        // this.checkNosaplingError();
        this.cdr.detectChanges();
        // } else {
        //   this.alertService.show(
        //     "warningNew",
        //     "topCenter",
        //     "At a time one sapling can be edit.",
        //     3000
        //   );
        // }
      }
    } else {
      this.alertService.show(
        "warningNew",
        "topCenter",
        "At a time one sapling can be edit.",
        3000
      );
    }
  }

  // bottom button
  cancelOnClick(event: any) {
    this.isSlideOverVisible = false;
  }

  addSchemesOnClick(data: any) {
    this.schemesForm.markAllAsTouched(); 
     if(this.isEditScenario){      
       const temp = this.tempDetails?.[0]?.startDate;       
       const tempDate = this.timeFormat.formatDate1(temp);
       const valueDate =  this.schemesForm.get('schemeStartDate')?.value;
       const tempTime = this.timeFormat.formatTime(this.tempDetails?.[0]?.startTime);
       const valueStartTime = this.schemesForm.get('schemeStartTime')?.value;
       if(tempDate === valueDate){
         this.validationDateRemove = true;
       }else{
         this.validationDateRemove = false;
         this.validationTimeRemove = false;
         this.onValidationDateRemoveChange();
         if(!this.schemesForm.valid){
           return;
         }
       }
      if(tempTime === valueStartTime){
        this.validationTimeRemove = true;
      }else{
        this.validationTimeRemove = false;
        this.onValidationDateRemoveChange();
        if(!this.schemesForm.valid){
          return;
        }
      }
     }
    if (
      this.schemesForm.valid &&
      this.schemesSaplingDataList.length >= 1 &&
      this.noSaplingForm.valid
    ) {
      const getStartDate = this.schemesForm.value["schemeStartDate"];
      const StartDate = this.timeFormat.formatDateToSubmit(getStartDate);

      this.schemesForm.controls["schemeStartDate"].setValue(StartDate);
      const getEndTime = this.schemesForm.value["schemeEndTime"];
      const getStartTime = this.schemesForm.value["schemeStartTime"];
      const endTime = this.timeFormat.convert12to24(getEndTime);
      const startTime = this.timeFormat.convert12to24(getStartTime);

      this.schemesForm.controls["schemeEndTime"].setValue(endTime);
      this.schemesForm.controls["schemeStartTime"].setValue(startTime);

      let formdata = this.schemesForm.value;
      let schemeDataWithSaplingDetails = {
        ...formdata,
        saplingDetails: this.schemesSaplingDataList.map(
          ({ saplingName, ...rest }) => rest
        ),
      };

      if (!this.isEditScenario) {
        delete schemeDataWithSaplingDetails.schemeId;
        delete schemeDataWithSaplingDetails.createdBy;

        this.addScheme(schemeDataWithSaplingDetails);

        return;
      }

      const id = schemeDataWithSaplingDetails.schemeId;

      this.editScheme(schemeDataWithSaplingDetails, id);
    } else{
      this.alertService.show(
        "dangerNew",
        "topCenter",
        "Please ensure all required fields are filled in.",
        3000
      );
    }
  }

  onDivisionSelect(event: any) {
    this.setRangeList(event.valuekey);
  }

  setRangeList(division: string) {
    this.masterDataService
      .getRangeListByDivision(division)
      .subscribe((data: any) => {
        const rangeList = data.rangeList.map((item: any) => ({
          key: item.range,
          value: item.range,
        }));
        this.rangeList = rangeList;
        this.filterRangeList = rangeList;
      });
  }
  setDivisionList(circle: string) {
    this.masterDataService
      .getDivisionListByCircle(circle)
      .subscribe((data: any) => {
        const divisionalList = data.divisionList.map((item: any) => ({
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

  pageOnChange(event: any) {
    this.limit = event.listPerPage;
    this.index = (event.activePage - 1) * 10;
    this.getSchemeTableData();
  }

  onPerpagechange(event: any) {
    this.index = 0;
    this.limit = event.listPerPage;
    this.getSchemeTableData();
  }

  async multiIconClick(event: any) {    
    this.tempDetails = [];
    const schemeId = event.data.schemeId;
    const pincode = event.data.pincode;
    if (event.type == "edit") {
      this.validationDateRemove = true;
      this.validationTimeRemove = true;
      this.initSchmesForm();
      this.initSaplingListForm();
      this.initNosaplingform();
  
      this.getSaplingDropDownList();
      this.isImageUpload = true;
  
      this.initImageForm();
  
      this.isSlideOverVisible = true;
      this.isEditScenario = true;
      this.tempDetails = [{
        startDate: event.data.schemeStartDate,
        startTime: event.data.schemeStartTime,
        endTime: event.data.schemeEndTime
      }];
      
      try {
        const scheme = await this.getSchemeById(schemeId).toPromise();
        if (scheme) {
          this.mapDataEditFormat(scheme.schemesDetail);
          // this.assignValuesToSchemeForm(scheme.schemesDetail);
        }
      } catch (error) {
        console.error('Error fetching scheme by ID:', error);
      }      
      this.querySchemeSaplingList.filters[0].fieldValue = schemeId;
      this.getSchemeSablingList(this.querySchemeSaplingList);
    } 
   else if (event.type == "delete") {
      if (event.conformation.isConfirmed == true) {
        this.isEditScenario = true;

        const queryDeleteParams = {
          updated_by: this.adminId,
          updated_on: this.commonService.getCurrentDateTime(1),
          is_deleted: true,
        };
        this.loading = true;

        this.schemesService
          .deleteSchemes(queryDeleteParams, schemeId)
          .subscribe((response: any) => {
            this.loading = false;
            if (response && response["error"] === false) {
              this.limit = 10;
              this.index = 0;
              this.searchBy = "";
              this.getSchemeTableData();

              this.alertService.show(
                "successNew",
                "topCenter",
                "Scheme deleted successfully",
                3000
              );
            } else if (response && response["error"] === true) {
              this.alertService.show(
                "dangerNew",
                "topCenter",
                "Failed to delete scheme. Try again.",
                3000
              );
            }
          });(error:any) => {
            console.error("Error deleting scheme:", error);
            this.alertService.show(
              "dangerNew",
              "topCenter",
              "Failed to delete scheme. Try again.",
              3000
            );
            this.loading = false;
          }
      }
    }
  }

  mapDataEditFormat(event: any) {    

    const currentDate = this.commonService.getCurrentDateTime(1);

    const schemeStartDate = event.schemeStartDate
      ? this.timeFormat.formatDate1(event.schemeStartDate)
      : "null";
    const schemeEndDate = event.schemeEndDate
      ? this.timeFormat.formatDate1(event.schemeEndDate)
      : null;

    const schemeStartTimeValue = event.schemeStartTime
      ? this.timeFormat.formatTime(event.schemeStartTime)
      : null;
    const schemeEndTimeValue = event.schemeEndTime
      ? this.timeFormat.formatTime(event.schemeEndTime)
      : null;

    const image = event.profileImage
      ? environment.imageApiUrl + event.profileImage
      : "";

    const img = new Image();
    img.onload = () => {
      this.imageForm.get("image")?.setValue(image);
    };
    img.onerror = () => {
      this.imageForm.get("image")?.setValue("");
      this.isImageUpload = false;
    };
    img.src = image;

    this.schemesForm.get('profileImage')?.setValue(event.profileImage || "");
    this.schemesForm.get('attachment')?.setValue(event.attachment || "");
    this.schemesForm.get("schemeId")?.setValue(parseInt(event.schemeId || ''));
    this.schemesForm.get("schemeName")?.setValue(event.schemeName || '');
    this.schemesForm.get("description")?.setValue(event.description || '');
    this.schemesForm.get("venue")?.setValue(event.venue || '');
    // this.schemesForm.get('district')?.setValue(event.district || '');
    this.schemesForm.get("addressLine1")?.setValue(event.addressLine1 || '');
    // this.schemesForm.get("area")?.setValue(event.area || '');
    // this.schemesForm.get('circle')?.setValue(event.circle || '');
    this.schemesForm.get('isActive')?.setValue(event.isActive || false)
    this.schemesForm.get('organizerName')?.setValue(event.organizerName || '')
    this.schemesForm.get('organizerMobileNumber')?.setValue(event.organizerMobileNumber || '')
    this.schemesForm.get('updated_by')?.setValue(this.adminId)
    this.schemesForm.get('createdBy')?.setValue(event.createdBy || '')
    this.schemesForm.get('schemeStartDate')?.setValue(this.timeFormat.formatDateToDisplay(schemeStartDate) || "");
    this.schemesForm.get('schemeStartTime')?.setValue(schemeStartTimeValue || "");
    this.schemesForm.get('schemeEndTime')?.setValue(schemeEndTimeValue || "");
    this.schemesForm.get('updated_on')?.setValue(currentDate || "");
    return;
  }

  ngOnDestroy() {
    this.roleHide = false;
    if (this.schemeTableListSubscription) {
      this.schemeTableListSubscription.unsubscribe();
    }
  }

  // In auto completed component sapling name notfound
  nodataFound(event: any) {
    this.isNoSaplingNameFound = event.notFound;
    if (event["notFound"] == true) {
      this.saplingListForm.controls["saplingName"].setValue("");
      this.saplingListForm.controls["saplingName"].markAsTouched();
      return;
    }
    this.saplingListForm.controls["saplingName"].setValue(event["fieldValue"]);
    this.saplingListForm.controls["saplingName"].markAsTouched();
  }

  clearSapling(event: any) {
    if (event) {
      if (this.saplingListForm.get("saplingId")?.value === 0) {
        this.saplingListForm.get("saplingName")?.setValue("");
      } else {
        this.saplingListForm.get("saplingName")?.setValue("");
      }
      this.saplingListForm.get("saplingName")?.markAsTouched();
    }
  }

  externalValidationTrigger() {
    return (control: AbstractControl): ValidationErrors | null => {
      if (this.isNoSaplingNameFound) {
        return { saplingNameNotFound: true };
      }

      return null;
    };
  }
  // For scheme sapling list
  saplingNameChange(event: any) {
    this.saplingListForm.get("saplingId")?.setValue(event.saplingId);
    this.saplingListForm.get("saplingName")?.setValue(event.saplingName);
    this.selectedSapling = {
      saplingId: event.saplingId,
      saplingName: event.saplingName,
    };
    this.setValuesToNoSaplingform();
    this.updateAddButtonState();
  }

  quantityChange(event: any) {
    if (!(event instanceof KeyboardEvent)) {
      const quantityValue = parseInt(event);

    // Check if the parsed value is a valid number and greater than or equal to 0
    if (!isNaN(quantityValue) && quantityValue >= 0) {
      this.isInputValid = false;
    } else {
      this.isInputValid = true;
    }

  }
    this.saplingQuantity = parseInt(event, 10);
    this.updateAddButtonState();
    this.setValuesToNoSaplingform();
  }

  addSapling($event: any) {
    if (this.saplingListForm.valid) {
      this.schemesSaplingDataList.push(this.saplingListForm.value);
      this.getSaplingDropDownList();
      this.initSaplingListForm();
      this.saplingEdit = false;
      this.saplingEditList = [];
      this.setValuesToNoSaplingform();
      this.cdr.detectChanges();
      this.updateAddButtonState();
    }
  }

  // button enable
  isValid(): boolean {
    return (
      this.saplingListForm.valid &&
      this.saplingListForm.value.saplingName != "" &&
      this.saplingListForm.value.saplingQuantity != null && !this.isInputValid
    );
  }
  isExisting(): boolean {
    return this.schemesSaplingDataList.some(
      (item) =>
        item.saplingId == this.saplingListForm.value.saplingId &&
        item.saplingName == this.saplingListForm.value.saplingName
    );
  }
  updateAddButtonState(): void {
    const addButton = document.querySelector(
      ".add-button"
    ) as HTMLButtonElement;
    if (addButton) {
      addButton.disabled = !this.isValid();
    }
  }

  closeSlides() {
    this.isSlideOverOpen = false;
  }

  onSelectRangeFilter(event: any) {
    this.rangeFilter = event.valuekey;
  }
  onSelectDivisionFilter(event: any) {
    this.rangeFilter = "";
    this.divisionFilter = event.valuekey;
    this.setRangeList(event.valuekey);
  }
  onSelecCircleFilter(event: any) {
    this.divisionFilter = "";
    this.rangeFilter = "";

    this.circleFilter = event.valuekey;
    this.setDivisionList(event.valuekey);
  }
  onSubmit() {
    this.isFilterEdit = true;
    this.isSlideOverOpen = false;
    // this.tempData = [];
    // const data ={
    //   circle: this.circleFilter,
    //   division: this.divisionFilter,
    //   range: this.rangeFilter
    // }
    // this.tempData.push(data);
    this.getSchemeTableData();
  }
  clearSlide(event: any) {
    this.isFilterEdit = false;
    this.tempData = [];
    // this.isSlideOverOpen = false;
    this.resetQueryParams(this.roleId);
    this.getSchemeTableData();
  }

  closeSlideOver() {
    this.isSlideOverOpen = false;
    if (!this.isFilterEdit) {
      this.resetQueryParams(this.roleId);
    }
    if(this.tempData && this.tempData.length > 0){
      this.checkData();
    }else{
      this.resetQueryParams(this.roleId);
    }
  }

  checkData(){
    // this.getCircleList()
    // this.circleFilter = this.tempData[0].circle;
    // this.setDivisionList(this.circleFilter);
    // this.divisionFilter = this.tempData[0].division;
    // this.setRangeList(this.divisionFilter);
    // this.rangeFilter = this.tempData[0].range;
  }

  filterIcon(event: any) {
    this.isSlideOverOpen = true;
    // this.districtFilter = this.districtFilter;
    // this.circleFilter = this.circleFilter;
    // this.divisionFilter = this.divisionFilter;
    // this.rangeFilter = this.rangeFilter;
    this.cdr.detectChanges();

    if (this.roleId !== 3) {
      // this.setDivisionList(this.circleFilter);
    }

    if (!this.isFilterEdit && this.roleId == 3) {
      // this.resetQueryParams(this.roleId)
      // this.getCircleList();
    }
  }
}
