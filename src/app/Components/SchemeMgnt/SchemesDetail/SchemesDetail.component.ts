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
import { catchError, of, throwError } from "rxjs";

@Component({
  selector: "schemesDetail-component, SchemesDetailComponent",
  templateUrl: "./SchemesDetail.component.html",
  styleUrls: ["./SchemesDetail.component.css"],
})
export class SchemesDetailComponent implements OnInit {
  iconEvent(event: Event) {}

  // title style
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

  getSchemesDetailById() {
    const schemeId = this.schemesService.getSchemeId();
    if (schemeId !== null) {
      this.schemesService
        .getSchemeById(schemeId)
        .pipe(
          catchError((error) => {
            console.error("Error fetching scheme by ID:", error);
            if (error.error && error.error.message) {
              // Handle specific error message (optional)
              console.error("Error message:", error.error.message);
            }
            return of(error);
          })
        ).subscribe(
          (scheme: any) => {
            this.assignValuesToSchemeDetails(scheme.schemesDetail);
          },
          (error) => {
            console.error("Error fetching scheme by ID:", error);
          }
        );
    }
  }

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
      saplingQuantity: item.saplingQuantity || 0,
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
      // circle: [""],
      schemeStartDate: [""],
      schemeEndDate: [""],
      schemeStartTime: [""],
      schemeEndTime: [""],
      organizerName: [""],
      organizerMobileNumber: [],
      isActive: [true],
      district: [""],
      // area: [""],
      profileImage: [""],
      address:[""]
    });
  }
  async assignValuesToSchemeDetails(schemeData: any) {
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

    const defaultProfileImageUrl = "assets/NoImage.jpg";
    const profileImageUrl = await this.getProfileImageUrl(
      schemeData.profileImage,
      baseUrl,
      defaultProfileImageUrl
    );

    const fileList = schemeData.attachment.map(
      (file: fileUploadDownload, index: number) => {
        return {
          fileName: `Attachment ${index + 1}`,
          filePath: file.fileName,
        };
      }
    );

    // Assign values to form controls
    this.schemesDetailForm.setValue({
      schemeId: schemeData.schemeId || "",
      schemeName: schemeData.schemeName || "",
      attachment: fileList,
      description: schemeData.description || "",
      venue: schemeData.venue || "",
      addressLine1: schemeData.addressLine1 || "",
      // circle: schemeData.circle || "",
      schemeStartDate: schemeStartDate,
      schemeEndDate: schemeEndDate,
      schemeStartTime: schemeStartTimeValue,
      schemeEndTime: schemeEndTimeValue,
      organizerName: schemeData.organizerName || "",
      organizerMobileNumber: schemeData.organizerMobileNumber || "",
      isActive: schemeData.isActive || true,
      district: schemeData.district || "",
      // area: schemeData.area || "",
      profileImage: profileImageUrl,
      address:schemeData.addressLine1
    });
    this.setBadgeValue(schemeData.isActive);
    this.cdr.detectChanges();
  }

  private async imageExists(url: string): Promise<boolean> {
    return new Promise<boolean>((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = url;
    });
  }

  private async getProfileImageUrl(
    imageName: string,
    baseUrl: string,
    defaultImageUrl: string
  ): Promise<string> {
    if (!imageName) {
      return defaultImageUrl;
    }

    const imageUrl = baseUrl + imageName;

    const imageExists = await this.imageExists(imageUrl);

    return imageExists ? imageUrl : defaultImageUrl;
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
    this.schemesService.removeSchemeId();
  }

  breadCrumbData(event: any) {
    this.router.navigate([event.href]);
    if (event && event.name === "All Users") {
      this.schemesService.removeSchemeId();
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
}
