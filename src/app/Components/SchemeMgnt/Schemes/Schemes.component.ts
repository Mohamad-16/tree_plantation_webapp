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
import { Subscription, catchError, throwError } from "rxjs";

@Component({
  selector: "schemes-component, SchemesComponent",
  templateUrl: "./Schemes.component.html",
  styleUrls: ["./Schemes.component.css"],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchemesComponent implements OnInit, OnDestroy {
  onSubmit() {
    throw new Error("Method not implemented.");
  }
  // loader
  loading: boolean = false;
  roleHide:boolean = false;
  isSlideOverOpen: boolean = false;
  // table data
  columnList = [
    // {
    //   type: "checkbox",
    //   columnName: "Checkbox",
    //   dataField: "checkbox",
    //   isSorting: true,
    // },
    {
      columnName: "Name",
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
      type: "badge",
      columnName: "Status",
      dataField: "isActive",
      columnIcon: "",
      isSorting: true,
      isAction: true,
    }
  ];
  dataList: any;

  // Pagination
  pageList = [10, 25, 50, 75, 100];
  total: number = 0;

  districtList: any[] = [];
  areaList: any[] = [];

  autoCompleteDataList: any[] = [];
  isCreated: boolean = false;
  buttonText: string = "";

  public schemeDetails: any;
  isSlideOverVisible: boolean = false;
  isEditScenario: boolean = false;
  isImageUpload: boolean = false;
  fileData: any = [];
  allowedTypes: any = ["image/png", "image/jpeg", "application/pdf"];
  allowedTypesImage: any = ["image/png", "image/jpeg", "image/jpg"];

  eventStartDate: any;
  eventEndDate: any;

  fb: FormBuilder = new FormBuilder();
  schemesForm!: FormGroup;
  imageForm!: FormGroup;

  // selectedSapling: SchemesSaplingsTableList ;
  schemesSaplingDataList: schemesSaplingsTableList[] = [];
  selectedSapling: schemesSaplingsTableListSelect | null = null;
  quantity: number | null = null;

  saplingDataList: any;

  adminId: number = 0;
  roleId: number = 0;
  workLocationDistrict: string = "";

  private schemeTableListSubscription: Subscription | undefined;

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
      dataField: "quantity",
      type: "number",
      isSorting: false,
    },
    {
      type: "multiActionIcon",
      columnName: "Action",
      dataField: "multiIcon",
      isSorting: true,
      isAction: true,
      subStatus: "icon",
    },
  ];

  isSelected: boolean = false;
  selectedRowIds: any = [];

  queryOptionsSchemes!: QueryParam;

  queryOptionsSaplings: QueryParam = {
    index: 0,
    limit: 100,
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

  closeSlide(event: any) {
    // Reset the flag once the slide-over is closed
    this.isSlideOverOpen = false;
  }

  closeSlides() {
    this.isSlideOverOpen = false; //  flag to close the slide-over component
  }

  assignQueryParam(roleId: number) {
    switch (roleId) {
      case 3:
        this.queryOptionsSchemes = {
          index: 0,
          limit: 10,
          orderByTable: "schemes",
          orderByField: "scheme_id",
          sort: "desc",
          aggregator: "and",
          filters: [
            {
              tableName: "schemes",
              fieldName: "schemeName",
              operator: "Ilike",
              fieldValue: "", // search by - "" ( empty string)
            },
            {
              tableName: "schemes",
              fieldName: "is_deleted",
              operator: "=",
              fieldValue: false,
            },
          ],
        };
        break;

      case 1:
        this.queryOptionsSchemes = {
          index: 0,
          limit: 10,
          orderByTable: "schemes",
          orderByField: "scheme_id",
          sort: "desc",
          aggregator: "and",
          filters: [
            {
              tableName: "schemes",
              fieldName: "schemeName",
              operator: "like",
              fieldValue: "", // search by - "" ( empty string)
            },
            {
              tableName: "schemes",
              fieldName: "district",
              operator: "Ilike",
              fieldValue: "", // DFO - working Location District
            },
            {
              tableName: "schemes",
              fieldName: "is_deleted",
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

  limit: number = 10;
  index: number = 0;
  searchBy: string = "";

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
    private validatorService: ValidateService
  ) {}

  ngOnInit(): void {
    this.roleId = this.authService.getAdminRoleID();
    this.adminId = this.authService.getAdminId();
    this.workLocationDistrict = this.authService.getWorkLocationDistrict();

    this.assignQueryParam(this.roleId);
    const districtFilter = this.queryOptionsSchemes.filters.find(
      (filter) => filter.fieldName === "district"
    );

    if (districtFilter) {
      districtFilter.fieldValue = this.workLocationDistrict;
    }

    this.getSchemeTableData(this.limit, this.index, this.searchBy);
    this.initSchmesForm();
    this.checkRole();
    this.getSaplingList(this.queryOptionsSaplings);
    this.initSaplingListForm();

    // this.initNosaplingform();
    // this.setValuesToNoSaplingform();
  }

  getSchemeTableData(limit: number, index: number, searchBy: string) {
    this.queryOptionsSchemes.limit = limit;
    this.queryOptionsSchemes.index = index;
    this.queryOptionsSchemes.filters[0].fieldValue = searchBy;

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
            console.error("Invalid response format");
          }
        },
        (error: any) => {
          console.error("Error fetching schemes table list:", error);
        }
      );
  }

  FilterIcon(event: any) {
    if (!this.isSlideOverOpen) {
      this.isSlideOverOpen = true;
    }
  }

  // check & change role by ID

  checkRole(){
    let roleID = this.authService.getAdminRoleID();      
    if(roleID === 3){
      this.roleHide = true;
      this.columnList = this.columnList.filter(column => column.type !== "Action");
    }else{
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

  getSaplingList(payload: QueryParam) {
    this.schemesService.getSablingsList(payload).subscribe(
      (response) => {
        if (response) {
          this.saplingDataList = [];
          this.saplingDataList = response.saplingsList;

          this.cdr.detectChanges();
        }
      },
      (error) => {
        console.error("Error:", error);
      }
    );
  }

  // load the district & area list
  async getDistrictArea(pincode: number) {
    try {
      const response = await this.apiService.getPincodeDistrictAreaList(
        pincode
      );
      // Check if response is defined and contains saplinglist
      this.districtList = [];
      this.areaList = [];
      if (response && response.pincodesDetail) {
        this.districtList = response.pincodesDetail.districtList.map(
          (district: any) => ({ key: district, value: district })
        );
        this.areaList = response.pincodesDetail.areaList.map((area: any) => ({
          key: area,
          value: area,
        }));
      } else {
        console.error(
          "Invalid or missing pincodesDetail property in API response"
        );
      }
    } catch (error) {
      // Handle error here
      console.error("Error fetching sapling table list:", error);
    }
  }

  // add schemes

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
          this.getSchemeTableData(this.limit, this.index, this.searchBy);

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
          this.getSchemeTableData(this.limit, this.index, this.searchBy);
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
        this.loading = false;

        console.error("Error editing scheme:", error);

        this.alertService.show(
          "dangerNew",
          "topCenter",
          "Failed to update scheme. Try again.",
          3000
        );
      }
    );
  }

  getSchemeById(id: number) {
    this.querySchemeSaplingList.filters[0].fieldValue = id;
    this.schemesService
      .getSchemeById(id)
      .pipe(
        catchError((error) => {
          console.error("Error fetching scheme by ID:", error);
          return throwError(error);
        })
      )
      .subscribe(
        (scheme: any) => {
          this.assignValuesToSchemeForm(scheme.schemesDetail);
        },
        (error) => {
          console.error("Error fetching scheme by ID:", error);
        }
      );
  }

  getSchemeSablingList(payload: QueryParam) {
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
      pincode: [
        "" || null,
        [Validators.required, this.validService.pincodeValidator()],
      ],
      circle: ["", Validators.required],
      area: ["", Validators.required],
      district: ["", Validators.required],
      schemeStartDate: ["", Validators.required],
      schemeEndDate: [null],
      schemeStartTime: ["", Validators.required],
      schemeEndTime: ["", Validators.required], // Corrected typo here
      profileImage: [""],
      organizerName: ["" || null],
      organizerMobileNumber: [
        "" || null,
        [Validators.required, this.validService.indianMobileValidator()],
      ],
      isActive: [true],
      createdBy: [this.adminId],
      updated_on: [currentDate],
      updated_by: [this.adminId],
    });
    this.cdr.detectChanges();
  }

  initImageForm() {
    this.imageForm = this.fb.group({
      image: [""],
    });

    this.imageForm.reset();
  }

  validateSaplingDetails(): ValidatorFn {
    return (control: AbstractControl): { [key: string]: boolean } | null => {
      const saplingArray = control as FormArray;
      const isValid = saplingArray && saplingArray.length > 0;
      return isValid ? null : { noSaplingDetails: true };
    };
  }

  checkNosaplingError() {
    this.noSaplingForm.markAllAsTouched();

    // this.noSaplingForm.controls["error"].updateValueAndValidity();
  }

  // Function to check if a control has errors
  controlHasErrors(controlName: string): boolean {
    const control = this.schemesForm.get(controlName);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  // Function to get error message for a specific control
  getErrorMessageForControl(controlName: string): string {
    return this.validService.getErrorMessageForControl(
      controlName,
      this.schemesForm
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
    this.cdr.detectChanges();
  }

  capitalizeFirstLetter(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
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
      quantity: item.saplingQuantity || 0,
      schemeSaplingId: parseInt(item.schemeSaplingId),
    }));
  }

  assignValuesToSchemeForm(schemeData: any) {
    if (!schemeData) {
      console.error("Error: schemeData is undefined.");
      return; // Exit early if schemeData is undefined
    }

    const currentDate = this.commonService.getCurrentDateTime(1);

    const schemeStartDate = schemeData.schemeStartDate
      ? this.timeFormat.formatDate(schemeData.schemeStartDate)
      : null;
    const schemeEndDate = schemeData.schemeEndDate
      ? this.timeFormat.formatDate(schemeData.schemeEndDate)
      : null;

    const schemeStartTimeValue = schemeData.schemeStartTime
      ? this.timeFormat.formatTime(schemeData.schemeStartTime)
      : null;
    const schemeEndTimeValue = schemeData.schemeEndTime
      ? this.timeFormat.formatTime(schemeData.schemeEndTime)
      : null;

    const image = schemeData.profileImage
      ? environment.imageApiUrl + schemeData.profileImage
      : "";

    this.imageForm.get("image")?.setValue(image);
    const imageControl = this.imageForm.get("image");
    if (
      imageControl &&
      imageControl.value !== null &&
      imageControl.value !== ""
    ) {
      this.isImageUpload = true;
    }

    // Assign values to form controls
    this.schemesForm.setValue({
      schemeId: schemeData.schemeId || null,
      schemeName: schemeData.schemeName || "",
      attachment: "",
      // attachment: schemeData.attachment || "",
      // profileImage: schemeData.profileImage || "",
      profileImage: "",
      description: schemeData.description || "",
      venue: schemeData.venue || "",
      addressLine1: schemeData.addressLine1 || "",
      pincode: schemeData.pincode || null,
      area: schemeData.area || "",
      circle: schemeData.circle || "",
      district: schemeData.district || "",
      schemeStartDate: schemeStartDate,
      schemeEndDate: schemeEndDate,
      schemeStartTime: schemeStartTimeValue,
      schemeEndTime: schemeEndTimeValue,
      organizerName: schemeData.organizerName || "",
      organizerMobileNumber: schemeData.organizerMobileNumber || null,
      isActive: schemeData.isActive || false,
      updated_on: currentDate,
      updated_by: this.adminId,
      createdBy: schemeData.createdBy || "",
    });

    this.cdr.detectChanges();
  }

  addOnClick(event: any) {
    this.initSaplingListForm();
    this.isSlideOverVisible = !this.isSlideOverVisible;
    this.initSchmesForm();
    this.initImageForm();
    this.getSaplingList(this.queryOptionsSaplings);
    this.schemesSaplingDataList = [];
    this.cdr.detectChanges();
    this.isEditScenario = false;

    this.initNosaplingform();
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

  uploadFile(event: any) {}

  uploadImage(event: any) {
    const image = environment.imageApiUrl + event[0].fileName;
    const imagepath = this.commonService.removePrefix(
      image,
      environment.imageApiUrl
    );
    this.schemesForm.get("profileImage")?.setValue(imagepath);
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
    this.getSchemeTableData(this.limit, this.index, this.searchBy);
  }

  saplingListForm!: FormGroup;
  isNoSaplingNameFound: boolean = false;

  initSaplingListForm() {
    this.saplingListForm = this.fb.group({
      schemeSaplingId: [0],
      saplingId: [0],
      saplingName: ["", this.externalValidationTrigger()],
      quantity: [
        null,
        [this.validatorService.validateQuantityGreaterThanZero()],
      ],
    });
  }

  externalValidationTrigger() {
    return (control: AbstractControl): ValidationErrors | null => {
      if (this.isNoSaplingNameFound) {
        return { saplingNameNotFound: true };
      }

      return null;
    };
  }

  nodataFound(event: any) {
    this.isNoSaplingNameFound = event.notFound;
    this.saplingListForm.controls["saplingName"].setValue("");
    this.saplingListForm.controls["saplingName"].markAsTouched();
  }

  saplingNameExistsValidator() {
    return (control: AbstractControl): ValidationErrors | null => {
      const saplingName = control.value;

      if (
        this.saplingDataList.some(
          (item: any) => item.saplingName == saplingName
        )
      ) {
        return null; // Validation passes
      }

      return { saplingNameNotFound: true }; // Validation fails
    };
  }

  // Function to check if a control has errors
  saplingControlHasErrors(controlName: string): boolean {
    const control = this.saplingListForm.get(controlName);

    return !!control && control.invalid && (control.touched || control.dirty);
  }
  nosaplingControlHasErrors(controlName: string): boolean {
    if (!this.noSaplingForm) {
      return false; // Return a default value or handle appropriately
    }

    const control = this.noSaplingForm.get(controlName);

    return !!control && control.invalid && (control.touched || control.dirty);
  }

  isValid(): boolean {
    return (
      this.saplingListForm.valid &&
      this.saplingListForm.value.saplingName != "" &&
      this.saplingListForm.value.quantity != null
    );
  }

  validateQuantityGreaterThanZero(
    control: AbstractControl
  ): ValidationErrors | null {
    const quantity = control.value;
    if (quantity <= 0) {
      return { invalidQuantity: true };
    }
    return null;
  }

  clearSapling(event: any) {
    if (event) {
      // Check if the saplingId is 0 indicating new data, clear only sapling name
      if (this.saplingListForm.get("saplingId")?.value === 0) {
        this.saplingListForm.get("saplingName")?.setValue("");
      } else {
        // For existing data, clear only sapling name, retain the quantity
        this.saplingListForm.get("saplingName")?.setValue("");
      }
      this.saplingListForm.get("saplingName")?.markAsTouched();
    }
  }

  getErrorMessageForsaplingControl(controlName: string): string {
    return this.validService.getErrorMessageForControl(
      controlName,
      this.saplingListForm
    );
  }

  // For scheme sapling list
  saplingNameChange(event: any) {
    this.saplingListForm.get("saplingId")?.setValue(event.saplingId);
    this.saplingListForm.get("saplingName")?.setValue(event.saplingName);

    this.selectedSapling = {
      saplingId: event.saplingId,
      saplingName: event.saplingName,
    };

    this.noSaplingForm
      .get("error")
      ?.get("saplingForm")
      ?.setValue(this.saplingListForm.value);

    this.setValuesToNoSaplingform();
    this.noSaplingForm.markAllAsTouched()

    this.updateAddButtonState();
  }

  quantityChange(event: any) {
    // this.saplingListForm.get("quantity")?.setValue(parseInt(event, 10));

    this.quantity = parseInt(event, 10);
    this.updateAddButtonState();

    console.log(this.noSaplingForm.get("error")?.get("saplingForm"));

    this.noSaplingForm
      .get("error")
      ?.get("saplingForm")
      ?.setValue(this.saplingListForm.value);

    this.setValuesToNoSaplingform();
    this.noSaplingForm.markAllAsTouched()

    this;
    // this.checkNosaplingError();
  }

  addSapling($event: any) {
    if (this.saplingListForm.valid) {
      this.schemesSaplingDataList.push(this.saplingListForm.value);
      this.initSaplingListForm();
      this.saplingEdit = false;
      this.saplingEditList = [];
      this.initNosaplingform()
      this.setValuesToNoSaplingform();

      this.cdr.detectChanges();
      this.updateAddButtonState();
    }
  }

  saplingEdit: boolean = false;
  saplingEditList: any = [];
  noSaplingForm!: FormGroup;

  initNosaplingform() {
    this.noSaplingForm = this.fb.group({
      error: this.fb.group({
        isedit: [false], // Initial value for isedit
        schemesaplingList: [[]],
        saplingEditList: [],
        saplingForm: [],
      }),
    });

    this.noSaplingForm.get("error")?.setValidators(this.nosaplingvalidator());
  }

  setValuesToNoSaplingform() {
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
    }
  }

  nosaplingvalidator(): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const expectedValue = {
        schemeSaplingId: 0,
        saplingId: 0,
        saplingName: "",
        quantity: null,
      };

      const { isedit, schemesaplingList, saplingForm, saplingEditList } =
        control.value;

      console.log("schemesaplingList:", schemesaplingList);
      console.log("isEditScenario:", isedit);
      console.log("saplingEditList:", saplingEditList);
      console.log("saplingForm:", saplingForm);

      const isSchemesaplingListEmpty =
        schemesaplingList && schemesaplingList.length === 0;

      const isEditSaplingNew =
        saplingEditList &&
        saplingEditList.length != 0 &&
        saplingEditList.schemeSaplingId == 0;

      const isEditSaplingExit =
        saplingEditList &&
        saplingEditList.length != 0 &&
        saplingEditList.schemeSaplingId != 0;

      const isAddSapling =
        isedit == false &&
        saplingForm.saplingName != expectedValue.saplingName &&
        saplingForm.quantity != expectedValue.quantity;

      console.log(
        "second",
        isAddSapling,
        isEditSaplingNew,
        "\n",
        saplingForm.saplingName,
        "!=",
        expectedValue.saplingName,
        "\n ",
        saplingForm.quantity,
        "!=",
        expectedValue.quantity
      );

      if (isSchemesaplingListEmpty) {
        return { noSapling: true };
      } else if (isEditSaplingExit) {
        return { editSapling: true };
      } else if (isEditSaplingNew) {
        return { uncompletedadd: true };
      } else if (isAddSapling) {
        console.log({ uncompletedadd: true });
        
        return { uncompletedadd: true };
      }

      return null;
    };
  }

  private updateAddButtonState(): void {
    // Update the disabled state of the "Add" button
    const addButton = document.querySelector(
      ".add-button"
    ) as HTMLButtonElement;
    if (addButton) {
      addButton.disabled = !this.isValid();
    }
  }

  isExisting(): boolean {
    return this.schemesSaplingDataList.some(
      (item) =>
        item.saplingId == this.saplingListForm.value.saplingId &&
        item.saplingName == this.saplingListForm.value.saplingName
    );
  }

  deleteButtonClick(event: any) {
    this.saplingListForm.markAllAsTouched();

    const { saplingId, saplingName, quantity, schemeSaplingId } = event.data;

    if (event.type === "delete") {
      const currentDate = this.commonService.getCurrentDateTime(1);

      const deletePayload = {
        is_deleted: true,
        updated_by: this.adminId,
        updated_on: currentDate,
      };

      if (schemeSaplingId !== 0) {
        this.schemesService
          .deleteSchemes(deletePayload, schemeSaplingId)
          .pipe(
            catchError((error) => {
              console.error("Error deleting scheme:", error);
              return throwError(error);
            })
          )
          .subscribe(
            (response: any) => {
              if (response && response["error"] === false) {
                this.querySchemeSaplingList.filters[0].fieldValue =
                  this.schemesForm.value.schemeId;
                this.getSchemeSablingList(this.querySchemeSaplingList);
              }
            },
            (error) => {
              console.error("Error deleting scheme:", error);
            }
          );
      } else {
        // this.schemesSaplingDataList = updatedList;
        // this.cdr.detectChanges();
      }
    } else if (event.type === "edit") {
      this.initSaplingListForm();

      if (this.saplingEditList.length === 0) {
        // this.saplingEdit = true;
        const updatedList = this.schemesSaplingDataList.filter(
          (item) =>
            item.saplingId !== saplingId ||
            item.saplingName !== saplingName ||
            item.quantity !== quantity ||
            item.schemeSaplingId !== schemeSaplingId
        );
        this.saplingEdit = true;

        this.saplingEditList = {
          saplingId: saplingId,
          saplingName: saplingName,
          quantity: quantity,
          schemeSaplingId: schemeSaplingId,
        };

        this.schemesSaplingDataList = updatedList;


        this.saplingListForm.get("schemeSaplingId")?.setValue(schemeSaplingId);
        this.saplingListForm.get("saplingId")?.setValue(saplingId);
        this.saplingListForm.get("saplingName")?.setValue(saplingName);
        this.saplingListForm.get("quantity")?.setValue(quantity);
        
        this.setValuesToNoSaplingform();
        this.checkNosaplingError();
        this.cdr.detectChanges();
      } else {
        this.alertService.show(
          "warningNew",
          "topCenter",
          "At a time one sapling can be edit.",
          3000
        );
      }
    }

    //   const { saplingId, saplingName, quantity, schemeSaplingId } = event.data;

    //   // Filter out the item that matches the provided saplingId, saplingName, and quantity
    //   const updatedList = this.schemesSaplingDataList.filter(
    //     (item) =>
    //       item.saplingId !== saplingId ||
    //       item.saplingName !== saplingName ||
    //       item.quantity !== quantity
    //   );

    //   console.log("Fitered data",updatedList);

    //   if (event.type === "delete") {
    //     const adminID = this.authservice.getUserData()?.adminsDetail?.adminId;
    //     const currentDate = this.commonService.getCurrentDateTime(1);

    //     const deletePayload = {
    //       is_deleted: true,
    //       updated_by: adminID,
    //       updated_on: currentDate,
    //     };

    //     if (schemeSaplingId !== 0) {
    //       this.schemesService
    //         .deleteSchemes(deletePayload, schemeSaplingId)
    //         .pipe(
    //           catchError((error) => {
    //             console.error("Error deleting scheme:", error);
    //             return throwError(error);
    //           })
    //         )
    //         .subscribe(
    //           (response: any) => {
    //             if (response && response["error"] === false) {
    //               this.schemesSaplingDataList = updatedList;
    //               this.cdr.detectChanges();
    //             }
    //           },
    //           (error) => {
    //             console.error("Error deleting scheme:", error);
    //           }
    //         );
    //     } else {
    //       this.schemesSaplingDataList = updatedList;
    //       this.cdr.detectChanges();
    //     }
    //   } else if (event.type === "edit") {
    //     this.schemesSaplingDataList = updatedList;
    //     this.cdr.detectChanges();
    //     this.selectedSapling = {
    //       saplingId: saplingId,
    //       saplingName: saplingName,
    //     };
    //     this.quantity = quantity;
    //   }
    // this.saplingListForm.markAllAsTouched();
  }

  pincodeChange(event: any) {
    if (event.toString().length == 6) {
      this.schemesForm.controls["pincode"].setValue(parseInt(event));

      this.getDistrictArea(event);
    }
  }

  // bottom button
  cancelOnClick(event: any) {
    this.isSlideOverVisible = false;
  }

  addSchemesOnClick(data: any) {

    this.schemesForm.markAllAsTouched();
     
    this.checkNosaplingError();

    if (this.schemesForm.valid && this.schemesSaplingDataList.length >= 1) {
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
        let schemeDataWithSaplingDetails = {
          ...formdata,
          saplingDetails: this.schemesSaplingDataList.map(
            ({ saplingName, ...rest }) => rest
          ),
        };

        delete schemeDataWithSaplingDetails.schemeId;
        delete schemeDataWithSaplingDetails.createdBy;

        this.addScheme(schemeDataWithSaplingDetails);

        return;
      }

      const id = schemeDataWithSaplingDetails.schemeId;

      this.editScheme(schemeDataWithSaplingDetails, id);
    }
  }

  pageOnChange(event: any) {
    this.limit = event.listPerPage;
    this.index = (event.activePage - 1) * 10;
    this.getSchemeTableData(this.limit, this.index, this.searchBy);
  }

  onPerpagechange(event: any) {
    this.index = 0;
    this.limit = event.listPerPage;
    this.getSchemeTableData(this.limit, this.index, this.searchBy);
  }

  multiIconClick(event: any) {
    
    const schemeId = event.data.schemeId;
    const pincode = event.data.pincode;
    if (event.type == "edit") {
      this.initSchmesForm();
      this.initImageForm();
      this.isSlideOverVisible = true;
      this.isEditScenario = true;
      this.initSaplingListForm();
      this.initNosaplingform();
      // load the district area & scheme detail for that id
      this.getDistrictArea(pincode);
      this.getSchemeById(schemeId);

      this.getSaplingList(this.queryOptionsSaplings);
      this.querySchemeSaplingList.filters[0].fieldValue = schemeId;
      this.getSchemeSablingList(this.querySchemeSaplingList);
    } else if (event.type == "delete") {
      this.isEditScenario = true;
      const queryDeleteParams = {
        updated_by: this.adminId,
        updated_on: this.commonService.getCurrentDateTime(1),
        is_deleted: true,
      };
      this.schemesService.deleteSchemes(queryDeleteParams, schemeId);

      this.limit = 10;
      this.index = 0;
      this.searchBy = "";
      this.getSchemeTableData(this.limit, this.index, this.searchBy);
    }
  }

  handleRowCheckboxChange(selectedRowIds: any[], checked: boolean) {
    this.isSelected = true;
    this.selectedRowIds = selectedRowIds;
  }

  ngOnDestroy() {
    this.roleHide = false;
    if (this.schemeTableListSubscription) {
      this.schemeTableListSubscription.unsubscribe();
    }
  }
}
