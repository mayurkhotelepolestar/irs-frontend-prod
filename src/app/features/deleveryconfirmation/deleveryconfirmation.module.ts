import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { SharedModule } from 'src/app/shared/shared.module';
import { MatDialogModule } from '@angular/material';


import { FieldsetModule } from "primeng/fieldset";
import {CalendarModule} from 'primeng/calendar';

import { StepsModule } from "primeng/steps";

import { RaiseRequestComponent } from '../procurement/raise-request/raise-request.component';



import { DeleveryconfirmationComponent } from './deleveryconfirmation.component';








@NgModule({
    declarations: [

      DeleveryconfirmationComponent
    ],
    imports: [
        CommonModule,
        RouterModule.forChild([
        {path: '', component: DeleveryconfirmationComponent},
        {path: 'delivery-request/:id/:type/:userid', component: RaiseRequestComponent},
        {path: 'delivery-view/:id/:type/:userid', component: RaiseRequestComponent},
        {path: 'partialdelivery-view/:id/:type/:userid', component: RaiseRequestComponent},
        ]),
        SharedModule , CalendarModule 
    ],
    providers: [],
    bootstrap: []
})
export class DeliveryModule { }