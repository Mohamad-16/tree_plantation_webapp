import { ChangeDetectorRef, Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { FormBuilder, FormGroup } from "@angular/forms";
import { CommonService } from "@app/Services/Common/common.service";
import { ValidateService } from "@app/Services/Common/validate.service";
import { AuthService } from "@app/Services/Common/auth.service";
import { ApiService } from "@app/api.service";
import { QueryParam } from "@app/Interface/QueryParams/query-param";
import { nurserySaplingList } from "@app/Interface/Nursery/nursery-sapling-list";
import { TimeFormatService } from "@app/Services/Common/time-formate.service";
import { NurseryService } from "@app/Services/NurseryMgnt/nursery.service";

@Component({
  selector: "schemesDetail-component, SchemesDetailComponent",
  templateUrl: "./NurseryDetail.component.html",
  styleUrls: ["./NurseryDetail.component.css"],
})
export class NurseryDetailComponent implements OnInit {
  // title style

  headerFontSize: string = "sm";
  headerFontWeight: string = "600";
  headerTextColor: string = "text-[#475467]";

  // field style

  labelHeaderColor: string = "text-[#475467]";
  labelHeaderFontSize: string = "sm";
  labelHeaderFontWeight: string = "500";
  labelTextColor: string = "text-[#101828]";
  labelTextFontSize: string = "sm";
  labelTextFontWeight: string = "600";
  labeGap: string = "gap-[5px]";

  // header text
  headerText: string = "Nuresery";
  badgeVarient: string = "noIssue";
  bageValue: string = "";

  // Sapling Table
  saplingDataList: nurserySaplingList[] = [];

  nurseryDetailForm!: FormGroup;

  breadCrumbList = [
    {
      name: "All Nursery",
      href: "layout/nurserymanagement",
      current: false,
    },
    {
      name: "View Details",
      href: "layout/nurseryDetail",
      current: true,
    },
  ];

  queryNurserySaplingList: QueryParam = {
    index: 0,
    limit: 30,
    orderByTable: "nurserySaplings",
    orderByField: "nurseryId",
    sort: "asc",
    aggregator: "and",
    filters: [
      {
        tableName: "nurserySaplings",
        fieldName: "nurseryId",
        operator: "=",
        fieldValue: 0,
      },
    ],
  };

  constructor(
    private apiService: ApiService,
    private nurseryService: NurseryService,
    private router: Router,
    private fb: FormBuilder,
    private commonService: CommonService,
    private validService: ValidateService,
    private authservice: AuthService,
    private timeFormat: TimeFormatService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.initNurseryDetailForm();
    this.getNurseryDetailById();
    this.getNurserySablingList();
  }

  async getNurseryDetailById() {
    try {
      const nurseryId = await this.nurseryService.getNurseryId();
      if (nurseryId !== null) {
        const response = await this.apiService.getNurseryById(nurseryId);
        this.assignValuesToNurseryDetails(response.nurseriesDetail);
      } else {
        console.log("Nursery ID is null");
      }
    } catch (error) {
      // Handle error here
      console.error("Error fetching nursery details:", error);
    }
  }

  async getNurserySablingList() {
    try {
      const nurseryId = await this.nurseryService.getNurseryId();
      if (nurseryId !== null) {
        this.queryNurserySaplingList.filters[0].fieldValue = nurseryId;
        const response = await this.apiService.getNurserySaplingList(
          this.queryNurserySaplingList
        );
        this.saplingDataList = [];
        this.assignNurserySaplingDataList(
          this.mapToNurserySaplingsTableList(response.nurserySaplingsList)
        );
      } else {
        console.log("Nursery ID is null");
      }
    } catch (error) {
      console.error("Error fetching nursery sapling list:", error);
    }
  }

  mapToNurserySaplingsTableList(data: any[]): nurserySaplingList[] {
    if (!Array.isArray(data)) {
      console.error("Data is not an array:", data);
      return [];
    }

    return data.map((item) => ({
      saplingId: parseInt(item.saplingId),
      saplingName: item.saplingName || "",
      totalQuantity: item.saplingQuantity || 0,
      nurserySaplingId: parseInt(item.schemeSaplingId),
    }));
  }

  assignNurserySaplingDataList(value: nurserySaplingList[]): void {
    this.saplingDataList = value;
    console.log("sapling data list", this.saplingDataList);

    this.cdr.detectChanges();
  }

  initNurseryDetailForm() {
    this.nurseryDetailForm = this.fb.group({
      nurseryId: [],
      nurseryName: [""],

      nurseryNameTamil: [""],
      owner: [""],

      emailId: [""],
      mobileNumber: [""],

      rangeOfficerId: [],
      rangeOfficerName: [""],
      state: ["Tamil Nadu,"],
      addressLine1: [""],
      area: [""],
      workLocationPincode: [""],
      latitudeLongtitude: [],

      isActive: [true],

      district: [""],
    });
  }

  assignValuesToNurseryDetails(nurseryData: any) {
    if (!nurseryData) {
      console.error("Error: nurseryData is undefined.");
      return;
    }

    const latLong =
      (nurseryData.latitude || "") + " " + (nurseryData.longitude || "");
    const name =
      (nurseryData.firstName || "") + " " + (nurseryData.lastName || "");

    // Assign values to form controls
    this.nurseryDetailForm.patchValue({
      nurseryId: nurseryData.nurseryId || "",
      nurseryName: nurseryData.nurseryName || "",
      nurseryNameTamil: nurseryData.nurseryNameTamil || "",
      emailId: nurseryData.emailId || "",
      mobileNumber: nurseryData.mobileNumber || "",
      rangeOfficerId: nurseryData.rangeOfficerId || "",
      rangeOfficerName: name,
      addressLine1: nurseryData.addressLine1 || "",
      area: nurseryData.area || "",
      state: "Tamil Nadu",
      workLocationPincode: nurseryData.workLocationPincode || "",
      latitudeLongtitude: latLong,
      isActive: nurseryData.isActive || false,
      district: nurseryData.district || "",
      owner: nurseryData.owner || "",
    });

    console.log(
      "Assigned value to nursery details",
      this.nurseryDetailForm.value
    );

    this.setBadgeValue(nurseryData.isActive);

    this.cdr.detectChanges();
  }

  setBadgeValue(value: boolean) {
    if (value) {
      this.badgeVarient = "noIssue";
      this.bageValue = "Active";
    } else {
      this.badgeVarient = "danger";
      this.bageValue = "InActive";
    }
  }

  cancelOnClick(event: any) {
    this.nurseryService.removeNurseryId();
    this.router.navigate(["layout/nurserymanagement"]);
  }

  breadCrumbData(event: any) {
    if (event && event.name === "All Users") {
      this.nurseryService.removeNurseryId();
    }
    this.router.navigate([event.href]);
  }
}
