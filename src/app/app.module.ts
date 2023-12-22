import { CUSTOM_ELEMENTS_SCHEMA,NgModule } from '@angular/core';
    import { CommonModule } from '@angular/common';
    import { SharedModule } from 'app/shared/shared.module';
    import { FormsModule, ReactiveFormsModule } from '@angular/forms';
    import { AppComponent } from './app.component';
    import { BrowserModule } from '@angular/platform-browser';

     import { LayoutComponent } from './Layout/Layout.component'; 
     import { DashboardComponent } from './Dashboard/Dashboard.component'; 
     import { EditprofileComponent } from './Editprofile/Editprofile.component'; 
     import { NurseryManagementComponent } from './NurseryManagement/NurseryManagement.component'; 
     import { UserManagementUserComponent } from './UserManagementUser/UserManagementUser.component'; 
     import { UserManagementROComponent } from './UserManagementRO/UserManagementRO.component'; 
     import { UserManagementAdminComponent } from './UserManagementAdmin/UserManagementAdmin.component';
      import { SchemesComponent } from './Schemes/Schemes.component';
       import { SaplingManagementComponent } from './SaplingManagement/SaplingManagement.component';
    import { AppRoutingModule } from './app-routing.module';
   
    
    @NgModule({
     
      declarations: [
        AppComponent,
        LayoutComponent,
        DashboardComponent,
        EditprofileComponent,
        NurseryManagementComponent,
        UserManagementUserComponent,
        UserManagementROComponent,
        UserManagementAdminComponent,
        SchemesComponent,
        SaplingManagementComponent
      ],
      imports: [
        AppRoutingModule,
        BrowserModule,
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        SharedModule
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      bootstrap: [AppComponent]
    })
    export class AppModule { }