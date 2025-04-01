import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './auth.guard';
import { AdvanceRequestComponent } from './Components/AdvanceRequestMgnt/AdvanceRequest/advance-request.component';
import { AdvanceSaplingDetailComponent } from './Components/AdvanceRequestMgnt/AdvanceRequestDetail/advance-sapling-detail.component';
import { DashboardComponent } from './Components/Dashboard/Dashboard.component';
import { LayoutComponent } from './Components/Layout/Layout.component';
import { LoginComponent } from './Components/Login/Login.component';
import { NurseryDetailComponent } from './Components/NurseryMgnt/NurseryDetail/NurseryDetail.component';
import { NurseryManagementComponent } from './Components/NurseryMgnt/NurseryManagement/NurseryManagement.component';
import { ProfileComponent } from './Components/Profile/Profile.component';
import { SaplingDetailComponent } from './Components/SaplingMgnt/SaplingDetailPage/sapling-detail.component';
import { SaplingManagementComponent } from './Components/SaplingMgnt/SaplingManagement/SaplingManagement.component';
import { SchemesComponent } from './Components/SchemeMgnt/Schemes/Schemes.component';
import { SchemesDetailComponent } from './Components/SchemeMgnt/SchemesDetail/SchemesDetail.component';
import { UserManagementAdminComponent } from './Components/UserMgnt/UserManagementAdmin/UserManagementAdmin.component';
import { UserManagementROComponent } from './Components/UserMgnt/UserManagementRO/UserManagementRO.component';
import { UserManagementUserComponent } from './Components/UserMgnt/UserManagementUser/UserManagementUser.component';
import { UserdetailsComponent } from './Components/UserMgnt/common/userdetails/userdetails.component';
import { PolicyComponent } from './policy/policy.component';
import { DeleteRequestComponent } from './delete-request/delete-request.component';
import { PolicyROComponent } from './policy-ro/policy-ro.component';


const routes: Routes = [
     {
          path: 'privacypolicyro',
          component: PolicyROComponent,
     },
     {
          path: 'privacypolicy',
          component: PolicyComponent,
     },
     {
          path: 'deleteaccount',
          component: DeleteRequestComponent,
     },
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