import { ChangeDetectorRef, Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { FormBuilder, FormGroup } from "@angular/forms";
import { CommonService } from "@app/Services/Common/common.service";
import { ValidateService } from "@app/Services/Common/validate.service";
import { AuthService } from "@app/Services/Common/auth.service";
import { ApiService } from "@app/api.service";
import { SchemeService } from "@app/Services/Schemes/scheme.service";
import { environment } from "environments/environment";
import { FileDownloaderService } from "@app/Services/Common/file-downloader.service";
import { QueryParam } from "@app/Interface/QueryParams/query-param";
import { schemesSaplingsTableList } from "@app/Interface/Schemes/schemesSaplingsTableList";
import { fileUploadDownload } from "@app/Interface/Common/fileUploadDownload";
import { TimeFormatService } from "@app/Services/Common/time-formate.service";
import { catchError, throwError } from "rxjs";

@Component({
  selector: "schemesDetail-component, SchemesDetailComponent",
  templateUrl: "./SchemesDetail.component.html",
  styleUrls: ["./SchemesDetail.component.css"],
})


export class SchemesDetailComponent implements OnInit {


  
  iconEvent(event: Event) {}

  // title style

  headerFontSize: string = "sm";
  headerFontWeight: string = "";
  headerTextColor: string = "text-gray-700";

  // field style

  labelHeaderColor: string = "text-gray-700";
  labelHeaderFontSize: string = "sm";
  labelHeaderFontWeight: string = "";
  labelTextColor: string = "";
  labelTextFontSize: string = "sm";
  labelTextFontWeight: string = "";
  labeGap: string = "gap-[5px]";

  // header text
  headerText: string = "Nuresery";
  badgeVarient: string = "noIssue";
  bageValue: string = "text";

  // Sapling Table
  saplingDataList: schemesSaplingsTableList[] = [];

  schemesDetailForm!: FormGroup;

  breadCrumbList = [
    {
      name: "All Schemes",
      href: "layout/schemes",
      current: false,
    },
    {
      name: "View Details",
      href: "layout/schemesDetail",
      current: true,
    },
  ];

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
    private apiService: ApiService,
    private fileDownloader: FileDownloaderService,
    private schemesService: SchemeService,
    private router: Router,
    private fb: FormBuilder,
    private commonService: CommonService,
    private validService: ValidateService,
    private authservice: AuthService,
    private timeFormat: TimeFormatService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.initProfileForm();
    this.getSchemesDetailById();
    this.getSchemeSablingList();
  }

  // async getSchemesDetailById() {
  //   const schemeId = await this.schemesService.getSchemeId();
  //   if (schemeId !== null) {
  //     const response = await this.schemesService.getSchemeById(schemeId);
  //     this.assignValuesToSchemeDetails(response.schemesDetail);
  //   } else {
  //     console.log("Scheme ID is null");
  //   }
  // }

  getSchemesDetailById() {
    const schemeId = this.schemesService.getSchemeId();
    if (schemeId !== null) {
      this.schemesService
        .getSchemeById(schemeId)
        .pipe(
          catchError((error) => {
            console.error("Error fetching scheme by ID:", error);
            return throwError(error);
          })
        )
        .subscribe(
          (scheme: any) => {
            this.assignValuesToSchemeDetails(scheme.schemesDetail);
          },
          (error) => {
            console.error("Error fetching scheme by ID:", error);
          }
        );
    }
  }

  // async getSchemeSablingList() {
  //   try {
  //     const schemeId = await this.schemesService.getSchemeId();

  //     if (schemeId !== null) {
  //       this.querySchemeSaplingList.filters[0].fieldValue = schemeId;
  //       const response = await this.schemesService.getSchemesSablingList(
  //         this.querySchemeSaplingList
  //       );
  //       this.saplingDataList = [];
  //       this.assignSchemesSaplingDataList(
  //         this.mapToSchemesSaplingsTableList(response.schemeSaplingsList)
  //       );
  //     } else {
  //       console.log("Scheme ID is null");
  //     }
  //   } catch (error) {
  //     console.error("Error fetching schemesSAPLING table list:", error);
  //   }
  // }

  getSchemeSablingList() {
    const schemeId = this.schemesService.getSchemeId();
    if (schemeId !== null) {
      this.querySchemeSaplingList.filters[0].fieldValue = schemeId;
            
      this.schemesService
        .getSchemesSablingList(this.querySchemeSaplingList)
        .pipe(
          catchError((error) => {
            console.error("Error fetching schemessAPLING table list:", error);
            return throwError(error);
          })
        )
        .subscribe(
          (response: any) => {
            console.log("Response", response);
            this.saplingDataList = [];
            this.assignSchemesSaplingDataList(
              this.mapToSchemesSaplingsTableList(response.schemeSaplingsList)
            );
          },
          (error) => {
            console.error("Error fetching schemessAPLING table list:", error);
          }
        );
    }
  }

  mapToSchemesSaplingsTableList(data: any[]): schemesSaplingsTableList[] {
    if (!Array.isArray(data)) {
      console.error("Data is not an array:", data);
      return [];
    }

    return data.map((item) => ({
      saplingId: parseInt(item.saplingId),
      saplingName: item.saplingName || "",
      quantity: item.saplingQuantity || 0,
      schemeSaplingId: parseInt(item.schemeSaplingId),
    }));
  }

  assignSchemesSaplingDataList(value: schemesSaplingsTableList[]): void {
    this.saplingDataList = value;
    this.cdr.detectChanges();
  }

  initProfileForm() {
    this.schemesDetailForm = this.fb.group({
      schemeId: [],
      schemeName: [""],
      attachment: [""],
      description: [""],
      venue: [""],
      addressLine1: [""],
      pincode: [],
      schemeStartDate: [""],
      schemeEndDate: [""],
      schemeStartTime: [""],
      schemeEndTime: [""],
      organizerName: [""],
      organizerMobileNumber: [],
      isActive: [true],
      district: [""],
      area: [""],
      profileImage: [""],
    });
  }
  assignValuesToSchemeDetails(schemeData: any) {
    if (!schemeData) {
      console.error("Error: schemeData is undefined.");
      return;
    }
    const schemeStartDate = schemeData.schemeStartDate
      ? this.timeFormat.formatDate(schemeData.schemeStartDate)
      : "";
    const schemeEndDate = schemeData.schemeEndDate
      ? this.timeFormat.formatDate(schemeData.schemeEndDate)
      : "";
    const schemeStartTimeValue = schemeData.schemeStartTime
      ? this.timeFormat.formatTime(schemeData.schemeStartTime)
      : "";
    const schemeEndTimeValue = schemeData.schemeEndTime
      ? this.timeFormat.formatTime(schemeData.schemeEndTime)
      : "";
    const baseUrl = environment.imageApiUrl;
    // const profileImageUrl = schemeData.profileImage
    //   ? baseUrl + schemeData.profileImage
    //   : "assets/forest1.png";

    const profileImageUrl =  "assets/forest1.png"

    // const fileList = schemeData.attachment.map((file: FileDown, index: number) => {
    //   return {
    //     fileName: `Attachment ${index + 1}`,
    //     filePath: file.filePath
    //   };
    // });

    console.log(
      "file",
      schemeData.attachment,
      schemeData.attachment[0],
      schemeData.attachment[1],
      schemeData
    );

    const file = [
      { filePath: "/path/to/file1" },
      { filePath: "/path/to/file2" },
    ];

    const fileList = file.map((file: { filePath: string }, index: number) => {
      return {
        fileName: `Attachment ${index + 1}`,
        filePath: file.filePath,
      };
    });

    // Assign values to form controls
    this.schemesDetailForm.setValue({
      schemeId: schemeData.schemeId || "",
      schemeName: schemeData.schemeName || "",
      attachment: fileList,
      description: schemeData.description || "",
      venue: schemeData.venue || "",
      addressLine1: schemeData.addressLine1 || "",
      pincode: schemeData.pincode || "",
      schemeStartDate: schemeStartDate,
      schemeEndDate: schemeEndDate,
      schemeStartTime: schemeStartTimeValue,
      schemeEndTime: schemeEndTimeValue,
      organizerName: schemeData.organizerName || "",
      organizerMobileNumber: schemeData.organizerMobileNumber || "",
      isActive: schemeData.isActive || true,
      district: schemeData.district || "",
      area: schemeData.area || "",
      profileImage: profileImageUrl,
    });
    this.setBadgeValue(schemeData.isActive);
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
    this.router.navigate(["layout/schemes"]);
  }

  breadCrumbData(event: any) {
    this.router.navigate([event.href]);
  }

  onFilePathClicked(file: fileUploadDownload): void {
    const baseUrl = environment.imageApiUrl;

    const fileUrl =
      "https://tsserver.hakunamatatatech.io/uploads/67b1281e-6326-4760-ae2a-e7a040a23f7c.pdf";

    const filename = this.getFilenameFromUrl(fileUrl);

    this.fileDownloader.downloadFile(fileUrl).subscribe((blob) => {
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = filename;
      link.click();
    });
  }
  private getFilenameFromUrl(url: string): string {
    return url.substring(url.lastIndexOf("/") + 1);
  }
  

  
}
