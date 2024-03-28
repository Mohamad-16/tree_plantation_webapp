import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  HostListener,
  OnInit,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, NavigationEnd, Router } from "@angular/router";
import { ApiService } from "@app/api.service";
import { filter } from "rxjs";
import { AuthService } from "@app/Services/Common/auth.service";
import { AlertService } from "@app/Services/Common/alert.service";
import { environment } from "environments/environment";
import { LayoutService } from "@app/Services/Layout/layout.service";
import { SaplingServiceService } from "@app/Services/SaplingRequest/sapling-service.service";
import CryptoJS from "crypto-js";

@Component({
  selector: "layout-component, LayoutComponent",
  templateUrl: "./Layout.component.html",
  styleUrls: ["./Layout.component.css"],
})
export class LayoutComponent implements OnInit {
  handleAlertClick($event: any) {}

  // alert bar
  showAlert: boolean = false;
  messageType: string = "";
  position: string = "";
  message: string = "";
  alertTimeout: number = 5000;

  dropdownData: any;
  profileImage: string = "assets/ProfileImage.jpg";
  ispopoveropen = false;
  public logoutPage: boolean = false;
  private readonly encryptionKey = environment.securityKey;

  constructor(
    public router: Router,
    private alertService: AlertService,
    private elRef: ElementRef,
    public apiService: ApiService,
    public authService: AuthService,
    private layoutService: LayoutService,
    private cdr: ChangeDetectorRef,
    private route: ActivatedRoute,
    private saplingService : SaplingServiceService
  ) {
    this.check();
  }
  currentTitle: any;
  selectedNavItem: string = "";

  ngOnInit(): void {
    this.assignProfileImage();
    this.authService.dataUpdated$.subscribe(() => {
      this.assignProfileImage();
    });

    this.apiService.getCurrentTitle().subscribe((title) => {
      this.currentTitle = title;
      this.cdr.detectChanges();
    });

    this.router.events
      .pipe(
        filter(
          (event): event is NavigationEnd => event instanceof NavigationEnd
        )
      )
      .subscribe(() => {
        this.check();
      });

    // Alertbar
    this.alertService.showAlert$.subscribe(
      (showAlert) => (this.showAlert = showAlert)
    );
    this.alertService.messageType$.subscribe(
      (messageType) => (this.messageType = messageType)
    );
    this.alertService.position$.subscribe(
      (position) => (this.position = position)
    );
    this.alertService.message$.subscribe((message) => (this.message = message));
    this.alertService.timeoutDuration$.subscribe(
      (time) => (this.alertTimeout = time)
    );

    this.cdr.detectChanges();
  }

  assignProfileImage() {

    const adminId = this.authService.getAdminId();

    this.layoutService.getUserDetails(adminId).subscribe((data: any) => {
      const imageUrl = environment.imageApiUrl;
      const imagePath = data.adminsDetail.photo;

      const photoUrl = imagePath
        ? imageUrl + imagePath
        : "assets/ProfileImage.jpg";

      const img = new Image();
      img.onload = () => {
        this.profileImage = photoUrl;
      };
      img.onerror = () => {
        this.profileImage = "assets/ProfileImage.jpg";
      };
      img.src = photoUrl;

      
    });
  }

  check() {
    const url = this.router.url;
    if (url.toLowerCase().includes("layout/profile")) {
      // Process for "layout/profile"
      this.dropdownData = this.dropdownData1;
      this.apiService.setCurrentTitle("Profile Details");
    } else {
      // Process for other pages
      this.dropdownData = this.dropdownData2;
    }
  }

  navList = [
    {
      name: "Dashboard",
      icon: "i-[hm--grid01]",
      expanded: false,
      routerLink: "/layout/dashboard",
      children: [],
    },
    {
      name: "Sapling Management",
      icon: "i-[hm--saplingmanagement]",
      expanded: false,
      routerLink: "/layout/saplingmanagement",
      children: [],
    },
    {
      name: "Nursery Management",
      icon: "i-[hm--container]",
      routerLink: "/layout/nurserymanagement",
      expanded: false,
      children: [],
    },
    {
      name: "User Management",
      icon: "i-[hm--users01]",
      routerLink: "/layout/usermanagementuser",
      expanded: false,
      children: [],
    },
    {
      name: "Schemes",
      icon: "i-[hm--beziercurve01]",
      routerLink: "/layout/schemes",
      expanded: false,
      children: [],
    },
    {
      name: "Advance Request",
      icon: "i-[hm--advancerequest]",
      routerLink: "/layout/advancerequest",
      expanded: false,
      children: [],
    },
  ];
  notifications = [
    {
      name: "Blog",
      description: "Learn about tips, product updates and company culture",
      date: "Today",
    },
    {
      name: "Help center",
      description:
        "Get all of your questions answered in our forums of contact support",
      date: "Jan 21",
    },
    {
      name: "Guides",
      description:
        "Learn how to maximize our platform to get the most out of it",
      date: "Feb 3",
    },
    {
      name: "Events",
      description:
        "Check out webinars with experts and learn about our annual conference",
      date: "Mar 4",
    },
    {
      name: "Security",
      description: "Understand how we take your privacy seriously",
      date: "April 24",
    },
    {
      name: "Blog",
      description: "Learn about tips, product updates and company culture",
      date: "May 22",
    },
    {
      name: "Help center",
      description:
        "Get all of your questions answered in our forums of contact support",
      date: "June 31",
    },
    {
      name: "Guides",
      description:
        "Learn how to maximize our platform to get the most out of it",
      date: "July 02",
    },
    {
      name: "Events",
      description:
        "Check out webinars with experts and learn about our annual conference",
      date: "Aug 23",
    },
    {
      name: "Security",
      description: "Understand how we take your privacy seriously",
      date: "Sep 25",
    },
    {
      name: "Events",
      description: "Understand how we take your privacy seriously",
      date: "Oct 25",
    },
    {
      name: "Guides",
      description: "Understand how we take your privacy seriously",
      date: "Nov 25",
    },
    {
      name: "Help center",
      description: "Understand how we take your privacy seriously",
      date: "Dec 25",
    },
  ];

  dropdownData2 = [
    {
      date: "layout/profile",
      label: "View Profile",
      icon: "i-[hm--user01]",
    },
    {
      date: "/login",
      label: "Logout",
      icon: "i-[hm--logout01]",
    },
  ];

  dropdownData1 = [
    {
      date: "/login",
      label: "Logout",
      icon: "i-[hm--logout01]",
    },
  ];

  menuOnclick(event: any) {
    const encryptedTitle = CryptoJS.AES.encrypt(
      JSON.stringify(event),
      this.encryptionKey
    ).toString();
    sessionStorage.setItem("currentMenu", encryptedTitle);
    this.router.navigate([event.routerLink]);
    this.saplingService.removeTabName()
  }

  getMenuData(event: any) {
    if (event.label === "View Profile") {
      this.router.navigate([event.date]);
    }
    if (event.label === "Logout") {
      sessionStorage.removeItem("activeMenu");
      sessionStorage.removeItem('currentMenu');
      this.authService.removeUserData();
      this.authService.removeToken()
      this.router.navigate([event.date]);
    }
  }

  @HostListener("document:click", ["$event"])
  onDocumentClick(event: MouseEvent) {
    if (!this.elRef.nativeElement.contains(event.target)) {
      this.closePopover();
    }
  }

  notifiClick(event: any) {}
  profileIconClick(event: any) {}

  closePopover() {
    this.ispopoveropen = false;
  }
  iconEvent(event: any) {
    this.ispopoveropen = !this.ispopoveropen;
  }
  showOptions(ev: any) {
  }

  markAsread(event: any) {
    this.ispopoveropen = !this.ispopoveropen;
  }
  notificationRow(event: any) {
  }
}
