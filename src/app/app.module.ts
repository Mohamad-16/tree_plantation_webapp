import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { CommonModule, DatePipe } from "@angular/common";
import { SharedModule } from "app/shared/shared.module";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { AppComponent } from "./app.component";
import { BrowserModule } from "@angular/platform-browser";
import { HTTP_INTERCEPTORS, HttpClientModule } from "@angular/common/http";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";

import { AppRoutingModule } from "./app-routing.module";
import { AdvanceRequestComponent } from "./Components/AdvanceRequestMgnt/AdvanceRequest/advance-request.component";
import { AdvanceSaplingDetailComponent } from "./Components/AdvanceRequestMgnt/AdvanceRequestDetail/advance-sapling-detail.component";
import { DashboardComponent } from "./Components/Dashboard/Dashboard.component";
import { LayoutComponent } from "./Components/Layout/Layout.component";
import { LoginComponent } from "./Components/Login/Login.component";
import { NurseryDetailComponent } from "./Components/NurseryMgnt/NurseryDetail/NurseryDetail.component";
import { NurseryManagementComponent } from "./Components/NurseryMgnt/NurseryManagement/NurseryManagement.component";
import { ProfileComponent } from "./Components/Profile/Profile.component";
import { SaplingDetailComponent } from "./Components/SaplingMgnt/SaplingDetailPage/sapling-detail.component";
import { SaplingManagementComponent } from "./Components/SaplingMgnt/SaplingManagement/SaplingManagement.component";
import { SchemesComponent } from "./Components/SchemeMgnt/Schemes/Schemes.component";
import { SchemesDetailComponent } from "./Components/SchemeMgnt/SchemesDetail/SchemesDetail.component";
import { UserManagementAdminComponent } from "./Components/UserMgnt/UserManagementAdmin/UserManagementAdmin.component";
import { UserManagementROComponent } from "./Components/UserMgnt/UserManagementRO/UserManagementRO.component";
import { UserManagementUserComponent } from "./Components/UserMgnt/UserManagementUser/UserManagementUser.component";
import { UserdetailsComponent } from "./Components/UserMgnt/common/userdetails/userdetails.component";
import { HmLoader } from "./shared/HmLoader/HmLoader";
import { DynamicMaxWidthDirective } from "./Directives/dynamic-max-width.directive";
import { TokenInterceptorService } from "./Services/Common/Inerceptor/token-interceptor.service";
import { PolicyComponent } from './policy/policy.component';
import { DeleteRequestComponent } from './delete-request/delete-request.component';
import { PolicyROComponent } from './policy-ro/policy-ro.component';

@NgModule({
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptorService,
      multi: true,
    },
    DatePipe,
  ],
  declarations: [
    AppComponent,
    LayoutComponent,
    DashboardComponent,
    ProfileComponent,
    NurseryManagementComponent,
    UserManagementUserComponent,
    UserManagementROComponent,
    UserManagementAdminComponent,
    SchemesComponent,
    SaplingManagementComponent,
    LoginComponent,
    SchemesDetailComponent,
    NurseryDetailComponent,
    AdvanceRequestComponent,
    UserdetailsComponent,
    HmLoader,
    SaplingDetailComponent,
    AdvanceSaplingDetailComponent,
    DynamicMaxWidthDirective,
    PolicyComponent,
    DeleteRequestComponent,
    PolicyROComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  bootstrap: [AppComponent],
  imports: [
    AppRoutingModule,
    BrowserModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule,
    BrowserAnimationsModule,
    HttpClientModule,
  ],
})
export class AppModule {}
