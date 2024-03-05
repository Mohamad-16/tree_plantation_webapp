import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './Layout/Layout.component'; import { DashboardComponent } from './Dashboard/Dashboard.component'; import { ProfileComponent } from './Profile/Profile.component'; import { NurseryManagementComponent } from './NurseryManagement/NurseryManagement.component'; import { UserManagementUserComponent } from './UserManagementUser/UserManagementUser.component'; import { UserManagementROComponent } from './UserManagementRO/UserManagementRO.component'; import { UserManagementAdminComponent } from './UserManagementAdmin/UserManagementAdmin.component'; import { SchemesComponent } from './Schemes/Schemes.component'; import { SaplingManagementComponent } from './SaplingManagement/SaplingManagement.component';
import { LoginComponent } from './Login/Login.component';
import { AdvanceRequestComponent } from './advance-request/advance-request.component';
import { UserdetailsComponent } from './UserManagementUser/common/userdetails/userdetails.component';
import { SchemesDetailComponent } from './SchemesDetail/SchemesDetail.component';
import { NurseryDetailComponent } from './NurseryDetail/NurseryDetail.component';
import { SaplingDetailComponent } from './sapling-detail/sapling-detail.component';
import { AdvanceSaplingDetailComponent } from './advance-sapling-detail/advance-sapling-detail.component';
import { AuthGuard } from './auth.guard';

const routes: Routes = [
     {
         path: "login",
         component: LoginComponent,
     },
     {
          path: "layout",
          component: LayoutComponent,
          canActivate: [AuthGuard],
          children: [

               {
                    path: 'dashboard', component: DashboardComponent, 
                    children: [
                    ]
               },
               {
                    path: "nurserymanagement", component: NurseryManagementComponent,
                    children: [
                    ]
               },
               {
                    path: "usermanagementuser", component: UserManagementUserComponent,
                    children: [
                    ]
               },
               { path: "userdetails", component: UserdetailsComponent },
               {
                    path: "usermanagementro", component: UserManagementROComponent,
                    children: [
                    ]
               },
               {
                    path: "usermanagementadmin", component: UserManagementAdminComponent,
                    children: [
                    ]
               },
               {
                    path: "schemes", component: SchemesComponent,
                    children: [
                    ]
               },
               {
                    path: "advancerequest", component: AdvanceRequestComponent,
                    children: [
                    ]
               },
               {
                    path: "saplingmanagement", component: SaplingManagementComponent,
                    children: [
                    ]
               },
               {
                    path: "profile", component: ProfileComponent,
                    children: [
                    ]
               },
               {
                    path: "schemesDetail", component: SchemesDetailComponent,
                    children: [
                    ]
               },
               {
                    path: "saplingDetail", component: SaplingDetailComponent,
                    children: [
                    ]
               },
               {
                    path: "advancesaplingDetail", component: AdvanceSaplingDetailComponent,
                    children: [
                    ]
               },
               {
                    path: "nurseryDetail", component: NurseryDetailComponent,
                    children: [
                    ]
               },
               { path: '', redirectTo: 'dashboard', pathMatch: 'full' },


          ]
     },
 
     { path: '', redirectTo: 'login', pathMatch: 'full' },
     { path: '**', redirectTo: 'login' }
 ]
 
@NgModule({
     imports: [RouterModule.forRoot(routes)],
     exports: [RouterModule]
})
export class AppRoutingModule { }