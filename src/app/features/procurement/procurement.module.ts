import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProcurementComponent } from './procurement.component';
import { SharedModule } from '../../shared/shared.module';
import { RaiseRequestComponent } from './raise-request/raise-request.component';
import {MatChipsModule} from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { ApproveRequestComponent } from './approve-request/approve-request.component';
import { MatButtonModule } from '@angular/material';
import { OwlModule } from 'ngx-owl-carousel';
import { TooltipModule } from 'primeng/tooltip';
import { AngularEditorModule } from '@kolkov/angular-editor';
import {CalendarModule} from 'primeng/calendar';
import { FieldsetModule } from "primeng/fieldset";
@NgModule({
    declarations: [
        ProcurementComponent,
        RaiseRequestComponent,
        ApproveRequestComponent
    ],
    imports: [
        CommonModule,
        RouterModule.forChild([
        {path: '', component: ProcurementComponent},
        {path: 'raise-request', component: RaiseRequestComponent},
        {path: 'view-request/:id/:type', component: RaiseRequestComponent},
        {path: 'user-approval/:id/:type', component: RaiseRequestComponent},        
        {path: 'edit-request/:id/:type', component: RaiseRequestComponent},
        {path: 'delivery/:id/:type', component: RaiseRequestComponent},
        {path: 'userdelivery/:id/:type', component: RaiseRequestComponent},
        {path: 'approve-request/:id/:type/:status/:userid', component: RaiseRequestComponent},
        {path: 'approve-request', component: ApproveRequestComponent},
        {path: 'approve-request/:status', component: ApproveRequestComponent},
        {path: 'update-vendor/:id/:type/:status/:userid', component: RaiseRequestComponent},
        ]),
        SharedModule,
        MatChipsModule,
        MatIconModule,
        MatButtonModule,
        OwlModule,
        TooltipModule,
        AngularEditorModule,
        CalendarModule , FieldsetModule
    ],
    providers: [],
    bootstrap: []
})
export class ProcurementModule { }
