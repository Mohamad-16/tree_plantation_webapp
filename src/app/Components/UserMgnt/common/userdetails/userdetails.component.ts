import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { DetailService } from "@app/Services/UsersMgnt/Common/detail.service";
import { UserService } from "@app/Services/UsersMgnt/User/user.service";
import * as CryptoJS from "crypto-js";

@Component({
  selector: "app-userdetails",
  templateUrl: "./userdetails.component.html",
  styleUrls: ["./userdetails.component.css"],
})
export class UserdetailsComponent implements OnInit {
  userDetails: any;
  userDetailsData: any;
  userROdetails: any;
  userRoareas: any;
  userROdetailsData: any;
  userDFOdetails: any;
  userDFOdetailsData: any;
  loading: boolean = false;
  breadCream: any;
  constructor(
    private router: Router,
    private detailService: DetailService,
    private userService: UserService
  ) { }

  ngOnInit(): void {
    this.getUserDetails();
    this.getUserROdetails();
    this.getUserDFOdetails();
    this.setBreadCrumb();
  }

  setBreadCrumb() {
    const userDetails = this.detailService.getItem("user");
    const userRODetails = this.detailService.getItem("RO-user");
    const userAdminDetails = this.detailService.getItem("DFO-user");
    if (userDetails && userDetails.length > 0) {
      this.breadCream = this.getBreadCrumbList("usermanagementuser");
    } else if (userRODetails && userRODetails.length > 0) {
      this.breadCream = this.getBreadCrumbList("usermanagementro");
    } else if (userAdminDetails && userAdminDetails.length > 0) {
      this.breadCream = this.getBreadCrumbList("usermanagementadmin");
    }
  }

  getBreadCrumbList(userManagement: string) {
    return [
      {
        name: "All Users",
        href: `layout/${userManagement}`,
        current: false,
      },
      {
        name: "View Details",
        href: "/layout/userdetails",
        current: true,
      },
    ];
  }

  getUserDetails() {
    this.userDetails = [];
    this.userDetailsData = [];
    const encryptedData = localStorage.getItem("details-user");
    if (encryptedData) {
      const decryptedData = CryptoJS.AES.decrypt(
        encryptedData,
        "details-user"
      ).toString(CryptoJS.enc.Utf8);
      const userData = JSON.parse(decryptedData);
      this.userDetails = userData;
      this.loading = true;
      this.userService.getUserDetils(userData[0].event).subscribe(
        (response) => {
          this.loading = false;
          this.userDetailsData = response.usersDetail;
          this.userDetailsData.gender =
            this.userDetailsData?.gender.trim() === "1" ? "Female" : "Male";
          this.userDetailsData.dateOfBirth = new Date(
            this.userDetailsData.dateOfBirth
          )
            .toLocaleDateString("en-GB")
            .split("/")
            .join("-");

        },
        (error) => {
          console.error(error, "details page error");
        }
      );
    }
  }

  getUserROdetails() {
    this.userROdetails = [];
    this.userROdetailsData = [];
    const encryptedData = localStorage.getItem("details-RO-user");
    if (encryptedData) {
      const decryptedData = CryptoJS.AES.decrypt(
        encryptedData,
        "details-RO-user"
      ).toString(CryptoJS.enc.Utf8);
      const userData = JSON.parse(decryptedData);
      this.userROdetails = userData;
      this.loading = true;
      this.userService.UserRODFODetils(userData[0].event).subscribe(
        (response) => {
          this.loading = false;
          this.userROdetailsData = response.adminsDetail;
          this.userRoareas = userData[0].areas;
        },
        (error) => {
          console.error(error, "details page error");
        }
      );
    }
  }

  getUserDFOdetails() {
    this.userDFOdetailsData = [];
    this.userDFOdetails = [];
    const encryptedData = localStorage.getItem("details-DFO-user");
    if (encryptedData) {
      const decryptedData = CryptoJS.AES.decrypt(
        encryptedData,
        "details-DFO-user"
      ).toString(CryptoJS.enc.Utf8);
      const userData = JSON.parse(decryptedData);
      this.userDFOdetails = userData;
      this.loading = true;
      this.userService.UserRODFODetils(userData[0].event).subscribe(
        (response) => {
          this.loading = false;
          this.userDFOdetailsData = response.adminsDetail;
        },
        (error) => {
          console.error(error, "details page error");
        }
      );
    }
  }

  getUserDFOdetailsFilter() {
    this.userDFOdetails = [];
    this.userDFOdetailsData = [];
    const encryptedData = localStorage.getItem("details-DFO-user");
    if (encryptedData) {
      const decryptedData = CryptoJS.AES.decrypt(
        encryptedData,
        "details-DFO-user"
      ).toString(CryptoJS.enc.Utf8);
      const userData = JSON.parse(decryptedData);
      this.userDFOdetails = userData;
      this.loading = true;
      this.userService.UserRODFODetils(userData[0].event).subscribe(
        (response) => {
          this.loading = false;
          this.userDFOdetailsData = response.adminsDetail;
          this.userDFOdetailsData.isActive = this.userDFOdetailsData?.isActive
            ? "Active"
            : "Inactive";
        },
        (error) => {
          console.error(error, "details page error");
        }
      );
    }
  }

  dateChange(event: any) {
    let newDate = new Date(event)
      .toLocaleDateString("en-GB")
      .split("/")
      .join("-");
    return newDate;
  }



  breadCrumbData(event: any) {

    if (event && event.name === "All Users") {
      localStorage.removeItem("details-user");
      localStorage.removeItem("details-RO-user");
      localStorage.removeItem("details-DFO-user");
    }

    this.router.navigate([event.href]);
  }

  clear() {
    this.userDetails = []
    this.userDetailsData = [];
    this.userROdetails = []
    this.userRoareas = [];
    this.userROdetailsData = [];
    this.userDFOdetails = [];
    this.userDFOdetailsData = [];
  }

  cancelDetails(event: any) {
    this.clear();
    this.router.navigate(["layout/usermanagementuser"]);
    localStorage.removeItem("details-user");
    // localStorage.removeItem("details-RO-user");
    // localStorage.removeItem("details-DFO-user");
  }

  cancelDetailsRO(event: any) {
    this.clear();
    this.router.navigate(["layout/usermanagementro"]);
    // localStorage.removeItem("details-user");
    localStorage.removeItem("details-RO-user");
    // localStorage.removeItem("details-DFO-user");
  }

  cancelDetailsDFO(event: any) {
    this.clear();
    this.router.navigate(["layout/usermanagementadmin"]);
    // localStorage.removeItem("details-user");
    // localStorage.removeItem("details-RO-user");
    localStorage.removeItem("details-DFO-user");
  }
}
