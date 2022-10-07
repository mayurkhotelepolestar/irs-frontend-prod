import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PoComponent } from './po.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { MatDialogModule } from '@angular/material';


import { FieldsetModule } from "primeng/fieldset";
import {CalendarModule} from 'primeng/calendar';

import { StepsModule } from "primeng/steps";
import { PodetailsComponent } from './podetails/podetails.component';
import { RaiseRequestComponent } from '../procurement/raise-request/raise-request.component';




@NgModule({
    declarations: [

       PoComponent,
   
       PodetailsComponent
    ],
    imports: [
        CommonModule,
        RouterModule.forChild([
        {path: '', component: PoComponent},
        {path: 'po-details', component:PodetailsComponent},
    
        ]),
        SharedModule , CalendarModule 
    ],
    providers: [],
    bootstrap: []
})
export class PoModule { }