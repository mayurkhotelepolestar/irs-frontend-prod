import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { AllRequestComponent } from './all-request.component';
import { RaiseRequestComponent } from '../procurement/raise-request/raise-request.component';


@NgModule({
    declarations: [
        AllRequestComponent
    ],
    imports: [
        CommonModule,
        RouterModule.forChild([
        {path: '', component: AllRequestComponent},
        {path: 'display-request/:id/:type/:status/:userid', component: RaiseRequestComponent},
        ]),
        SharedModule
    ],
    providers: [],
    bootstrap: []
})
export class AllRequestModule { }
