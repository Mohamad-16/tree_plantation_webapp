import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Output,
} from "@angular/core";
import { Router } from "@angular/router";
import { HttpClient } from "@angular/common/http";
import { ApiService } from "@app/api.service";
import { Subscription } from "rxjs";
import { ValidateService } from "@app/Services/Common/validate.service";
import {
  EmailValidator,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  Validators,
  AbstractControl
} from "@angular/forms";
import { AuthService } from "@app/Services/Common/auth.service";
import { CommonService } from "@app/Services/Common/common.service";
import { DetailService } from "@app/Services/UsersMgnt/Common/detail.service";
import { QueryParam } from "@app/Interface/QueryParams/query-param";
import { addDFO } from "@app/Interface/Dfo/addDFO";
import { district } from "@app/Interface/Ro/district";
import { DfoService } from "@app/Services/UsersMgnt/DFO/dfo.service";
import { AlertService } from "@app/Services/Common/alert.service";
import { MasterDataApiService } from "@app/Services/Common/MasterDataApi/master-data-api.service";

@Component({
  selector: "user-management-admin-component, UserManagementAdminComponent",
  templateUrl: "./UserManagementAdmin.component.html",
  styleUrls: ["./UserManagementAdmin.component.css"],
})
export class UserManagementAdminComponent {
  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter();

  // table list

  dataList: any;
  total: any;
  adminID:number = 0;

  tabList = [
    {
      name: "User",
      routerLink: "layout/usermanagementuser",
      current: false,
    },
    {
      name: "RO",
      routerLink: "layout/usermanagementro",
      current: false,
    },
    {
      name: "DFO",
      routerLink: "layout/usermanagementadmin",
      current: true,
    },
  ];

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
      type: "badge",
      columnName: "Status",
      dataField: "isActive",
      columnIcon: "",
      isSorting: false,
      isAction: true,
    },
    {
      type: "multiActionIcon",
      columnName: "Action",
      dataField: "multiIcon",
      columnIcon: "",
      isSorting: false,
    },
  ];

  pageList = [10, 25, 50, 75, 100];

  // role drop down
  roleList: any = [
    {
      roleId: 1,
      roleName: "Admin ( DFO )",
    },
  ];
  // district drop down
  loading: boolean = false;
  queryParamExistMailId: QueryParam = {
    aggregator: "and",
    filters: [
      {
        tableName: "admins",
        fieldName: "emailId",
        operator: "=",
        fieldValue: "",
      },
      {
        tableName: "admins",
        fieldName: "isDeleted",
        operator: "=",
        fieldValue: false,
      },
    ],
  };

  isSlideOverVisible = false;
  isEditScenario = false;

  // add/edit form

  dfoForm!: FormGroup;

  fb: FormBuilder = new FormBuilder();

  public userManagementAdminDetails: any;
  private subscription: Subscription = new Subscription();

  // fliter variables
  limit: number = 10;
  index: number = 0;
  search_by: string | null = "";
  circle: string | null = "";
  division: string | null = "";
  districts: district | null = null;
  districtList: any[] = [];

  //  password change
  isIconOpen: boolean = false;
  icon: string = "i-[hm--eyeoff]";
  isChangepwdNotClick: boolean = false;

  submitted: boolean = false;
  changePasswordBtn: string = "Change Password";
  inputtype: string = "password";

  circleList: any[] = [];
  divisionalList: any[] = [];
  dfoTableListSubscription: Subscription | undefined;

  constructor(
    private router: Router,
    private dfoService: DfoService,
    private alertService: AlertService,
    public apiService: ApiService,
    private cdr: ChangeDetectorRef,
    private commonService: CommonService,
    private validatorService: ValidateService,
    private authservice: AuthService,
    private detailService: DetailService,
    private masterDataService: MasterDataApiService
  ) {}

  ngOnInit(event:any): void {
    this.getDFOTableData(10, 0, null, null, null);
    this.initDFOFrom();
    this.districtListDFO(event);
  }

  getDFOTableData(
    limit: number,
    index: number,
    search_by: string | null,
    circle: string | null,
    division: string | null
  ) {
    this.loading = true;

    this.dfoTableListSubscription = this.dfoService
      .getDFOList(limit, index, search_by)
      .subscribe(
        (response: any) => {
          if (response && response["error"] == false) {
            this.loading = false;

            this.dataList = response.adminsList;
            this.total = response.total;
            this.cdr.detectChanges();
          } else {
            console.error("Invalid response format");
          }
        },
        (error: any) => {
          console.error("Error fetching DFO table list:", error);
        }
      );
  }

  districtListDFO(dist:any){
    this.districtList = [];
    this.loading = true;
    this.adminID = this.authservice.getAdminId();
    this.dfoService.getDFODistrictDetail(dist).subscribe(
      (response:any)=>{
        this.loading = false;
        const distList = response.districtList;
        const districtList = distList.map((r:any)=>({key: r.district, value: r.district}));
        this.districtList = districtList;
      },
      (error)=>{
        console.error(error);
      }
    )
  }

  districtChange(event: any){
    if(event.value !== null){
      this.districts = {district:event.value};
    }
  }
  async mailIdExist(value: string): Promise<boolean> {
    try {
      this.queryParamExistMailId.filters[0].fieldValue = value;
      const payload = this.queryParamExistMailId;

      const response = await this.apiService.isMailIdExistOrNot(payload);

      return response && response.total > 0;
    } catch (error) {
      console.error("Error checking if email exists:", error);
      return false;
    }
  }

  addDFO(payload: addDFO) {
    this.loading = true;
    this.dfoService.createDFO(payload).subscribe(
      (response: any) => {
        
        if (response && response["error"] === false) {
          this.loading = false;
          this.isSlideOverVisible = false;
          // this.getDFOTableData(10, 0, null, this.circle, null);

          this.alertService.show(
            "successNew",
            "topCenter",
            "New DFO added successfully",
            3000
          );

          this.limit = 10;
          this.index = 0;
          this.search_by = "";

          this.getDFOTableData(
            this.limit,
            this.index,
            this.search_by,
            this.circle,
            this.division
          );
          this.initDFOFrom();
        } else if (response && response["error"] === true) {           
           this.alertService.show(
            "dangerNew",
            "topCenter",
            "Failed to add new DFO. Try again.",
            3000
          );
          this.loading = false;
        }
      },
      (error: any,) => {
        this.loading = false;
        const message = error?.error?.message;
        this.alertService.show(
          "dangerNew",
          "topCenter", 
          message ? `${message}` : "Failed to add new DFO. Try again.",
          3000
        );
      }
    );
  }

  editDFO(payload: addDFO, id: number) {
    this.loading = true;
    this.dfoService.updateDFO(payload, id).subscribe(
      (response: any) => {
        this.loading = false;

        if (response && response["error"] === false) {
          this.isSlideOverVisible = false;
          // this.getDFOTableData(10, 0, null, this.circle, null);
          this.initDFOFrom();

          this.alertService.show(
            "successNew",
            "topCenter",
            "DFO updated successfully",
            3000
          );

          this.limit = 10;
          this.index = 0;
          this.search_by = "";

          this.getDFOTableData(
            this.limit,
            this.index,
            this.search_by,
            this.circle,
            this.division
          );
        } else if (response && response["error"] === true) {
          this.alertService.show(
            "dangerNew",
            "topCenter",
            "Failed to updated DFO. Try again.",
            3000
          );
          this.loading = false;
        }
      },
      (error: any) => {
        this.loading = false;
        console.error("Error updated DFO:", error);
        this.alertService.show(
          "dangerNew",
          "topCenter",
          "Failed to updated DFO. Try again.",
          3000
        );
      }
    );
  }

  getDFODetails(id: number) {
    this.loading = true;

    this.dfoService.getDFODetails(id).subscribe(
      (response: any) => {
        if (response) {
          this.loading = false;
          const dfoDetail = response.adminsDetail;
          this.assignValuesToDfoForm(dfoDetail);

          this.dfoService.getDFOList(null, null, null).subscribe((dataList: any) => {
                // Filter active admins from dataList.adminsList
                const activeAdmins = dataList.adminsList.filter(
                  (admin: any) => admin.isActive
                );
                this.isSlideOverVisible = true;
                this.isEditScenario = true;
              });
          // this.masterDataService.getCircleList().subscribe((data: any) => {
          //   this.circleList = data.circleList.map((item: any) => ({
          //     key: item.circle,
          //     value: item.circle,
          //   }));
          //   this.cdr.detectChanges();

          //   const circle = dfoDetail.workLocationCircle;
          //   const dfoId = dfoDetail.adminId;

            // this.dfoService
            //   .getDFOList(null, null, null)
            //   .subscribe((dataList: any) => {
            //     // Filter active admins from dataList.adminsList
            //     const activeAdmins = dataList.adminsList.filter(
            //       (admin: any) => admin.isActive
            //     );

              // this.masterDataService
              //   .getDivisionListByCircle(circle)
              //   .subscribe((data: any) => {
              //     const dataListDivision = data.divisionList.map(
              //       (item: any) => ({
              //         key: item.division,
              //         value: item.division,
              //       })
              //     );

              //     // Pass activeAdmins to filterDivisionList
              //     this.filterDivisionList(
              //       activeAdmins,
              //       dataListDivision,
              //       dfoId
              //     );

              //     this.isSlideOverVisible = true;
              //     this.isEditScenario = true;
            //   });
            //   });
          // });
        } else {
          console.error("Invalid response format", response);
          this.loading = false;
        }
      },
      (error: any) => {
        this.loading = false;
        console.error("Error fetching DFO table list:", error);
      }
    );
  }

  onDeleteDFO(id: number) {
    this.loading = true;
    this.dfoService.deleteDFO(id).subscribe(
      (response: any) => {
        if (response && response["error"] == false) {
          this.loading = false;

          this.limit = 10;
          this.index = 0;
          this.search_by = "";

          this.getDFOTableData(
            this.limit,
            this.index,
            this.search_by,
            this.circle,
            this.division
          );

          this.alertService.show(
            "successNew",
            "topCenter",
            "DFO removed successfully",
            3000
          );
        } else {
          console.error("Invalid response format");
          this.alertService.show(
            "dangerNew",
            "topCenter",
            "Failed to remove DFO. Try again.",
            3000
          );
          this.loading = false;
        }
      },
      (error: any) => {
        console.error("Error removing DFO :", error);
        this.alertService.show(
          "dangerNew",
          "topCenter",
          "Failed to remove DFO. Try again.",
          3000
        );
        this.loading = false;
      }
    );
  }

  // Forms
  initDFOFrom() {
    const adminId = this.authservice.getAdminId();
    // date with time : 2024-02-20 17:37:40
    const currentDate = this.commonService.getCurrentDateTime(1);

    this.dfoForm = this.fb.group({
      roleId: [1, Validators.required],
      adminId: [0],
      firstName: ["", [Validators.required, this.noLeadingSpaceValidator]],
      lastName: [""],
      mobileNumber: [
        "",
        [Validators.required, this.validatorService.indianMobileValidator()],
      ],
      emailId: ['', [Validators.required, Validators.pattern(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/)]],
      department: ["Tamil Nadu Forest Department"],
      workLocationDistrict: ["", [Validators.required]],
      workLocationAddress: [""],
      departmentId: [""],
      updated_on: [currentDate],
      isActive: [false],
      updated_by: [adminId],
    });
    // this.setupValidators();

    this.dfoForm.markAsPristine();
    this.dfoForm.markAsUntouched();

    this.cdr.detectChanges();
  }

  // Custom validator to disallow leading spaces
  noLeadingSpaceValidator(control: AbstractControl): ValidationErrors | null {
    if (control.value && control.value.trimLeft().length !== control.value.length) {
      return { 'leadingSpace': true };
    }
    return null;
  }
  setupValidators() {
    // Get a reference to the email control
    const emailControl = this.dfoForm.get("emailId");

    // Set up dynamic validators based on the form value
    emailControl?.setValidators([
      Validators.email,
      this.validatorService.emailExistValidator(
        this.dfoService,
        this.dfoForm.value.adminId
      ),
    ]);
  }

  // Function to assign values to the dfoForm FormGroup
  assignValuesToDfoForm(obj: any) {
    const adminId = this.authservice.getAdminId();
    // date with time : 2024-02-20 17:37:40
    const currentDate = this.commonService.getCurrentDateTime(1);

    const circle = obj.workLocationCircle;
    const dfoId = obj.adminId;

    this.dfoForm.setValue({
      roleId: 1,
      adminId: obj.adminId || 0,
      firstName: obj.firstName || "",
      lastName: obj.lastName || "",
      mobileNumber: obj.mobileNumber || null,
      emailId: obj.emailId || "",
      department: obj.department || "Tamil Nadu Forest Department",
      workLocationDistrict: obj.workLocationDistrict || "",
      workLocationAddress: obj.workLocationAddress || "",
      departmentId: obj.departmentId || "",
      isActive: obj.isActive || false,
      updated_on: currentDate,
      updated_by: adminId,
    });
    // this.setupValidators();
    this.cdr.detectChanges();
  }

  // Function to map input data to the post method
  mapDataToPostFormat(inputData: any): any {
    return {
      roleId: inputData.roleId,
      firstName: inputData.firstName,
      lastName: inputData.lastName || "",
      mobileNumber: inputData.mobileNumber,
      emailId: inputData.emailId,
      department: inputData.department || "",
      workLocationAddress: inputData.workLocationAddress || "",
      workLocationDistrict: inputData.workLocationDistrict,
    };
  }

  // Function to check if a control has errors
  controlHasErrors(controlName: string): boolean {
    const control = this.dfoForm.get(controlName);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  getErrorMessage(controlName: string): string {
    return this.validatorService.getErrorMessageForControl(
      controlName,
      this.dfoForm
    );
  }

  focusoutEmail(event:any){
    this.dfoForm.get("emailId")?.setValue(event.target.value)
    this.setupValidators();
  }

  // Validation function
  showLeadingSpaceError(): boolean {
    const firstNameControl = this.dfoForm.get('firstName');
    return firstNameControl && firstNameControl.errors && firstNameControl.errors['leadingSpace'];
  }
  
  getErrorMessageForControl(controlName: string): string {
    const control = this.dfoForm.get(controlName);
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
  tabChange(event: any) {
    this.onSelectTabs.emit(event);
    this.router.navigate([event.routerLink]);
  }

  tableOnSearch(event: any) {
    this.search_by = event.target.value;
    this.getDFOTableData(
      this.limit,
      this.index,
      this.search_by,
      this.circle,
      this.division
    );
  }

  addOnClick(event: any) {
    this.initDFOFrom();
    this.isEditScenario = false;
    this.isSlideOverVisible = true;
    this.divisionalList = [];
    this.masterDataService.getCircleList().subscribe((data: any) => {
      this.circleList = data.circleList.map((item: any) => ({
        key: item.circle,
        value: item.circle,
      }));
      this.cdr.detectChanges();
    });
  }

  // onCircleChange(event: any) {
  //   const circle = this.dfoForm.value.workLocationCircle;

  //   const adminId = this.dfoForm.value.adminId;

  //   this.dfoService
  //     .getDFOList(null, null, null, circle, null)
  //     .subscribe((dataList: any) => {
  //       // Filter active admins from dataList.adminsList
  //       const activeAdmins = dataList.adminsList.filter(
  //         (admin: any) => admin.isActive
  //       );

  //       this.masterDataService
  //         .getDivisionListByCircle(circle)
  //         .subscribe((data: any) => {
  //           const dataListDivision = data.divisionList.map((item: any) => ({
  //             key: item.division,
  //             value: item.division,
  //           }));
  //           // Pass activeAdmins to filterDivisionList
  //           this.filterDivisionList(activeAdmins, dataListDivision, adminId);
  //         });
  //     });
  // }

  filterDivisionList(
    activeAdmins: any[],
    division_list: any[],
    id: number | null
  ) {
    // Check if the active admin list is empty

    if (activeAdmins.length === 0) {
      this.divisionalList = division_list;
      return; // Return full division list
    }

    const adminWorkLocations = activeAdmins
      .filter((admin) => admin.admin_id != id)
      .map((admin) => admin.workLocationDistrict);

    this.divisionalList = division_list.filter((division) => {
      return !adminWorkLocations.includes(division.key);
    });

    this.cdr.detectChanges();
  }

  PasswordIconClick(event: any) {
    this.isIconOpen = !this.isIconOpen;

    if (this.isIconOpen) {
      this.icon = "i-[hm--eyeoff]";
      this.inputtype = "password";
      return;
    }
    this.icon = "i-[hm--eye]";
    this.inputtype = "text";
  }

  updateOnClick($event: any) {
    this.dfoForm.markAllAsTouched();
    if (!this.isEditScenario) {
      if (this.dfoForm.valid) {
        const payload = this.mapDataToPostFormat(this.dfoForm.value);
        this.addDFO(payload);
        return;
      } else{
        this.alertService.show(
          "dangerNew",
          "topCenter",
          "Please ensure all required fields are filled in.",
          3000
        );
      }
    }
    if (this.dfoForm.valid) {
      const id = this.dfoForm.value.adminId;

      const resultJson = { ...this.dfoForm.value };

      this.editDFO(resultJson, id);
    }
  }

  cancelOnClick($event: any) {
    this.dfoForm.reset();
    this.isSlideOverVisible = false;
  }

  closeSlideover(event: any) {
    this.isSlideOverVisible = false;
  }

  onPageChange(event: any) {
    this.index = (event.activePage - 1) * event.listPerPage;
    this.limit = event.listPerPage;
    this.getDFOTableData(this.limit, this.index, this.search_by, null, null);
  }

  onPerpagechange(event: any) {
    this.index = 0;
    this.limit = event.listPerPage;
    this.getDFOTableData(this.limit, this.index, this.search_by, null, null);
  }
 
  onMultiIconClink(event: any) {

    this.initDFOFrom();
    this.divisionalList = [];

    const dfoId = event.data.admin_id;

    if (event.type == "edit") {
      this.getDFODetails(dfoId);
    } else if (event.type == "delete") {
      if (event.conformation["isConfirmed"] == true) {
        this.onDeleteDFO(dfoId);
        this.isSlideOverVisible = false;
      }
    }
  }

  openDetailedView(event: any) {
    const type = "User Admin Details page";
    const data = Number(event.admin_id);
    this.detailService.UserDetails(data, type, null);
    this.router.navigate(["/layout/userdetails"]);
  }
  onStatusToggleChange(event: Event) {}
}
