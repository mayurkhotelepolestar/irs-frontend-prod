import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProcurementComponent } from './procurement.component';
import { SharedModule } from '../../shared/shared.module';


@NgModule({
    declarations: [
        ProcurementComponent
    ],
    imports: [
        CommonModule,
        RouterModule.forChild([
        {path: '', component: ProcurementComponent}
        ]),
        SharedModule
    ],
    providers: [],
    bootstrap: []
})
export class ProcurementModule { }
