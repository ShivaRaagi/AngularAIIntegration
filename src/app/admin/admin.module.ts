import { NgModule } from '@angular/core';
import { AdminComponent } from './admin.component';
import { UsersComponent } from './users/users.component';
import { RolesComponent } from './roles/roles.component';
import { MaintenanceComponent } from './maintenance/maintenance.component';
import { AuditLogsComponent } from './audit-logs/audit-logs.component';
import { AdminRoutingModule } from './admin-routing.module';

@NgModule({
  declarations: [
    AdminComponent,
    UsersComponent,
    RolesComponent,
    MaintenanceComponent,
    AuditLogsComponent
  ],
  imports: [
    AdminRoutingModule
  ],
  providers: [],
})
export class AdminModule { }
