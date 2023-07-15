import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AssetsComponent } from './assets.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { MatDialogModule } from '@angular/material';
import { AssetdetailsComponent } from './assetdetails/assetdetails.component';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { FieldsetModule } from "primeng/fieldset";

import { StepsModule } from "primeng/steps";
@NgModule({
    declarations: [
        AssetsComponent,
        AssetdetailsComponent
       
    ],
    imports: [
        CommonModule,
        RouterModule.forChild([
        {path: '', component: AssetsComponent},
        {path: 'assets-details', component: AssetdetailsComponent},
        ]),
        SharedModule,MatDialogModule,FieldsetModule,StepsModule ,  InputTextareaModule,
    ],
    providers: [],
    bootstrap: []
})
export class AssetsModule { }