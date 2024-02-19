import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
 import { LayoutComponent } from './Layout/Layout.component'; import { DashboardComponent } from './Dashboard/Dashboard.component'; import { EditprofileComponent } from './Editprofile/Editprofile.component'; import { NurseryManagementComponent } from './NurseryManagement/NurseryManagement.component'; import { UserManagementUserComponent } from './UserManagementUser/UserManagementUser.component'; import { UserManagementROComponent } from './UserManagementRO/UserManagementRO.component'; import { UserManagementAdminComponent } from './UserManagementAdmin/UserManagementAdmin.component'; import { SchemesComponent } from './Schemes/Schemes.component'; import { SaplingManagementComponent } from './SaplingManagement/SaplingManagement.component';
import { LoginComponent } from './Login/Login.component';
import { AdvanceRequestComponent } from './advance-request/advance-request.component';


const routes: Routes = [
{path:"login",
component:LoginComponent,
},
{path: "layout",
component:LayoutComponent,
children: [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' }, // Default to dashboard
    { path: 'dashboard', component: DashboardComponent },
    {path: "nurserymanagement",component:NurseryManagementComponent},
    {path: "usermanagementuser",component:UserManagementUserComponent},
    {path: "usermanagementro",component:UserManagementROComponent},
    {path: "usermanagementadmin",component:UserManagementAdminComponent,
children:[
]},
     {path: "schemes",component:SchemesComponent,
children:[
]},
     {path: "advancerequest",component:AdvanceRequestComponent,
children:[
]},
     {path: "saplingmanagement",component:SaplingManagementComponent,
children:[
]},
{path: "editprofile",component:EditprofileComponent,
children:[
]},

    // Add other child routes here
  ]
},

{ path: '', redirectTo: 'login', pathMatch: 'full' },
// { path: '', component: LoginComponent },
{ path: '**', redirectTo: 'login' } 
]

@NgModule({
imports: [RouterModule.forRoot(routes)],
exports: [RouterModule]
})
export class AppRoutingModule { }