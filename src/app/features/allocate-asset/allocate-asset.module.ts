import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { SharedModule } from 'src/app/shared/shared.module';
import { AllocateAssetComponent } from './allocate-asset.component';
import {CalendarModule} from 'primeng/calendar';

import { FieldsetModule } from "primeng/fieldset";





@NgModule({
    declarations: [
    AllocateAssetComponent
    
    ],
    imports: [
        CommonModule,
        RouterModule.forChild([
            {path: '', component: AllocateAssetComponent},
    
        ]),
        SharedModule , CalendarModule , FieldsetModule
    ],
    providers: [],
    bootstrap: []
})
export class AllocateModule { }