import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { DeactivateRequestComponent } from './deactivate-request.component';
import { RaiseRequestComponent } from '../procurement/raise-request/raise-request.component';


@NgModule({
    declarations: [
        DeactivateRequestComponent
    ],
    imports: [
        CommonModule,
        RouterModule.forChild([
        {path: '', component: DeactivateRequestComponent},
        {path: 'suspend-request/:id/:type/:userid', component: RaiseRequestComponent},
        ]),
        SharedModule
    ],
    providers: [],
    bootstrap: []
})
export class DeactivateRequestModule { }
