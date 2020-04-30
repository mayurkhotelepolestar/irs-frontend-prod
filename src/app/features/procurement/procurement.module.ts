import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProcurementComponent } from './procurement.component';
import { SharedModule } from '../../shared/shared.module';
import { RaiseRequestComponent } from './raise-request/raise-request.component';
import { ProcurementResolver } from './procurement.resolver';
import {MatChipsModule} from '@angular/material/chips';

@NgModule({
    declarations: [
        ProcurementComponent,
        RaiseRequestComponent
    ],
    imports: [
        CommonModule,
        RouterModule.forChild([
        {path: '', component: ProcurementComponent},
        {path: 'raise-request', component: RaiseRequestComponent},
        ]),
        SharedModule,
        MatChipsModule
    ],
    providers: [],
    bootstrap: []
})
export class ProcurementModule { }
