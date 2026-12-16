import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import {HttpClientModule} from '@angular/common/http';
import { SharedModule } from 'src/app/shared/shared.module';
import { MatDialogModule } from '@angular/material';
import { FieldsetModule } from "primeng/fieldset";
import { AssetManagementDashboardComponent } from './asset-management-dashboard/asset-management-dashboard.component';
import { FormsModule } from "@angular/forms";
import {CalendarModule} from 'primeng/calendar';

import { StepsModule } from "primeng/steps";
import { Ng2CompleterModule } from 'ng2-completer';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { StoreOperationComponent } from './store-operation.component';

import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatInputModule } from '@angular/material/input';

@NgModule({
    declarations: [
        StoreOperationComponent ,
        AssetManagementDashboardComponent
      
    ],
    imports: [
        CommonModule,
        ReactiveFormsModule,
        HttpClientModule,
        FormsModule,
        MatAutocompleteModule,
        MatInputModule,
        
        AutoCompleteModule,
        Ng2CompleterModule ,
        RouterModule.forChild([
        {path: '', component: StoreOperationComponent},
       
    
        ]),
        SharedModule , CalendarModule ,FieldsetModule
    ],
    providers: [],
    bootstrap: []
})
export class StoreOperationModule { }