import { ChangeDetectorRef, Component } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { Router } from "@angular/router";
import { QueryParam } from "@app/Interface/QueryParams/query-param";
import { saplingList } from "@app/Interface/SaplingRequest/saplingList";

import { AuthService } from "@app/Services/Common/auth.service";
import { CommonService } from "@app/Services/Common/common.service";
import { SaplingServiceService } from "@app/Services/SaplingRequest/sapling-service.service";
import { ValidateService } from "@app/Services/Common/validate.service";
import { ApiService } from "@app/api.service";
import { TimeFormatService } from "@app/Services/Common/time-formate.service";
import { environment } from "environments/environment";
import { fileUploadDownload } from "@app/Interface/Common/fileUploadDownload";
import { FileDownloaderService } from "@app/Services/Common/file-downloader.service";
import { AlertService } from "@app/Services/Common/alert.service";
import { RoService } from "@app/Services/UsersMgnt/RangeOfficer/ro.service";
import { DfoService } from "@app/Services/UsersMgnt/DFO/dfo.service";
import { of } from "rxjs";

@Component({
  selector: "app-sapling-detail",
  templateUrl: "./sapling-detail.component.html",
  styleUrls: ["./sapling-detail.component.css"],
})
export class SaplingDetailComponent {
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
  bageValue: string = "text";
  executedStatus: string = "Pending";
  saplingDataList: saplingList[] = [];
  saplingDetailForm!: FormGroup;
  loading: boolean = false;
  selectedRowIds: any;
  isDfoRole: boolean = false;
  rangeOfficerID: number = 0;
  forumStatus: boolean = false;

  querySaplingList: QueryParam = {
    index: 0,
    limit: 30,
    orderByTable: "saplingRequestDetails",
    orderByField: "saplingRequestDetailId",
    sort: "asc",
    aggregator: "and",
    filters: [
      {
        tableName: "saplingRequestDetails",
        fieldName: "saplingRequestId",
        operator: "=",
        fieldValue: 0,
      },
    ],
  };

  constructor(
    private apiService: ApiService,
    private saplingService: SaplingServiceService,
    private router: Router,
    private fb: FormBuilder,
    private commonService: CommonService,
    private dfoService: DfoService,
    private authservice: AuthService,
    private timeFormat: TimeFormatService,
    private cdr: ChangeDetectorRef,
    private fileDownloader: FileDownloaderService,
    private alertService: AlertService
  ) { }

  ngOnInit(): void {
    this.initSaplingForm();
    this.getSaplingsDetailById();
    this.getSablingsListDetail();
    this.checkRole();
  }

  initSaplingForm() {
    this.saplingDetailForm = this.fb.group({
      saplingRequestId: [],
      userId: [""],
      eventName: [""],
      eventStartDate: [],
      eventEndDate: [],
      eventStartTime: [],
      eventEndTime: [],
      location: [""],
      landAvailablity: [""],
      waterFacilitys: [""],
      fencings: [""],
      requestedLatitude: [],
      requestedLongitude: [],
      attachment: [],
      nurseryId: [""],
      requestedOn: [],
      assignedTo: [""],
      executedStatus: [""],
      approvedBy: [],
      approvedOn: [],
      collectedDate: [],
      currentBooking: [],
      description: [""],
      saplingTotalCount: [],
      autoApproved: [],
      plantingDate: [],
      noOfLikes: [0],
      landType: [""],
      locationType: [""],
      subLocationType: [""],
      advSaplingList: [""],
      rejectedResaon: [""],
      userTypeId: [""],
      fullName: [""],
      lastName: [""],
      gender: [""],
      dateOfBirth: [],
      emailId: [""],
      mobileNumber: [""],
      addressLine1: [""],
      addressLine2: [""],
      area: [""],
      pincode: [],
      defaultLanguageCode: [],
      longitude: [],
      photo: [""],
      isActive: [],
      verifiedBy: [],
      isDeleted: [],
      updatedBy: [],
      updatedOn: [],
      createdOn: [],
      verifiedOn: [],
      district: [""],
      nurseryName: [""],
      nurseryNameTamil: [""],
      rangeOfficerId: [""],
      city: [""],
      workLocationPincode: [""],
      latitude: [],
      longtitude: [],
      owner: [""],
      userType: [""],
      first_name: [""],
      role: [""],
      last_name: [""],
      circle: [""],
      division: [""],
      ranges: [""],
      planting_images: [[""]],
      departmentId: [""],
      roFullName: [""],
      approvedName: [""],
      forumStatus: [false],
    });
  }

  checkRole() {
    let roleID = this.authservice.getAdminRoleID();
    const tab = this.saplingService.getTabName();
    if (roleID != 3 && tab === "DFO Request") {
      this.isDfoRole = true;
    } else {
      this.isDfoRole = false;
    }
  }

  getImageUrl(image: string): string {
    // console.log("Image parameter:", image);
    const baseUrl = environment.imageApiUrl;
    return `${baseUrl}${image}`;
  }



  saveForumStatus(): void {
    const payload = {
      forumStatus: this.saplingDetailForm.get('forumStatus')?.value, // Get the value from the form control
    };

    this.loading = true; // Show loader
    const saplingId = this.saplingDetailForm.get('saplingRequestId')?.value; // Get the sapling ID from the form

    // Send the API request
    this.apiService.updateForumStatus(saplingId, payload).subscribe(
      (response: any) => {
        this.loading = false; // Hide loader
        if (response.error === false) {
          this.alertService.show(
            "successNew",
            "topCenter",
            "Forum status updated successfully!",
            3000
          );
        } else {
          this.alertService.show(
            "dangerNew",
            "topCenter",
            "Failed to update forum status. Please try again.",
            3000
          );
        }
      },
      (error: any) => {
        this.loading = false; // Hide loader
        console.error("Error updating forum status:", error);
        this.alertService.show(
          "dangerNew",
          "topCenter",
          "Failed to update forum status. Please try again.",
          3000
        );
      }
    );
  }

  breadCrumbList = [
    {
      name: "All Saplings",
      href: "layout/saplingmanagement",
      current: false,
    },
    {
      name: "View Details",
      href: "layout/saplingDetail",
      current: true,
    },
  ];

  async getSaplingsDetailById(): Promise<void> {
    const saplingId = await this.saplingService.getSaplingId();
    const response = await this.apiService.getSaplingById(saplingId);
    this.assignValuesToSaplingDetails(response.saplingRequestsDetail);
  }

  async getSablingsListDetail(): Promise<void> {
    try {
      const saplingId = await this.saplingService.getSaplingId();
      this.querySaplingList.filters[0].fieldValue = parseInt(saplingId);
      const response = await this.apiService.getSablingListDetail(this.querySaplingList);
      console.log("API Response for Direct RO Planting:", response); // Log the response
      this.saplingDataList = [];
      this.assignSaplingDataList(this.mapToSaplingsTableList(response.saplingRequestDetailsList));
    } catch (error) {
      console.error("Error fetching sapling table list:", error);
    }
  }

  mapToSaplingsTableList(data: any[]): saplingList[] {
    if (!Array.isArray(data)) {
      console.error("Data is not an array:", data);
      return [];
    }
    return data.map((item) => {
      // Handle Direct RO Planting case
      if (item.plantingType === "Direct RO Planting") {
        return {
          saplingId: parseInt(item.saplingId),
          saplingName: item.saplingName || "Direct RO Planting Sapling", // Example
          quantity: item.requestQuantity || 0,
          SaplingId: parseInt(item.SaplingId),
        };
      }
      // Default case
      return {
        saplingId: parseInt(item.saplingId),
        saplingName: item.saplingName || "",
        quantity: item.requestQuantity || 0,
        SaplingId: parseInt(item.SaplingId),
      };
    });
  }

  assignSaplingDataList(value: saplingList[]): void {
    this.saplingDataList = value;
    this.cdr.detectChanges();
  }

  async assignValuesToSaplingDetails(saplingData: any): Promise<void> {
    const forumStatus = saplingData.forumStatus || false;
    this.selectedRowIds = 0;
    this.rangeOfficerID = 0;
    if (!saplingData) {
      console.error("Error: saplingData is undefined.");
      return;
    }
    const saplindId = saplingData.saplingRequestId;
    this.selectedRowIds = Number(saplindId);

    const eventStartDate = saplingData.eventStartDate
    const eventDate = new Date(eventStartDate);
    const formattedStartDate = eventDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    const requestedOn = saplingData.requestedOn
      ? this.timeFormat.formatDate(saplingData.requestedOn)
      : "";
    const approvedOn = saplingData.approvedOn
      ? this.timeFormat.formatDate(saplingData.approvedOn)
      : "";

    const plantingDate = saplingData.plantingDate
      ? this.timeFormat.formatDate(saplingData.plantingDate)
      : "";
    const eventEndDate = saplingData.eventEndDate
      ? this.timeFormat.formatDate(saplingData.eventEndDate)
      : "";
    const eventStartTimeValue = saplingData.eventStartTime
      ? this.timeFormat.formatTime(saplingData.eventStartTime)
      : "";
    const eventEndTimeValue = saplingData.eventEndTime
      ? this.timeFormat.formatTime(saplingData.eventEndTime)
      : "";
    const collecteddate = saplingData.collectedDate
      ? this.timeFormat.formatDate(saplingData.collectedDate)
      : "";
    const baseUrl = environment.imageApiUrl;

    const profileImageUrl = saplingData.photo
      ? baseUrl + saplingData.photo
      : "assets/forest1.png"; // Concatenate with baseUrl if necessary

    const waterFacilitys = saplingData.waterFacility ? "Yes" : "No";
    const fencings = saplingData.fencing ? "Yes" : "No";
    const file = [
      {
        fileName: "Attachment 1",
        filePath: "uploads/75e6780a-d80a-4e3c-be9b-f5451aed0b00.png",
        // filePath: baseUrl + saplingData.attachment,
      },
    ];
    const file1 = [
      {
        fileName: "Attachment 1",
        filePath: saplingData.attachment,
      },
    ];

    const fileList = saplingData?.planting_images?.map(
      (file: any, index: number) => {
        return {
          fileName: `Attachment ${index + 1}`,
          filePath: file,
        };
      }
    );
    this.rangeOfficerID = saplingData.rangeOfficerId;
    const rangeofficername = await this.getRangeOfficer(Number(saplingData.rangeOfficerId));
    // Assign values to form controls
    this.saplingDetailForm.setValue({
      saplingRequestId: saplingData?.saplingRequestId || "",
      userId: saplingData?.userId || "",
      eventName: saplingData?.eventName || "",
      eventStartDate: formattedStartDate || "",
      eventEndDate: eventEndDate || "",
      eventStartTime: eventStartTimeValue || "",
      eventEndTime: eventEndTimeValue || "",
      location: saplingData?.location || "",
      landAvailablity: saplingData?.landAvailablity || null,
      waterFacilitys: waterFacilitys || null,
      fencings: fencings || null,
      requestedLatitude: saplingData?.requestedLatitude || null,
      requestedLongitude: saplingData?.requestedLongitude || null,

      attachment: saplingData?.attachment ? file1 : null,


      nurseryId: saplingData?.nurseryId || "",
      requestedOn: requestedOn || "",
      assignedTo: saplingData?.assignedTo || "",
      executedStatus: saplingData?.executedStatus || "",
      approvedBy: saplingData?.approvedBy || "",
      approvedOn: approvedOn || "",
      collectedDate: collecteddate || "",
      currentBooking: saplingData?.currentBooking || false,
      description: saplingData?.description || "",
      saplingTotalCount: saplingData?.saplingTotalCount || 0,
      autoApproved: saplingData?.autoApproved || false,
      plantingDate: plantingDate || "",
      noOfLikes: saplingData?.noOfLikes || 0,
      landType: saplingData?.landType || "",
      locationType: saplingData?.locationType || "",
      subLocationType: saplingData?.subLocationType || "",
      advSaplingList: saplingData?.advSaplingList || null,
      rejectedResaon: saplingData?.rejectedResaon || null,
      userTypeId: saplingData?.userTypeId || "",
      fullName: saplingData?.fullName || "",
      lastName: saplingData?.lastName || null,
      gender: saplingData?.gender || "",
      dateOfBirth: saplingData?.dateOfBirth || null,
      emailId: saplingData?.emailId || "",
      mobileNumber: saplingData?.mobileNumber || "",
      addressLine1: saplingData?.addressLine1 || "",
      addressLine2: saplingData?.addressLine2 || "",
      area: saplingData?.area || "",
      pincode: saplingData?.pincode || "",
      defaultLanguageCode: saplingData?.defaultLanguageCode || null,
      longitude: saplingData?.longitude || null,
      photo: profileImageUrl || "",
      isActive: saplingData?.isActive || false,
      verifiedBy: saplingData?.verifiedBy || null,
      isDeleted: saplingData?.isDeleted || false,
      updatedBy: saplingData?.updatedBy || null,
      updatedOn: saplingData?.updatedOn || null,
      createdOn: saplingData?.createdOn || null,
      verifiedOn: saplingData?.verifiedOn || null,
      district: saplingData?.district || "",
      nurseryName: saplingData?.nurseryName || "",
      nurseryNameTamil: saplingData?.nurseryNameTamil || "",
      rangeOfficerId: saplingData?.rangeOfficerId || "",
      city: saplingData?.city || "",
      workLocationPincode: saplingData?.workLocationPincode || "",
      latitude: saplingData?.latitude || null,
      longtitude: saplingData?.longtitude || null,
      owner: saplingData?.owner || "",
      userType: saplingData?.userType || "",
      first_name: saplingData?.first_name || "",
      last_name: saplingData?.last_name || "",
      role: saplingData?.role || "",
      division: saplingData?.division || "",
      circle: saplingData?.circle || "",
      ranges: saplingData?.ranges || "",
      planting_images: fileList ? fileList : '-',
      departmentId: saplingData?.departmentId || "",
      roFullName: await rangeofficername,
      approvedName: `${saplingData?.adminsFirstName || ""} ${saplingData?.adminsLastName || ""
        }`,
      forumStatus: forumStatus,
    });
    this.setBadgeValue(saplingData.executedStatus);
    this.cdr.detectChanges();
  }

  getRangeOfficer(payload: any): Promise<string> {
    return new Promise((resolve, reject) => {
      this.dfoService.getDFODetails(payload).subscribe(
        (response: any) => {
          const name = `${response.adminsDetail.firstName} ${response.adminsDetail.lastName}`;
          resolve(name); // Resolve the promise with the name
        },
        (error: any) => {
          reject(error); // Reject the promise with the error
        }
      );
    });
  }

  setBadgeValue(executedStatus: string) {
    switch (executedStatus) {
      case "Approved":
        this.badgeVarient = "noIssue";
        this.bageValue = "Approved";
        break;
      case "Rejected":
        this.badgeVarient = "danger";
        this.bageValue = "Rejected";
        break;
      case "Transfer to RO":
        this.badgeVarient = "lightblue";
        this.bageValue = "Transferred to RO";
        break;
      case "Pending":
        this.badgeVarient = "primary";
        this.bageValue = "Pending";
        break;
      case "Direct":
        this.badgeVarient = "noIssue";
        this.bageValue = "Direct";
        break;
      default:
        this.badgeVarient = "default"; // default variant if needed
        this.bageValue = "Transfered to RO"; // default value if needed
        break;
    }
  }

  cancelOnClick(event: any) {
    this.router.navigate(["layout/saplingmanagement"]);
    this.saplingService.removeSaplingId();
  }
  breadCrumbData(event: any) {
    this.router.navigate([event.href]);
    if (event && event.name === "All Saplings") {
      this.saplingService.removeSaplingId();
    }
  }

  onFilePathClicked(file: fileUploadDownload): void {
    const baseUrl = environment.imageApiUrl;
    const fileUrl = baseUrl + file.filePath;
    const filename = this.getFilenameFromUrl(fileUrl);

    this.fileDownloader.downloadFile(fileUrl).subscribe((blob) => {
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = filename;
      link.click();
    });
  }
  getFilenameFromUrl(url: string): string {
    return url.substring(url.lastIndexOf("/") + 1);
  }

  approveOnClick(event: any) {
    if (event.isConfirmed) {
      this.loading = true;
      this.saplingService.singleApproved(this.selectedRowIds).subscribe((response: any) => {
        this.loading = false;
        if (response.error === false) {
          this.alertService.show(
            "successNew",
            "topCenter",
            "Request Approved Successfully",
            3000
          );
          this.cancelOnClick(response);
        } else {
          this.alertService.show(
            "dangerNew",
            "topCenter",
            "Failed to Approve Request. Try again.",
            3000
          );
        }
      }); (error: any) => {

        console.error("Error Approve Request:", error);

        this.alertService.show(
          "dangerNew",
          "topCenter",
          "Failed to Approve Request. Try again.",
          3000
        );
        this.loading = false;
      }
    }
    this.selectedRowIds = 0;
  }

  directOnClick(event: any) {
    if (event.isConfirmed) {
      this.loading = true;
      this.saplingService.singleApproved(this.selectedRowIds).subscribe((response: any) => {
        this.loading = false;
        if (response.error === false) {
          this.alertService.show(
            "successNew",
            "topCenter",
            "Request Direct Approved Successfully",
            3000
          );
          this.cancelOnClick(response);
        } else {
          this.alertService.show(
            "dangerNew",
            "topCenter",
            "Failed to Direct Approve Request. Try again.",
            3000
          );
        }
      }); (error: any) => {

        console.error("Error Direct Approve Request:", error);

        this.alertService.show(
          "dangerNew",
          "topCenter",
          "Failed to Direct Approve Request. Try again.",
          3000
        );
        this.loading = false;
      }
    }
    this.selectedRowIds = 0;
  }

  rejectOnClick(event: any) {
    if (event.isConfirmed) {
      const payload = {
        rejected_resaon: event.reason,
        executed_status: "Rejected"
      };
      this.loading = true;
      this.saplingService.singleRejected(this.selectedRowIds, payload).subscribe((response: any) => {
        this.loading = false;
        if (response.error === false) {
          this.alertService.show(
            "successNew",
            "topCenter",
            "Request Rejected Successfully",
            3000
          );
          this.cancelOnClick(response);
        } else {
          this.alertService.show(
            "dangerNew",
            "topCenter",
            "Failed to Reject Request. Try again.",
            3000
          );
        }
      }); (error: any) => {
        console.error("Error Reject Request:", error);
        this.alertService.show(
          "dangerNew",
          "topCenter",
          "Failed to Reject Request. Try again.",
          3000
        );
        this.loading = false;
      }
    }
    this.selectedRowIds = 0;
  }

  tranferToROClick(event: any) {
    if (event.isConfirmed) {
      const payload = {
        "executed_status": "Transferred to RO",
        "assigned_to": this.rangeOfficerID // sapling requst -> rangeOfficerId
      };
      this.loading = true;
      this.saplingService
        .singleTransfertoRO(this.selectedRowIds, payload)
        .subscribe((response: any) => {
          this.loading = false;
          if (response.error === false) {
            this.alertService.show(
              "successNew",
              "topCenter",
              "Request Transfered Successfully",
              3000
            );
            this.cancelOnClick(response);
          } else {
            this.alertService.show(
              "dangerNew",
              "topCenter",
              "Failed to Transfer Request. Try again.",
              3000
            );
          }
        }); (error: any) => {
          console.error("Error Transfer Request:", error);
          this.alertService.show(
            "dangerNew",
            "topCenter",
            "Failed to Transfer Request. Try again.",
            3000
          );
          this.loading = false;
        }
    }
    this.rangeOfficerID = 0;
    this.selectedRowIds = 0;
  }
}
