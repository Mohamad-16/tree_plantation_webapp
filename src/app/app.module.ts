import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { LayoutComponent } from './Layout/Layout.component';
import { DashboardComponent } from './Dashboard/Dashboard.component';
import { NurseryManagementComponent } from './NurseryManagement/NurseryManagement.component';
import { UserManagementUserComponent } from './UserManagementUser/UserManagementUser.component';
import { UserManagementROComponent } from './UserManagementRO/UserManagementRO.component';
import { UserManagementAdminComponent } from './UserManagementAdmin/UserManagementAdmin.component';
import { SchemesComponent } from './Schemes/Schemes.component';
import { SaplingManagementComponent } from './SaplingManagement/SaplingManagement.component';
import { AppRoutingModule } from './app-routing.module';
import { LoginComponent } from './Login/Login.component';
import { ApiService } from '@app/api.service';
import { ProfileComponent } from './Profile/Profile.component';
import { SchemesDetailComponent } from './SchemesDetail/SchemesDetail.component';
import { NurseryDetailComponent } from './NurseryDetail/NurseryDetail.component';
import { UserdetailsComponent } from './UserManagementUser/common/userdetails/userdetails.component';
import { HmLoader } from './shared/HmLoader/HmLoader';
import { SaplingDetailComponent } from './SaplingDetailPage/sapling-detail.component';
import { AdvanceSaplingDetailComponent } from './AdvanceRequestDetail/advance-sapling-detail.component';
import { AdvanceRequestComponent } from './AdvanceRequest/advance-request.component';





@NgModule({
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
        HttpClientModule

    ]
})
export class AppModule { }