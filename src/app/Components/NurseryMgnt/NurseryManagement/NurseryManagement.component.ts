import { Component, OnDestroy, OnInit } from "@angular/core";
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
  adminData:any[]=[];
  roleHide:boolean = false;
  isSlideOverOpen: boolean= false;
  nurseryForm!: FormGroup;
  dataList: any[] = [];
  editID: any;
  getIndex: number = 0;
  editSenario: boolean = false;
  searchValue = "";
  loading: boolean = false;
  saplingDataList: any[] = [];
  adminID: number = 0;
  selectedSapling: any;
  nurserySaplingDataList: any[] = [];
  quantity: number | null = null;
  submitted: boolean = false;
  checklatLng:boolean = true;
  limit = 10;
  pageList = [10, 25, 50, 75, 100];
  total = 0;
  circleList: CircleItem[] = [];
  divisionList: CircleItem[] = [];
  rangeList: CircleItem[] = [];
  rangeOfficerList: any[]=[];
  defaultDivision:string="";
  defaultCircle:string="";

  constructor(
    private http: HttpClient,
    private apiService: ApiService,
    private route: Router,
    private fb: FormBuilder,
    private nurseryService: NurseryService,
    private authservice: AuthService,
    private commonService: CommonService,
    private alertService: AlertService,
    private validService: ValidateService,
    private userService: UserService,
    private roService: RoService
  ) {}

  // Sapling Table column List

  saplingList = [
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
      dataField: "totalQuantity",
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
      columnName: "Circle",
      dataField: "circle",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Division",
      dataField: "workLocationDistrict",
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
      type: "badge",
      columnName: "Approval Status",
      dataField: "isActive",
      columnIcon: "",
      isSorting: true,
      isAction: true,
    }
  ];


  // ngOnInit Function call

  async ngOnInit() {
    this.adminID = this.authservice.getAdminId()
    this.InicialForm();
    this.checkRole();
    await this.InicialsetValue();
    this.getNurseryList();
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
      division: [""],
      circle: [""],
      range: ["", Validators.required],
      latLng: ["", Validators.required],
      addressLine1: [""],
      rangeOfficer:["",Validators.required],
      updated_by: [this.adminID],
    });
    this.nurseryForm.markAsPristine();
    this.nurseryForm.markAsUntouched();
  }

    //set values in the circle & division
    InicialsetValue() {
      return new Promise<void>((resolve, reject) => {
        this.circleList = [];
        this.divisionList = [];
        this.rangeList = [];
        this.adminID = this.authservice.getAdminId();
        this.userService.UserRODFODetils(this.adminID).subscribe(
          (response: any) => {          
            this.adminData.push(response.adminsDetail);
            if (Array.isArray(this.adminData)) {
              const admin = this.adminData[0];
              this.circleList = [{
                key: admin.workLocationCircle,
                value: admin.workLocationCircle
              }];
              this.divisionList = [{
                key: admin.workLocationDistrict,
                value: admin.workLocationDistrict
              }];                  
              this.getRangeData(admin.workLocationDistrict);
              this.defaultCircle = admin.workLocationCircle;
              this.defaultDivision = admin.workLocationDistrict;              
              resolve();
            }      
            else{
              reject();
            }    
          },
          (error) => {
            reject();
            console.error(error, 'details page error');
          }
        );
      });
    }
    
    getRangeData(division:any){
      this.loading = true;
      this.roService.divisionbyRange(division).subscribe(
        (response) => {          
          this.loading = false;
          const demoRange = response.rangeList;
          const rangeList = demoRange.map((r:any) => ({ key: r.range, value: r.range }));
          this.rangeList = rangeList;
        },
        (error) => {
          console.error(error);
        }
      )
    }

  // check & change role by ID

  checkRole(){
    let roleID = this.authservice.getAdminRoleID();
    if(roleID === 3){
      this.roleHide = true;
      this.columnList = this.columnList.filter(column => column.type !== "multiActionIcon");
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

  transformArrayToObjects(arr: string[]): { key: string; value: string }[] {
    return arr.map((item, index) => ({
      key: (index + 1).toString(),
      value: item,
    }));
  }

  FilterIcon(event: any) {    
    if (!this.isSlideOverOpen) {
      this.isSlideOverOpen = true;
    }
  }

  closeSlide(event: any) {
    // Reset the flag once the slide-over is closed
    this.isSlideOverOpen = false;
  }

  closeSlides() {
    this.isSlideOverOpen = false; //  flag to close the slide-over component
  }


  // Get Nursery List Function

  async getNurseryList() {
    const payload = {
      index: this.getIndex,
      limit: this.limit,
      orderByTable: "nurseries",
      orderByField: "nurseryId",
      sort: "desc",
      searchBy :this.searchValue ? this.searchValue : "",
      circle: this.defaultCircle ? this.defaultCircle : "",
      division: this.defaultDivision ? this.defaultDivision : "",
      ranges: "",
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

  // Add nursery Event

  AddNurseryClick(event: any) {
    this.isSlideOverVisible = !this.isSlideOverVisible;
    let payload: QueryParam = {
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
    this.getSaplingList(payload);
  }

  // Search Event

  tableOnSearch(event: any) {
    this.searchValue = event.target.value;
    this.getNurseryList();
  }

  // Lat and Lng Event

  latlngCheck(event: any) {
    if(event){
      this.checklatLng = false;
    }
    else{ 
      this.checklatLng = true;
    }
  }

  // Edit and Delete button

  editDeleteClick(event: any) {
    // edit senario

    if (event.type === "edit") {
      this.editSenario = true;
      this.isSlideOverVisible = true;
      this.mapDataEditFormat(event.data);

      this.circleList = [
        {
          key: event.data.district,
          value: event.data.district,
        },
      ];

      this.divisionList = [
        {
          key: event.data.district,
          value: event.data.district,
        },
      ];

      this.rangeList = [
        {
          key: event.data.area,
          value: event.data.area,
        },
      ];

      this.editID = Number(event.data.nurseryId);

      const circle = this.nurseryForm.get("circle");
      if (circle) {
        circle.setValue(this.circleList?.[0]?.key);
      }

      const division = this.nurseryForm.get("division");
      if (division) {
        division.setValue(this.divisionList?.[0]?.key);
      }

      const range = this.nurseryForm.get("range");
      if (range) {
        range.setValue(this.rangeList?.[0]?.key);
      }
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
                  saplingName: data.saplingName,
                  totalQuantity: data.totalQuantity,
                };
                this.nurserySaplingDataList.push(obj);
              });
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
            }
            this.getNurseryList();
          },
          (error: any) => {
            console.error(error, "error");
          }
        );
      }
      
     
    }
  }

  // pagination function

  async pageOnChange(event: any) {
    this.getIndex = (event.activePage - 1) * event.listPerPage;
    this.limit = event.listPerPage;
    await this.getNurseryList();
  }

  onPerpagechange(event: any) {
    this.getIndex = 0;
    this.limit = event.listPerPage;
    this.getNurseryList();
  }

  mapDataEditFormat(event: any) {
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
    this.nurseryForm.get('division')?.setValue(event.workLocationDistrict);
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
              "fieldName": "district",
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


      this.roService.getFieldOfficer(payload).subscribe(
        (response) => {
          const rangeofficedata = response.officerAreasList;
          this.rangeOfficerList = rangeofficedata.map((data: any) => {
            return {
              key: Number(data.adminId),
              value: `${data.firstName} ${data.lastName}`,
            };
          });          
        },
        (error) => {
          console.error(error,'error');
        }
      )   
  }

  // Add Nursery Function

  onSubmit() {
    this.nurseryForm.markAllAsTouched();
    this.submitted = true;
    let newArray = this.nurserySaplingDataList.map((item: any) => {
      const { saplingName, ...rest } = item;
      return rest;
    });
    this.nurserySaplingDataList = [];
    this.nurserySaplingDataList = newArray.flat();
    this.nurseryForm.get('circle')?.setValue(this.circleList[0].value);          
    this.nurseryForm.get('division')?.setValue(this.divisionList[0].value);
    if (this.nurseryForm.valid) {
      
      let payload = this.mapDataToPostFormat(this.nurseryForm.value);
      this.loading = true;
      this.nurseryService.addNursery(payload).subscribe(
        (response: any) => {
          if (!response.error) {
            this.loading = false;
            this.nurseryForm.reset();
            const messageType = "successNew"; // Example message type
            const position = "topCenter"; // Example position
            const message = "New nursery added successfully."; // Dynamic message
            this.alertService.show(messageType, position, message, 3000);
          } else {
            const messageType = "dangerNew"; // Example message type
            const position = "topCenter"; // Example position
            const message = "Failed to add nursery. Try again."; // Dynamic message
            this.alertService.show(messageType, position, message, 5000);
          }
          this.isSlideOverVisible = false;
          this.cancelOnClick(response);
          this.getNurseryList();
        },
        (error: any) => {
          console.error(error, "error");
          this.loading = false;
        }
      );
    }
  }

  // Function to map input data to the post method

  mapDataToPostFormat(inputData: any): any {
    // const latLngParts = inputData.latLng.split(',');
    // const latitude = parseFloat(latLngParts[0].trim());
    // const longitude = parseFloat(latLngParts[1].trim());
    return {
      nurseryName: inputData.nurseryName || "",
      owner: inputData.owner || "",
      emailId: inputData.email || "",
      mobileNumber: Number(inputData.mobileNumber),
      addressLine1: inputData.addressLine1,
      addressLine2: inputData.addressLine2 ? inputData.addressLine1 : "",
      circle: inputData.circle,
      district: inputData.division,
      area: inputData.range,
      // latitude: latitude,
      // longtitude: longitude,
      geo: { 
        "lat": null,
        "long": null 
      }, 
      isActive: inputData.isActive,
      saplingDetails: this.nurserySaplingDataList,
      rangeOfficerId: this.rangeOfficerList[0].key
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

  circleChange(event: any) {}
  divisionChange(event: any) {}
  rangeChange(event: any) {
    this.nurseryForm.get('division')?.setValue(this.divisionList[0].value);
    this.nurseryForm.get('range')?.setValue(event.value);
    this.getRangeOfficer();
  }

  closeSlideover(event: any) {
    this.isSlideOverVisible = false;
  }

  // cancel button function

  cancelOnClick(event: any) {
    this.nurseryForm.reset();
    this.submitted = false;
    this.editSenario = false;
    this.isSlideOverVisible = false;
  }

  // get sapling function

  async getSaplingList(payload: QueryParam) {
    try {
      const response = await this.apiService.getSablingsList(payload);
      // Check if response is defined and contains saplinglist
      if (response) {
        this.saplingDataList = [];
        this.saplingDataList = response.saplingsList;
      } else {
        // Handle the case when response is undefined or saplinglist is not present
        console.error("Invalid response format");
      }
    } catch (error) {
      // Handle error here
      console.error("Error fetching sapling table list:", error);
    }
  }

  // Update Nursery function

  async updateData() {
    this.submitted = true;
    if (this.nurseryForm.valid) {
      let payload = this.mapDataToPostFormat(this.nurseryForm.value);
      this.loading = true;
      this.nurseryService.nurseryUpdate(this.editID, payload).subscribe(
        (response: any) => {
          if (!response.error) {
            this.loading = false;
            this.nurseryForm.reset();
            const messageType = "successNew"; // Example message type
            const position = "topCenter"; // Example position
            const message = "Update nursery successfully."; // Dynamic message
            this.alertService.show(messageType, position, message, 3000);
          } else {
            const messageType = "dangerNew"; // Example message type
            const position = "topCenter"; // Example position
            const message = "Failed to update nursery. Try again."; // Dynamic message
            this.alertService.show(messageType, position, message, 5000);
          }
          this.isSlideOverVisible = false;
          this.cancelOnClick(response);
          this.getNurseryList();
        },
        (error: any) => {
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
      // Parse the event value to an integer and update the quantity
      this.quantity = parseInt(event);

      // Update button state when quantity changes
      // this.updateAddButtonState();
    }
  }

  // add Sapling function

  addSapling($event: any) {
    if (this.selectedSapling && this.quantity !== null && this.quantity > 0) {
      // Add your logic to add the sapling and quantity to the list
      const newSapling = {
        saplingId: Number(this.selectedSapling.saplingId),
        saplingName: this.selectedSapling.saplingName,
        totalQuantity: this.quantity,
      };

      this.nurserySaplingDataList.push(newSapling);

      // Clear inputs after adding
      this.selectedSapling = null;
      this.quantity = null;

      // this.updateAddButtonState();
    }
  }

  isValid(): boolean {
    return (
      !!this.selectedSapling && this.quantity !== null && this.quantity > 0
    );
  }

  isExisting(): boolean {
    // Check if the selected sapling is already present in the scheme sapling list
    const existingSapling = this.nurserySaplingDataList.find(
      (item: any) => item.saplingId === this.selectedSapling?.saplingId
    );
    // Return true if the sapling already exists, otherwise return false
    return !!existingSapling;
  }

  // sapling delete function

  async deleteButtonClick(event: any) {
    const { saplingId, saplingName, totalQuantity, schemeSaplingId } =
      event.data;

    // Filter out the item that matches the provided saplingId, saplingName, and quantity
    const updatedList = this.nurserySaplingDataList.filter(
      (item) =>
        item.saplingId !== saplingId || item.totalQuantity !== totalQuantity
    );

    if (event.type === "delete") {
      const adminID = this.authservice.getAdminId()
      const currentDate = this.commonService.getCurrentDateTime(1);

      const deletePayload = {
        is_deleted: true, // true only
        updated_by: adminID, // admin id
        updated_on: currentDate, // time stamp format
      };
      if (schemeSaplingId != 0) {
        // const response = await this.apiService.deleteSchemes(deletePayload, schemeSaplingId)
        // if (response && response['error'] == false) {
        //   this.nurserySaplingDataList = updatedList;
        //   // this.cdr.detectChanges()
        //   return
        // }
      }
      this.nurserySaplingDataList = updatedList;
      // this.cdr.detectChanges()
    } else if (event.type === "edit") {
      this.nurserySaplingDataList = updatedList;
      // this.cdr.detectChanges()

      this.selectedSapling = {
        saplingId: saplingId,
        saplingName: saplingName,
      };
      this.quantity = totalQuantity;
    }
  }
  clearSapling(event:any){
    if(event){
      this.selectedSapling = null;
    }
  }

  ngOnDestroy(): void {
    this.roleHide = false;
  }
}
