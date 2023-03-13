import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import {HttpClientModule} from '@angular/common/http';
import { SharedModule } from 'src/app/shared/shared.module';
import { MatDialogModule } from '@angular/material';
import { FieldsetModule } from "primeng/fieldset";

import { FormsModule } from "@angular/forms";
import {CalendarModule} from 'primeng/calendar';

import { StepsModule } from "primeng/steps";


import { StoreOperationComponent } from './store-operation.component';



@NgModule({
    declarations: [
        StoreOperationComponent
      
    ],
    imports: [
        CommonModule,
        ReactiveFormsModule,
        HttpClientModule,
        FormsModule,
        RouterModule.forChild([
        {path: '', component: StoreOperationComponent},
       
    
        ]),
        SharedModule , CalendarModule ,FieldsetModule
    ],
    providers: [],
    bootstrap: []
})
export class StoreOperationModule { }