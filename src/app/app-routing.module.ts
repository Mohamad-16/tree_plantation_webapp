import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
 import { LayoutComponent } from './Layout/Layout.component'; import { DashboardComponent } from './Dashboard/Dashboard.component'; import { EditprofileComponent } from './Editprofile/Editprofile.component'; import { NurseryManagementComponent } from './NurseryManagement/NurseryManagement.component'; import { UserManagementUserComponent } from './UserManagementUser/UserManagementUser.component'; import { UserManagementROComponent } from './UserManagementRO/UserManagementRO.component'; import { UserManagementAdminComponent } from './UserManagementAdmin/UserManagementAdmin.component'; import { SchemesComponent } from './Schemes/Schemes.component'; import { SaplingManagementComponent } from './SaplingManagement/SaplingManagement.component';

const routes: Routes = [
{path: "layout",
component:LayoutComponent,
children:[
]},
{path: "dashboard",
component:DashboardComponent,
children:[
]},
{path: "editprofile",
component:EditprofileComponent,
children:[
]},
{path: "nurserymanagement",
component:NurseryManagementComponent,
children:[
]},
{path: "usermanagementuser",
component:UserManagementUserComponent,
children:[
]},
{path: "usermanagementro",
component:UserManagementROComponent,
children:[
]},
{path: "usermanagementadmin",
component:UserManagementAdminComponent,
children:[
]},
{path: "schemes",
component:SchemesComponent,
children:[
]},
{path: "saplingmanagement",
component:SaplingManagementComponent,
children:[
]},
]

@NgModule({
imports: [RouterModule.forRoot(routes)],
exports: [RouterModule]
})
export class AppRoutingModule { }