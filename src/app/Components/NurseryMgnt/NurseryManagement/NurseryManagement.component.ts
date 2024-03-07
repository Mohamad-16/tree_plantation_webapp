import { Component, OnInit } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { ApiService } from "@app/api.service";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { AuthService } from "@app/Services/Common/auth.service";
import { CommonService } from "@app/Services/Common/common.service";
import { QueryParam } from "@app/Interface/QueryParams/query-param";
import { NurseryService } from "@app/Services/NurseryMgnt/nursery.service";
import { AlertService } from "@app/Services/Common/alert.service";

interface PincodeData {
  pincode: number;
  postOfficeName: string;
  area: string;
  district: string;
  state: string;
  isActive: boolean;
  districtList: string[];
  areaList: string[];
}

@Component({
  selector: "nursery-management-component, NurseryManagementComponent",
  templateUrl: "./NurseryManagement.component.html",
  styleUrls: ["./NurseryManagement.component.css"],
})
export class NurseryManagementComponent implements OnInit {
  isSlideOverVisible = false;
  myForm!: FormGroup;
  pincodeData: PincodeData | null = null;
  areaList: any;
  districtList: any;
  dataList: any[] = [];
  areaValue: any;
  editID: any;
  getIndex: number = 0;
  editSenario: boolean = false;
  searchValue = "";
  loading: boolean = false;
  saplingDataList: any[] = [];
  adminID: number = 0;
  required_pincode: boolean = false;
  requiredMsg: any = "";
  requiredMsgPincode: any = "";
  requiredMsgDistrict: any = "";
  requiredlatlng: any = "";
  requiredMsgArea: any = "";
  requiredMsgRangeOfficer: string = "";
  rangeOfficerList: any;
  selectedSapling: any;
  nurserySaplingDataList: any[] = [];
  quantity: number | null = null;
  submitted: boolean = false;
  limit = 10;
  pageList = [10, 25, 50, 75, 100];
  total = 0;

  constructor(
    private http: HttpClient,
    private apiService: ApiService,
    private route: Router,
    private fb: FormBuilder,
    private nurseryService: NurseryService,
    private authservice: AuthService,
    private commonService: CommonService,
    private alertService: AlertService
  ) {
    this.myForm = this.fb.group({
      nurseryName: ["", Validators.required],
      is_active: [true],
      ownerName: [""],
      mobileNumber: [
        "",
        Validators.compose([
          Validators.minLength(10),
          Validators.maxLength(10),
          Validators.required,
        ]),
      ],
      email: ["", Validators.compose([Validators.email, Validators.required])],
      pinCode: [
        "",
        Validators.compose([
          Validators.required,
          Validators.minLength(6),
          Validators.maxLength(6),
        ]),
      ],
      district: ["", Validators.required],
      area: ["", Validators.required],
      latLng: ["", Validators.required],
      address: [""],
      rangeOfficer: ["", Validators.required],
    });
  }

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
      type: "text",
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
      columnName: "Mobile No",
      dataField: "mobileNumber",
      type: "number",
      isSorting: false,
    },
    {
      type: "badge",
      columnName: "Approval Status",
      dataField: "is_active",
      columnIcon: "",
      isSorting: true,
      isAction: true,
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

  // ngOnInit Function call

  ngOnInit(): void {
    this.adminID = this.authservice.getUserData().adminsDetail.adminId;
    this.getNurseryList();
  }

  // Get Nursery List Function

  async getNurseryList() {
    this.dataList = [];
    try {
      const payload = {
        index: this.getIndex,
        limit: this.limit,
        orderByTable: "nurseries",
        orderByField: "nurseryId",
        sort: "desc",
        aggregator: "or",
        filters: [
          {
            tableName: "nurseries",
            fieldName: "nurseryName",
            operator: "Ilike",
            fieldValue: this.searchValue ? this.searchValue : "",
          },
          {
            tableName: "nurseries",
            fieldName: "owner",
            operator: "Ilike",
            fieldValue: this.searchValue ? this.searchValue : "",
          },
        ],
      };
      this.loading = true;
      const totalData = await this.apiService.getNurseryList(payload);
      let nurseryValue = totalData.nurseriesList;
      this.total = totalData.total;
      this.loading = false;
      if (nurseryValue && Array.isArray(nurseryValue)) {
        nurseryValue.forEach((data: any) => {
          const city = data.city || "";
          const district = data.district || "";
          const sub = `${city && district ? city + ", " : city}${district}`;
          const newObj = {
            nurseryID: Number(data.nurseryId),
            nurseryName: data.nurseryName || "-",
            subText: sub || "-",
            owner: data.owner || "-",
            mobileNumber: data.mobileNumber || "-",
            is_active: data.isActive,
            addressLine1: data.addressLine1,
            addressLine2: data.addressLine2,
            adminId: data.adminId,
            area: data.area,
            createdBy: data.createdBy,
            district: data.district,
            email: data.emailId,
            fullName: `${data.firstName} ${data.lastName}`,
            latitude: data.latitude,
            longtitude: data.longtitude,
            pincode: data.pincode,
            rangeOfficerId: data.rangeOfficerId,
            updatedBy: this.adminID,
            nurseryNameTamil: data.nurseryNameTamil,
            workLocationPincode: data.workLocationPincode,
          };
          this.dataList.push(newObj);
        });
      }
    } catch (error) {
      console.error(error, "error");
    }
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

  // area change event

  areaChange(event: any, subName: any) {
    if (subName == "internal") {
      if (event?.value != "") {
        this.areaValue = event?.value;
        this.rangeOfficer();
      }
      return;
    }
    this.areaValue = event;
    this.rangeOfficer();
    this.isFormControlCheck("area", "Area");
  }

  // Lat and Lng Event

  latlngCheck(event: any) {
    // console.log(event.target.value);
  }

  // Edit and Delete button

  async buttonClick(event: any) {
    // edit senario

    if (event.type === "edit") {
      this.editSenario = true;
      this.isSlideOverVisible = true;
      const myFormValue = mapEventToMyForm(event.data);
      this.myForm.setValue(myFormValue);
      function mapEventToMyForm(event: any) {
        return {
          nurseryName: event.nurseryName || "",
          is_active: event.is_active || "",
          ownerName: event.owner || "",
          mobileNumber: event.mobileNumber || "",
          email: event.email || "",
          pinCode: event.pincode || "",
          district: {
            key: event.district,
            value: event.district,
          },
          area: {
            key: event.area,
            value: event.area,
          },
          address: event.addressLine1 || "",
          rangeOfficer: event.fullName || "",
          latLng: "",
        };
      }

      this.areaList = [
        {
          key: event.data.area,
          value: event.data.area,
        },
      ];

      this.districtList = [
        {
          key: event.data.district,
          value: event.data.district,
        },
      ];

      this.rangeOfficerList = [
        {
          key: Number(event.data.adminId),
          value: event.data.fullName,
        },
      ];

      this.editID = event.data.nurseryID;

      const area = this.myForm.get("area");
      if (area) {
        area.setValue(this.areaList?.[0]?.key);
      }

      const district = this.myForm.get("district");
      if (district) {
        district.setValue(this.districtList?.[0]?.key);
      }

      const rangeOff = this.myForm.get("rangeOfficer");
      if (rangeOff) {
        rangeOff.setValue(this.rangeOfficerList?.[0]?.key);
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
      let response = await this.apiService.getNurserySaplingList(payload);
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
    }

    //delete senario

    if (event.type === "delete") {
      const id = event.data.nurseryID;

      let deleted = await this.apiService.nurseryDelete(id);
      if (!deleted.error) {
        this.myForm.reset();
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
      await this.getNurseryList();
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

  // Range Officer

  async rangeOfficer() {
    let payload = {
      index: 0,
      limit: 10,
      orderByTable: "officerAreas",
      orderByField: "officerAreaId",
      sort: "desc",
      aggregator: "and",
      filters: [
        {
          tableName: "officerAreas",
          fieldName: "pincode",
          operator: "=",
          fieldValue: this.pincodeData?.pincode,
        },
        {
          tableName: "officerAreas",
          fieldName: "area",
          operator: "like",
          fieldValue: this.areaValue,
        },
        {
          tableName: "admins",
          fieldName: "isActive",
          operator: "=",
          fieldValue: true,
        },
        {
          tableName: "admins",
          fieldName: "isDeleted",
          operator: "=",
          fieldValue: false,
        },
      ],
    };

    try {
      let getFO = await this.apiService.getFieldOfficer(payload);
      let fieldofficerData = getFO.officerAreasList;
      if (fieldofficerData && Array.isArray(fieldofficerData)) {
        this.rangeOfficerList = fieldofficerData.map((data: any) => {
          return {
            key: Number(data.adminId),
            value: `${data.firstName} ${data.lastName}`,
          };
        });
      } else {
        // Handle the case when fieldofficerData is undefined or not an array
        console.error("Error: fieldofficerData is undefined or not an array");
      }
    } catch (error) {
      console.error(error, "error");
    }
  }

  // Add Nursery Function

  async onSubmit() {
    this.submitted = true;
    let newArray = this.nurserySaplingDataList.map((item: any) => {
      const { saplingName, ...rest } = item;
      return rest;
    });
    this.nurserySaplingDataList = [];
    // this.nurserySaplingDataList.push(newArray)
    this.nurserySaplingDataList = newArray.flat();

    if (this.myForm.valid) {
      let payload = {
        nurseryName: this.myForm.get("nurseryName")?.value,
        owner: this.myForm.get("ownerName")?.value,
        emailId: this.myForm.get("email")?.value,
        mobileNumber: Number(this.myForm.get("mobileNumber")?.value),
        addressLine1: this.myForm.get("address")?.value,
        addressLine2: "",
        workLocationPincode: Number(this.myForm.get("pinCode")?.value),
        area: this.myForm.get("area")?.value,
        district: this.myForm.get("district")?.value,
        rangeOfficerId: this.rangeOfficerList[0].key,
        isActive: this.myForm.get("is_active")?.value,
        saplingDetails: this.nurserySaplingDataList,
      };
      try {
        let addNew = await this.apiService.addNursery(payload);
        if (!addNew.error) {
          this.myForm.reset();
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
        this.cancelOnClick(addNew);
        await this.getNurseryList();
      } catch (error) {
        console.error(error);
      }
    }
  }

  // Form control check function

  isFormControlCheck(key: string, name: string): boolean {
    const control = this.myForm.get(key);
    if (
      control?.invalid &&
      (control.touched || control.dirty || this.submitted)
    ) {
      switch (key) {
        case "nurseryName":
          this.requiredMsg = `The ${name} is required`;
          break;
        case "mobileNumber":
          if (control.errors?.["required"]) {
            this.requiredMsg = `The ${name} is required`;
          } else {
            this.requiredMsg = `Please enter a valid 10-digit mobile number`;
          }
          break;
        case "email":
          if (control.errors?.["required"]) {
            this.requiredMsg = `The ${name} is required`;
          } else if (control.errors?.["email"]) {
            this.requiredMsg = `Please enter a valid email address`;
          }
          break;
        case "pinCode":
          if (control.errors?.["required"]) {
            this.requiredMsgPincode = `The ${name} is required`;
          } else if (
            control.errors?.["minlength"] ||
            control.errors?.["maxlength"]
          ) {
            this.requiredMsgPincode = `Please enter a 6-digit pincode`;
          }
          break;
        case "district":
          this.requiredMsgDistrict = `The ${name} is required`;
          break;
        case "area":
          this.requiredMsgArea = `The ${name} is required`;
          break;
        case "rangeOfficer":
          this.requiredMsgRangeOfficer = `The ${name} is required`;
          break;
        case "latLng":
          this.requiredlatlng = `The ${name} is required`;
          break;
        default:
          break;
      }
      return true;
    } else {
      switch (key) {
        case "district":
          this.requiredMsgDistrict = "";
          break;
        case "area":
          this.requiredMsgArea = "";
          break;
        case "rangeOfficer":
          this.requiredMsgRangeOfficer = "";
          break;
        default:
          break;
      }
    }
    return false;
  }

  circleChange(event: any) {}

  async pincode(event: any) {
    this.requiredMsgPincode = "";
    const pinCodeControl = this.myForm.get("pinCode");
    if (pinCodeControl?.touched || pinCodeControl?.dirty) {
      if (event === "" || event === null || event === undefined) {
        this.required_pincode = true;
        this.requiredMsgPincode = "The Pincode is required";
        return;
      }
      if (event.length !== 6) {
        this.required_pincode = true;
        this.requiredMsgPincode = "Please enter a 6-digit pincode";
        return;
      }
      try {
        let getPin = await this.apiService.getPincodes(event);
        this.pincodeData = getPin.pincodesDetail;
        // District List
        if (
          this.pincodeData?.districtList &&
          Array.isArray(this.pincodeData.districtList)
        ) {
          this.districtList = this.pincodeData.districtList.map((data: any) => {
            return { key: `${data}`, value: `${data}` };
          });
        } else {
          console.error(
            "Error: pincodeData or districtList is undefined or not an array"
          );
        }

        // Area List
        if (
          this.pincodeData?.areaList &&
          Array.isArray(this.pincodeData.areaList)
        ) {
          this.areaList = this.pincodeData.areaList.map((data: any) => {
            return { key: `${data}`, value: `${data}` };
          });
        } else {
          console.error(
            "Error: pincodeData or areaList is undefined or not an array"
          );
        }

        const area = this.myForm.get("area");
        const areaValue = this.pincodeData?.areaList[0];
        const newValue =
          this.pincodeData?.areaList.find((value) => value === area?.value) ||
          "";
        this.areaChange(newValue ? newValue : areaValue, "external");
      } catch (error) {
        console.error(error);
      }
    }
  }

  closeSlideover(event: any) {
    this.isSlideOverVisible = false;
  }

  // cancel button function

  cancelOnClick(event: any) {
    this.myForm.get("nurseryName")?.setValue("");
    this.myForm.get("is_active")?.setValue("");
    this.myForm.get("ownerName")?.setValue("");
    this.myForm.get("mobileNumber")?.setValue("");
    this.myForm.get("email")?.setValue("");
    this.myForm.get("pinCode")?.setValue("");
    this.myForm.get("district")?.setValue("");
    this.myForm.get("area")?.setValue("");
    this.myForm.get("address")?.setValue("");
    this.myForm.get("rangeOfficer")?.setValue("");
    this.myForm.markAsPristine();
    this.myForm.markAsUntouched();
    this.submitted = false;
    this.requiredMsg = "";
    this.requiredMsgPincode = "";
    this.requiredMsgDistrict = "";
    this.requiredMsgArea = "";
    this.requiredMsgRangeOfficer = "";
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
    if (this.myForm.valid) {
      let payload = {
        nurseryName: this.myForm.get("nurseryName")?.value,
        nurseryNameTamil: "",
        owner: this.myForm.get("ownerName")?.value,
        emailId: this.myForm.get("email")?.value,
        mobileNumber: Number(this.myForm.get("mobileNumber")?.value),
        addressLine1: this.myForm.get("address")?.value,
        addressLine2: "",
        workLocationPincode: Number(this.myForm.get("pinCode")?.value),
        area: this.myForm.get("area")?.value,
        district: this.myForm.get("district")?.value,
        rangeOfficerId: this.rangeOfficerList[0].key,
        updatedBy: this.adminID,
        isActive: this.myForm.get("is_active")?.value,
      };
      try {
        let addNew = await this.apiService.nurseryUpdate(this.editID, payload);
        if (addNew.error) {
          this.myForm.reset();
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
        this.myForm.reset();
        this.isSlideOverVisible = false;
        this.cancelOnClick(addNew);
        await this.getNurseryList();
      } catch (error) {
        console.error(error);
      }
    }
  }

  // Detail view function

  detailviewOnClick(event: any) {
    const nurseryId = event.nurseryID;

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
    // console.log("table", event);
    const { saplingId, saplingName, totalQuantity, schemeSaplingId } =
      event.data;

    // Filter out the item that matches the provided saplingId, saplingName, and quantity
    const updatedList = this.nurserySaplingDataList.filter(
      (item) =>
        item.saplingId !== saplingId || item.totalQuantity !== totalQuantity
    );

    if (event.type === "delete") {
      const adminID = this.authservice.getUserData().adminId;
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
}
