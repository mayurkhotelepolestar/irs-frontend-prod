import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProcurementComponent } from './procurement.component';
import { SharedModule } from '../../shared/shared.module';
import { RaiseRequestComponent } from './raise-request/raise-request.component';
import {MatChipsModule} from '@angular/material/chips';
import { ApproveRequestComponent } from './approve-request/approve-request.component';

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
        {path: 'approve-request/:id/:type', component: RaiseRequestComponent},
        {path: 'approve-request', component: ApproveRequestComponent},
        ]),
        SharedModule,
        MatChipsModule
    ],
    providers: [],
    bootstrap: []
})
export class ProcurementModule { }
