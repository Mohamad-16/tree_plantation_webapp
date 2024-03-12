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

interface NewOrExistData {
  roleId: number;
  firstName: string;
  lastName: string;
  mobileNumber: number | null;
  emailId: string;
  department: string;
  workLocationAddress: string;
  areas: [
    {
      pincode: "";
      district: "";
      area: "";
    }
  ];
  is_active: true;
}

@Component({
  selector: "user-management-ro-component, UserManagementROComponent",
  templateUrl: "./UserManagementRO.component.html",
  styleUrls: ["./UserManagementRO.component.css"],
})
export class UserManagementROComponent implements OnInit, OnDestroy {
  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter();
  newOrExistData: any;

  isIconOpen: boolean = false;
  icon: string = "i-[hm--eyeoff]";
  roleHide:boolean = false;
  inputtype: string = "password";
  limit: number = 10;
  index: number = 0;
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
  divisionList: any;
  totalCount: number = 1;
  search_user_type_id: number | undefined;
  loading: boolean = false;
  pageNo: number = 0;
  pageSize: number = 10;
  areaList: any[] = [];
  circleList: any[] = [];
  rangeList: any[] = [];
  roleList: any = [
    {
      roleId: 2,
      roleName: "RO",
    },
  ];
  data: NewOrExistData = {
    roleId: 2,
    firstName: "", // mandatory
    lastName: "",
    mobileNumber: null,
    emailId: "", // mandatory
    // mandatory
    department: "Tamilnadu Forest Department", //organization name  - may be it is default and fixed value
    // user_id - how to handle this user id > auto generator or ..
    areas: [
      {
        pincode: "",
        district: "",
        area: "",
      },
    ],
    is_active: true,
    workLocationAddress: "",
  };
  constructor(
    private router: Router,
    private apiService: ApiService,
    private cdr: ChangeDetectorRef,
    private commonService: CommonService,
    private validService: ValidateService,
    private authservice: AuthService,
    private detailService: DetailService,
    private alertService: AlertService,
    private roService: RoService,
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
      name: "Range Officer",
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
      columnName: "Location",
      dataField: "workLocationDistrict",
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
    this.getROList(10, 0, null,'','');
    this.InicialsetValue();
    this.initROFrom();
    this.checkRole();
  }

  // add RO area function

  addROAreas($event: any) {
    if (this.areas != null) {
      if (this.isEditScenario) {
        const newarea = {
          pincode: this.areas.pincode,
          area: this.areas.area,
          district: this.areas.district,
          officerAreaId: 0,
        };
        this.ListOfArea.push(newarea);
        this.cdr.detectChanges();
        this.areas = null;
        return;
      } else {
        const newarea = {
          pincode: this.areas.pincode,
          area: this.areas.area,
          district: this.areas.district,
        };
        this.ListOfArea.push(newarea);
        this.cdr.detectChanges();
        this.areas = null;
      }
    }
  }

  //set values in the circle & division
  InicialsetValue(){
    this.circleList = [];
    this.divisionList = [];
    this.rangeList = [];
    // let loginData = this.authservice.getUserData();
    // this.circleList = [{
    //   key:loginData.adminsDetail.workLocationAddress,
    //   value: loginData.adminsDetail.workLocationAddress
    // }];
    
    // this.divisionList = [{
    //   key: loginData.adminsDetail.workLocationDistrict,
    //   value: loginData.adminsDetail.workLocationDistrict
    // }];

    // this.rangeList =[{
    //   key: loginData.adminsDetail.workLocationDistrict,
    //   value: loginData.adminsDetail.workLocationDistrict
    // }]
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

  async detailsPageLoad(event: any) {
    const type = "User RO page Details";
    const data = Number(event.admin_id);
    // await this.areaListPayload(data);   // details page pending
    this.detailService.UserDetails(data, type, this.ListOfArea);
    this.router.navigate(["/layout/userdetails"]);
  }

  // Forms

  initROFrom() {
    const adminId = this.authservice.getAdminId()
    // date with time : 2024-02-20 17:37:40
    const currentDate = this.commonService.getCurrentDateTime(1);

    this.roForm = this.fb.group({
      roleId: [2, Validators.required],
      firstName: ["", Validators.required],
      lastName: [""],
      mobileNumber: [
        "",
        [Validators.required, this.validService.indianMobileValidator()],
      ],
      emailId: ["", [Validators.required, Validators.email]],
      department: ["Tamil Nadu Forest Department"],
      workLocationDistrict: ["", Validators.required],  //this.divisionList[0].key
      workLocationCircle: ["", Validators.required],  //this.circleList[0].key
      departmentId: [null],
      workLocationArea: ["", Validators.required],
      workLocationAddress: [""],
      updated_on: [currentDate],
      isActive: [true],
      updated_by: [adminId],
      adminId: [null],
    });
    this.roForm.markAsPristine();
    this.roForm.markAsUntouched();
    this.cdr.detectChanges();
  }

  //check role 

  checkRole(){
    let roleID = this.authservice.getAdminRoleID();    
    if(roleID === 3){
      this.roleHide = true;
      this.columnList = this.columnList.filter(column => column.type !== "Action");
      this.tabList.push({
        name: "DFO",
        routerLink: "layout/usermanagementadmin",
        current: false,
      }as any);
    }else{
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

  assignValuesToRoForm(obj: any) {
    const adminId1 = this.authservice.getAdminId()
    const currentDate = this.commonService.getCurrentDateTime(1);
    // const district = obj.workLocationDistrict;
    // const area = obj.workLocationArea;

    this.roForm.setValue({
      roleId: 2,
      adminId: obj.admin_id,
      firstName: obj.firstName || "",
      lastName: obj.lastName || "",
      mobileNumber: obj.mobileNumber || null,
      emailId: obj.emailId || "",
      department: obj.department || "Tamil Nadu Forest Department",
      // workLocationDistrict: district || "",
      // workLocationArea: area || "",
      // workLocationCircle: obj.workLocationCircle,
      workLocationAddress: obj.workLocationAddress || "",
      isActive: obj.isActive || false,
      departmentId: obj.departmentId,
      updated_on: currentDate,
      updated_by: adminId1,
    });

    this.cdr.detectChanges();
  }

  // details page api call

  async getRODetails(data: any) {
    try {
      const response = await this.apiService.getFieldOfficer(data);

      const roDetail = response.officerAreasList;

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
      this.isSlideOverVisible = true;
      this.isEditScenario = true;

      this.divisionListSet();
      this.assignValuesToRoForm(event.data);

      // this.getRODetails(payload)
    } else if (event.type == "delete") {
      this.onDeleteRO(roId);
    }
  }

  divisionListSet() {
    let divisionKey = this.divisionList[0].key;
    let rangeKey = this.rangeList[0].key;
    this.loading = true;
    this.masterDataService.getDivisionList().subscribe(
      (response) => {
        this.loading = false;
        let division = response.divisionList;
          this.divisionList = [];
          division.forEach((data:any)=>{
            this.divisionList.push({ "key": data.division, "value": data.division })
          });
        this.roForm.get('workLocationDistrict')?.setValue(divisionKey)
      },
      (error) => {
        console.error(error); // Handle error
      }
    );
      /// range api waiting for the assign and set the dropdown

    // this.getDistrictArea(payload);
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
      const response = await this.apiService.deleteRO(payload, id);
      this.isSlideOverVisible = false;
      this.getROList(10, 0, null,'','');
    } catch (error) {
      console.error("Error deleting DFO", error);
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

  async getDistrictArea(data: any) {
    try {
      const response = await this.apiService.getFieldOfficer(data);
      // Check if response is defined and contains saplinglist
      this.ListOfArea = [];
      if (
        response &&
        response.officerAreasList &&
        Array.isArray(response.officerAreasList)
      ) {
        response.officerAreasList.forEach((ele: any) => {
          const obj = {
            pincode: Number(ele.pincode),
            district: ele.district,
            area: ele.area,
            officerAreaId: Number(ele.officerAreaId)
              ? Number(ele.officerAreaId)
              : 0,
          };
          this.ListOfArea.push(obj);
          this.cdr.detectChanges();
        });
      } else {
        console.error(
          "Invalid or missing officerAreasList property in API response"
        );
      }
    } catch (error) {
      // Handle error here
      console.error("Error fetching sapling table list:", error);
    }
  }

  // control error fucntion

  controlHasErrors(controlName: string): boolean {
    const control = this.roForm.get(controlName);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  // Validation function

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
    this.getROList(this.limit, this.index, this.search_by,"","");
  }

  editIconClick(event: any) {
    this.isEditScenario = true;
    this.isSlideOverVisible = !this.isSlideOverVisible;
  }

  pincodeChange(event: any) {
    if (event.toString().length == 6) {
      this.areas = {
        pincode: event,
        district: "",
        area: "",
      };
      this.updateAddButtonState();
      this.getDistrictAreaBypincode(event);
    }
  }
  isValid(): boolean {
    return !!this.areas && this.pincode !== null && this.pincode > 0;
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
    this.getROList(this.limit, this.index, null,"","");
  }

  onPerpagechange(event: any) {
    this.index = 0;
    this.limit = event.listPerPage;
    this.getROList(this.limit, this.index, null,"","");
  }

  // delete function

  async deleteButtonClick(event: any) {
    const { district, area, pincode, officerAreaId } = event.data;

    // Filter out the item that matches the provided saplingId, saplingName, and quantity
    const updatedList = this.ListOfArea.filter(
      (item) =>
        item.pincode !== pincode ||
        item.area !== area ||
        item.district !== district
    );

    if (event.type === "delete") {
      const adminID = this.authservice.getAdminId()
      const currentDate = this.commonService.getCurrentDateTime(1);

      const payload = {
        is_deleted: true, // true only
        updated_by: adminID, // admin id
        updated_on: currentDate, // time stamp format
      };
      if (officerAreaId != 0) {
        const response = await this.apiService.userROareaDelete(
          officerAreaId,
          payload
        );
        if (response && response["error"] == false) {
          this.ListOfArea = updatedList;
          this.cdr.detectChanges();
          return;
        }
      }
      this.ListOfArea = updatedList;
      this.cdr.detectChanges();
    } else if (event.type === "edit") {
      this.ListOfArea = updatedList;
      this.cdr.detectChanges();

      this.areas = {
        pincode: pincode,
        area: area,
        district: district,
      };
    }
  }

  areaChange(event: any) {
    if (this.areas !== null) {
      // Assuming 'event' contains the selected area object
      this.areas!.area = event.valuekey;
      this.updateAddButtonState();
      // this.getDistrictArea(event);
    }
  }

  districtChange(event: any) {
    // Assuming 'event' contains the selected district object
    if (this.areas !== null) {
      // Assuming 'event' contains the selected area object
      this.areas!.district = event.valuekey;
      this.updateAddButtonState();
      // this.getDistrictArea(event);
    }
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
      workLocationArea: inputData.workLocationArea,
      workLocationCircle: inputData.workLocationCircle,
      workLocationAddress: inputData.workLocationAddress || "",
      areas: this.ListOfArea || [],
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
      areas: this.ListOfArea || [],
      isActive: inputData.isActive,
    };
  }

  //update RO function

  async updateOnClick($event: any) {
    this.roForm.markAllAsTouched();

    if (!this.isEditScenario) {
      if (this.roForm.valid) {
        const payload = this.mapDataToPostFormat(this.roForm.value);

        this.createRO(payload).subscribe((isSuccess) => {
          if (isSuccess) {
            this.isSlideOverVisible = false;
            this.roForm.reset();
  
            // Create Successfully alert box
            const messageType = "successNew";
            const position = "topCenter";
            const message = "New RO added successfully";
            this.alertService.show(messageType, position, message, 3000);
  
            this.getROList(10, 0, null, "", "");
          } else {
            // Add error message alert box
            const messageType = "dangerNew";
            const position = "topCenter";
            const message = "Failed to add RO details. Please try again later.";
            this.alertService.show(messageType, position, message, 3000);
          }
        });
      }
    }
    if (this.roForm.valid && this.isEditScenario) {
      const id = this.roForm.value.adminId;
      const payload = this.mapupdateFormat(this.roForm.value);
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
          this.roForm.reset();
          this.ListOfArea = [];
          const messageType = "successNew";
          const position = "topCenter";
          const message = "Update RO details successfully";
          this.alertService.show(messageType, position, message, 3000);
          this.getROList(10, 0, null,"","");
        }else {
          // Update error alert box
          const messageType = "dangerNew";
          const position = "topCenter";
          const message = "Failed to update RO details.";
          this.alertService.show(messageType, position, message, 3000);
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
