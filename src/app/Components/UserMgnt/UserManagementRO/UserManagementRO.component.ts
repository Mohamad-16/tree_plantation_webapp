import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  OnDestroy,
  OnInit,
  Output,
} from "@angular/core";
import { Router } from "@angular/router";
import { ApiService } from "@app/api.service";
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  Validators,
} from "@angular/forms";
import { CommonService } from "@app/Services/Common/common.service";
import { ValidateService } from "@app/Services/Common/validate.service";
import { AuthService } from "@app/Services/Common/auth.service";
import { DetailService } from "@app/Services/UsersMgnt/Common/detail.service";
import { AlertService } from "@app/Services/Common/alert.service";
import { area } from "@app/Interface/Ro/area";
import { addRO } from "@app/Interface/Ro/addRo";
import { RoService } from "@app/Services/UsersMgnt/RangeOfficer/ro.service";
import { Observable } from "rxjs/internal/Observable";
import { MasterDataApiService } from "@app/Services/Common/MasterDataApi/master-data-api.service";
import { UserService } from "@app/Services/UsersMgnt/User/user.service";
import { DfoService } from "@app/Services/UsersMgnt/DFO/dfo.service";
import { district } from "@app/Interface/Ro/district";

@Component({
  selector: "user-management-ro-component, UserManagementROComponent",
  templateUrl: "./UserManagementRO.component.html",
  styleUrls: ["./UserManagementRO.component.css"],
})
export class UserManagementROComponent implements OnInit, OnDestroy {
  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter();
  adminData: any[] = [];
  isIconOpen: boolean = false;
  icon: string = "i-[hm--eyeoff]";
  roleHide: boolean = false;
  inputtype: string = "password";
  limit: number = 10;
  index: number = 0;
  adminID: number = 0;
  search_by: string | null = "";
  pincode!: number;
  areas: area | null = null;
  dataList: any;
  ListOfArea: area[] = [];
  isSlideOverVisible = false;
  isEditScenario = false;
  roForm!: FormGroup;
  roPassword!: FormGroup;
  fb: FormBuilder = new FormBuilder();
  isChangepwdNotClick: boolean = false;
  tabVariant = "";
  pageList = [10, 25, 50, 75, 100];
  total = 10;
  userManagementRoDetails: any;
  totalCount: number = 1;
  search_user_type_id: number | undefined;
  loading: boolean = false;
  transfer_range: boolean = false;
  pageNo: number = 0;
  pageSize: number = 10;
  areaList: any[] = [];
  circleList: any[] = [];
  divisionList: any[] = [];
  rangeList: any[] = [];
  districtValue: string = "";
  defaultCircle: string = "";
  defaultDivision: string = "";
  districts: district | null = null;
  districtList: any[] = [];
  roleList: any = [
    {
      roleId: 2,
      roleName: "Range officer",
    },
  ];
  constructor(
    private router: Router,
    private apiService: ApiService,
    private cdr: ChangeDetectorRef,
    private commonService: CommonService,
    private validatorService: ValidateService,
    private authservice: AuthService,
    private detailService: DetailService,
    private alertService: AlertService,
    private roService: RoService,
    private dfoService: DfoService,
    private userService: UserService,
    private masterDataService: MasterDataApiService
  ) { }

  //tablist active

  tabList = [
    {
      name: "User",
      routerLink: "layout/usermanagementuser",
      current: false,
    },
    {
      name: "RO",
      routerLink: "layout/usermanagementro",
      current: true,
    }
  ];

  // column list

  columnList = [
    {
      columnName: "UserId",
      dataField: "departmentId",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "User Name",
      dataField: "userName",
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
      type: "text",
      columnName: "Email",
      dataField: "emailId",
      isSorting: true,
    },
    {
      columnName: "District",
      dataField: "workLocationDistrict",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Circle",
      dataField: "workLocationCircle",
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
      dataField: "areas",
      type: "text",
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

  //sapling list

  saplingList = [
    {
      columnName: "Pincode",
      dataField: "pincode",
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
      type: "text",
      columnName: "Area",
      dataField: "area",
      isSorting: true,
    },

    {
      type: "Action",
      columnName: "Action",
      dataField: "multiIcon",
      columnIcon: "",
      isSorting: true,
    },
  ];

  // ngOnInit

  ngOnInit() {
    this.executeSequentially();
  }

  async executeSequentially() {
    try {
      this.InicialsetValue();
      this.initROFrom();
      this.checkRole();
    } catch (error) {
      console.error('Error occurred during execution:', error);
    }
  }

  //set values in the circle & division
  InicialsetValue() {
    this.adminID = this.authservice.getAdminId();
    this.userService.UserRODFODetils(this.adminID).subscribe(
      (response: any) => {
        this.adminData.push(response.adminsDetail);
        if (Array.isArray(this.adminData)) {
          const admin = this.adminData[0];
          this.districtList = [{
            key: admin.workLocationDistrict,
            value: admin.workLocationDistrict
          }]
          this.districtValue = admin.workLocationDistrict || "";
          // this.defaultCircle = admin.workLocationCircle || "";
          // this.defaultDivision = admin.workLocationDistrict || "";
          this.getROList(10, 0, null, this.defaultCircle, this.defaultDivision);
          resolve();
        }
      },
      (error) => {
        console.error(error, 'details page error');
        reject(error);
      }
    );
  }

  districtChange(event: any) {
    if (event.value !== null) {
      this.roForm.patchValue({
        workLocationCircle: '',
        division: '',
        areas: ''
      });
      this.circleList = [];
      this.divisionList = [];
      this.rangeList = [];
      this.getCircleListByDistrict();
      this.districts = { district: event.value };
    }
  }

  getCircleListByDistrict() {
    this.loading = true;
    return new Promise<void>(resolve => {
      this.masterDataService.getCircleListByDistrict().subscribe(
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
    this.roForm.patchValue({
      division: '',
      areas: ''
    });
    this.divisionList = [];
    this.rangeList = [];
    this.divisionListSet(event.value); // Fetch divisions based on selected circle
  }


  divisionListSet(circle: any) {
    this.loading = true;
    return new Promise<void>(resolve => {
      this.masterDataService.getDivisionListByCircle(this.districtValue, circle).subscribe(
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
    this.roForm.patchValue({
      areas: ''
    });
    this.rangeList = [];
    this.getRangeData(event.value); // Fetch range data based on selected division
  }


  getRangeData(division: any) {
    this.loading = true;
    return new Promise<void>(resolve => {
      this.roService.divisionbyRange(this.districtValue, division).subscribe(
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


  areaChange(event: any) {
    this.ListOfArea = [];
    if (event.value !== null) {

      // Assuming 'event' contains the selected area object
      this.areas = { area: event.value };
      this.ListOfArea.push(this.areas);

      // this.updateAddButtonState();
      // this.getDistrictArea(event);
    }
  }

  // close slide over function

  closeSlideover(event: any) {
    this.isSlideOverVisible = false;
  }

  //create RO function

  createRO(payload: addRO): Observable<boolean> {
    return new Observable<boolean>((observer) => {
      this.loading = true;
      this.roService.addRO(payload).subscribe(
        (response) => {
          this.loading = false;
          observer.next(true); // Emit true to indicate success
          observer.complete(); // Complete the observable
        },
        (error) => {
          console.error(error); // Handle error
          observer.next(false); // Emit false to indicate failure
          observer.complete(); // Complete the observable
        }
      );
    });
  }


  //details page function

  detailsPageLoad(event: any) {
    const type = "User RO page Details";
    const data = Number(event.admin_id);
    this.ListOfArea = event.areas;
    this.detailService.UserDetails(data, type, this.ListOfArea);
    this.router.navigate(["/layout/userdetails"]);
  }

  // Forms

  initROFrom() {
    // const adminId = this.authservice.getAdminId()
    // date with time : 2024-02-20 17:37:40
    const currentDate = this.commonService.getCurrentDateTime(1);

    this.roForm = this.fb.group({
      roleId: [2, Validators.required],
      firstName: ["", [Validators.required, this.noLeadingSpaceValidator]],
      lastName: [""],
      mobileNumber: [
        "",
        [Validators.required, this.validatorService.indianMobileValidator()],
      ],
      emailId: ['', [Validators.required, Validators.pattern(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/)]],
      department: ["Tamil Nadu Forest Department"],
      departmentId: [""],
      workLocationDistrict: [""],
      workLocationCircle: ["", [Validators.required]],
      areas: ["", Validators.required],
      division: ["", Validators.required],
      workLocationAddress: [""],
      updated_on: [currentDate],
      updated_by: [""],
      isActive: [true],
      adminId: [this.adminID],
    });
    this.roForm.markAsPristine();
    this.roForm.markAsUntouched();
    this.cdr.detectChanges();
  }

  //check role 

  checkRole() {
    let roleID = this.authservice.getAdminRoleID();
    if (roleID === 3) {
      this.roleHide = true;
      this.columnList = this.columnList.filter(column => column.type !== "Action");
      this.tabList.push({
        name: "DFO",
        routerLink: "layout/usermanagementadmin",
        current: false,
      } as any);
    } else {
      this.columnList.push({
        type: "multiActionIcon",
        columnName: "Action",
        dataField: "multiIcon",
        columnIcon: "",
        isSorting: true,
      } as any);
      this.tabList = this.tabList.filter(tab => tab.name !== "DFO");
    }
  }

  // RO form assign value

  async assignValuesToRoForm(obj: any) {
    const userNameParts = obj.userName.split(' ');
    const firstName = userNameParts[0];
    const lastName = userNameParts.slice(1).join(' ');
    const currentDate = this.commonService.getCurrentDateTime(1);
    this.roForm.setValue({
      roleId: 2,
      adminId: obj.admin_id,
      firstName: firstName || "",
      lastName: lastName || "",
      mobileNumber: obj.mobileNumber || null,
      emailId: obj.emailId || "",
      department: obj.department || "Tamil Nadu Forest Department",
      workLocationDistrict: obj.workLocationDistrict || "",
      areas: obj.areas || [],
      division: obj.division || "",
      workLocationCircle: obj.workLocationCircle || "",
      workLocationAddress: obj.workLocationAddress || "",
      isActive: obj.isActive || false,
      departmentId: obj.departmentId,
      updated_on: currentDate,
      updated_by: this.adminID,
    });
    await this.getCircleListByDistrict();
    await this.divisionListSet(obj.workLocationCircle);
    await this.getRangeData(obj.division);

    this.cdr.detectChanges();
  }

  // details page api call

  async getRODetails(data: any) {
    try {
      const response = await this.roService.getFieldOfficer(data);

      // const roDetail = response.officerAreasList;

      // this.assignValuesToRoForm(roDetail)
      this.cdr.detectChanges();
    } catch (error) {
      console.error("Error deleting DFO", error);
    }
  }

  // edit and delete function

  onMultiIconClink(event: any) {
    this.initROFrom();
    const roId = event.data.admin_id;

    if (event.type == "edit") {
      this.assignValue(event);
      // this.getRODetails(payload)
    } else if (event.type == "delete") {
      if (event.conformation.isConfirmed == true) {
        this.onDeleteRO(roId);
      }
    }
  }

  async assignValue(event: any) {
    await this.assignValuesToRoForm(event.data);
    this.isSlideOverVisible = true;
    this.isEditScenario = true;
  }

  focusoutEmail(event: any) {
    this.roForm.get("emailId")?.setValue(event.target.value)
    this.setupValidators();
  }

  getErrorMessage(controlName: string): string {
    return this.validatorService.getErrorMessageForControl(
      controlName,
      this.roForm
    );
  }

  setupValidators() {
    // Get a reference to the email control
    const emailControl = this.roForm.get("emailId");
    // Set up dynamic validators based on the form value
    emailControl?.setValidators([
      Validators.email,
      this.validatorService.emailExistValidator(
        this.dfoService,
        this.roForm.value.adminId
      ),
    ]);
  }

  // delete RO function

  async onDeleteRO(id: number) {
    let payload = {
      index: 0,
      limit: 10,
      orderByTable: "admins",
      orderByField: "admin_id",
      sort: "asc",
      aggregator: "and",
      filters: [
        {
          tableName: "admins",
          fieldName: "is_deleted",
          operator: "=",
          fieldValue: true,
        },
      ],
    };
    try {
      this.loading = true;
      const response = await this.apiService.deleteRO(payload, id);
      try {
        if (response) {
          this.loading = false;
          const messageType = "successNew";
          const position = "topCenter";
          const message = response.message;
          this.alertService.show(messageType,
            position,
            message ? `${message}` : 'RO deleted successfully',
            3000);
        }
      } catch (error) {
        const message = response.message;
        this.alertService.show(
          "dangerNew",
          "topCenter",
          message ? `${message}` : 'Error deleting RO',
          3000
        );
        console.error(error);
        this.loading = false;
      }
      this.isSlideOverVisible = false;
      this.getROList(10, 0, null, this.defaultCircle, this.defaultDivision);
    } catch (error: any) {
      this.loading = false;
      const message = error?.error?.message;
      this.alertService.show(
        "dangerNew",
        "topCenter",
        message ? `${message}` : 'Error deleting RO',
        3000
      );
      console.error("Error deleting RO", error);
    }
  }

  async actionDelete(event: any) {
    let date = new Date();
    let formattedDate = date.toISOString().slice(0, 19).replace("T", " ");
    let admin_Id = 3;
    let dltData = {
      is_deleted: true, //true
      updated_by: admin_Id, // admin id
      updated_on: formattedDate,
    };
    let id = event.data.id;
    try {
      let deleteData = await this.apiService.updateUser(id, dltData);
    } catch (error) {
      // console.error(error,'error');
    }
  }

  // user mgnt RO Table view

  async getROList(limit: number, index: number, search_by: string | null, circle: string, division: string) {
    this.dataList = [];
    try {
      this.loading = true;
      this.roService.getUserManagementRO(limit, index, search_by, circle, division)
        .subscribe(
          (res: any) => {
            if (!res.error) {
              this.dataList = res.adminsList;
              this.total = res.total;
              console.log('Total Count:', this.total);
              this.loading = false;
            }
          },
          (error) => {
            console.error("Error fetching dashboard data:", error);
          }
        );
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  }

  async getDistrictAreaBypincode(pincode: number) {
    try {
      const response = await this.apiService.getPincodeDistrictAreaList(
        pincode
      );
      // Check if response is defined and contains saplinglist
      this.divisionList = [];
      this.areaList = [];
      if (response && response.pincodesDetail) {
        this.divisionList = response.pincodesDetail.divisionList.map(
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

  transferRO(event: any) {
    this.transfer_range = true;
    // this.divisionListSet();
  }

  saveRangedata(event: any) {
    this.transfer_range = false;
    this.roForm.get('division')?.setValue(this.roForm.get('division')?.value);
  }

  cancelRO(event: any) {
    this.transfer_range = false;
    this.InicialsetValue();
  }

  // async getDistrictArea(data: any) {
  //   try {
  //     const response = await this.roService.getFieldOfficer(data);
  //     // Check if response is defined and contains saplinglist
  //     this.ListOfArea = [];
  //     if (
  //       response &&
  //       response.officerAreasList &&
  //       Array.isArray(response.officerAreasList)
  //     ) {
  //       response.officerAreasList.forEach((ele: any) => {
  //         const obj = {
  //           pincode: Number(ele.pincode),
  //           district: ele.district,
  //           area: ele.area,
  //           officerAreaId: Number(ele.officerAreaId)
  //             ? Number(ele.officerAreaId)
  //             : 0,
  //         };
  //         this.ListOfArea.push(obj);
  //         this.cdr.detectChanges();
  //       });
  //     } else {
  //       console.error(
  //         "Invalid or missing officerAreasList property in API response"
  //       );
  //     }
  //   } catch (error) {
  //     // Handle error here
  //     console.error("Error fetching sapling table list:", error);
  //   }
  // }

  // control error fucntion

  controlHasErrors(controlName: string): boolean {
    const control = this.roForm.get(controlName);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  // Custom validator to disallow leading spaces
  noLeadingSpaceValidator(control: AbstractControl): ValidationErrors | null {
    if (control.value && control.value.trimLeft().length !== control.value.length) {
      return { 'leadingSpace': true };
    }
    return null;
  }
  // Validation function
  showLeadingSpaceError(): boolean {
    const firstNameControl = this.roForm.get('firstName');
    return firstNameControl && firstNameControl.errors && firstNameControl.errors['leadingSpace'];
  }
  getErrorMessageForControl(controlName: string): string {
    const control = this.roForm.get(controlName);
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
    if (errors["pincodeInvalid"]) {
      return "Invalid pincode";
    }
    if (errors["invalidPassword"]) {
      return 'Password must be at least 8 characters long, contain at least one uppercase letter and one digit, and should not contain "s".';
    }
    return "";
  }
  addOnClick(event: any) {
    this.initROFrom();
    this.getCircleListByDistrict();
    this.ListOfArea = [];
    this.isEditScenario = false;
    this.isSlideOverVisible = true;
  }

  tabChange(event: any) {
    this.onSelectTabs.emit(event);
    this.router.navigate([event.routerLink]);
  }
  tableOnSearch(event: any) {
    this.search_by = event.target.value;
    this.getROList(this.limit, this.index, this.search_by, this.defaultCircle, this.defaultDivision);
  }

  editIconClick(event: any) {
    this.isEditScenario = true;
    this.isSlideOverVisible = !this.isSlideOverVisible;
  }



  multiIconClick(event: any) {
    if (event.type == "edit") {
      this.isSlideOverVisible = true;
      this.isEditScenario = true;
    }
  }
  onStatusToggleChange(event: any) {
    this.roForm.get("isActive")?.setValue(event);
  }

  async deleteOnClick(event: any) {
    const id = this.roForm.value.adminId;
    this.onDeleteRO(id);
  }

  onPageChange(event: any) {
    this.index = (event.activePage - 1) * event.listPerPage;
    this.limit = event.listPerPage;
    this.getROList(this.limit, this.index, null, this.defaultCircle, this.defaultDivision);
    console.log("Page changed:", event);
    console.log("Total records:", this.total);
    console.log("Page list:", this.pageList);
  }

  onPerpagechange(event: any) {
    this.index = 0;
    this.limit = event.listPerPage;
    this.getROList(this.limit, this.index, null, this.defaultCircle, this.defaultDivision);
    console.log("Rows per page changed:", event);
  }

  //cancel function click

  cancelOnClick($event: any) {
    this.roForm.reset();
    this.ListOfArea = [];
    this.isSlideOverVisible = false;
  }

  mapDataToPostFormat(inputData: any): any {
    return {
      roleId: inputData.roleId,
      firstName: inputData.firstName,
      lastName: inputData.lastName || "",
      mobileNumber: inputData.mobileNumber,
      emailId: inputData.emailId,
      department: inputData.department || "",
      workLocationDistrict: inputData.workLocationDistrict,
      workLocationCircle: inputData.workLocationCircle,
      division: inputData.division,
      areas: this.ListOfArea || [],
      workLocationAddress: inputData.workLocationAddress || "",
      isActive: inputData.isActive,
    };
  }

  mapupdateFormat(inputData: any): any {
    return {
      first_name: inputData.firstName,
      last_name: inputData.lastName || "",
      mobile_number: inputData.mobileNumber,
      email_id: inputData.emailId,
      department: inputData.department || "",
      work_location_district: inputData.workLocationDistrict,
      work_location_address: inputData.workLocationAddress || "",
      work_location_circle: inputData.workLocationCircle,
      areas: this.ListOfArea || [],
      division: inputData.division,
      isActive: inputData.isActive,
    };
  }

  //update RO function

  async updateOnClick($event: any) {
    this.roForm.markAllAsTouched();
    if (!this.isEditScenario) {
      // this.roForm.get('workLocationCircle')?.setValue(this.defaultCircle);          
      // this.roForm.get('workLocationDistrict')?.setValue(this.defaultDivision);  
      // this.roForm.get('areas')?.setValue(this.ListOfArea);
      if (this.roForm.valid) {
        const payload = this.mapDataToPostFormat(this.roForm.value);
        this.loading = true;
        this.roService.addRO(payload).subscribe(
          (response) => {
            if (!response.error) {
              this.loading = false;
              this.isSlideOverVisible = false;

              // Create Successfully alert box
              const messageType = "successNew";
              const position = "topCenter";
              const message = "New RO added successfully";
              this.alertService.show(messageType, position, message, 3000);

              this.getROList(10, 0, null, this.defaultCircle, this.defaultDivision);
            }
            else {
              this.loading = false;
              const messageType = "dangerNew";
              const position = "topCenter";
              const message = "Failed to add RO details. Please try again later.";
              this.alertService.show(messageType, position, message, 3000);
            }
          },
          (error) => {
            this.loading = false;
            const message = error?.error?.message;
            this.alertService.show(
              "dangerNew",
              "topCenter",
              message ? `${message}` : "Failed to add new RO. Try again.",
              3000
            );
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
    else if (this.roForm.valid && this.isEditScenario) {
      this.ListOfArea = [];
      const id = this.roForm.value.adminId;
      const area = {
        area: this.roForm.value.areas
      }
      // Find the existing object in ListOfArea using reference comparison
      const existingAreaIndex = this.ListOfArea.findIndex(item => item === area);

      if (existingAreaIndex !== -1) {
        // Update the existing object
        this.ListOfArea[existingAreaIndex] = area;
      } else {
        // If no existing object found, push the new area
        this.ListOfArea.push(area);
      }
      const payload = this.mapDataToPostFormat(this.roForm.value);
      this.editRO(payload, id);
    }
  }

  // edit api function call

  editRO(payload: addRO, id: number): void {
    this.loading = true;
    this.roService.editRO(payload, id).subscribe(
      (response) => {
        if (!response.error) {
          this.isSlideOverVisible = false;
          this.ListOfArea = [];
          const messageType = "successNew";
          const position = "topCenter";
          const message = response.message;

          this.alertService.show(messageType,
            position,
            message ? `${message}` : 'Update RO details successfully',
            3000);
          this.loading = false;
          this.getROList(10, 0, null, this.defaultCircle, this.defaultDivision);
        } else {
          // Update error alert box
          const messageType = "dangerNew";
          const position = "topCenter";
          const message = "Failed to update RO details.";
          this.alertService.show(messageType, position, message, 3000);
          this.loading = false;
        }
        this.loading = false;
        return response.error;
      },
      (error) => {
        console.error("Error editing RO:", error);
        this.loading = false;
      }
    );
  }

  ngOnDestroy(): void {
    this.roleHide = false;
  }
}
function resolve() {
  // throw new Error("Function not implemented.");
}

function reject(error: any) {
  // throw new Error("Function not implemented.");
}

