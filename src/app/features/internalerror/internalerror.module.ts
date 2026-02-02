import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { InternalerrorComponent } from './internalerror.component';
import { SharedModule } from '../../shared/shared.module';
import { MatDialogModule } from '@angular/material';
import { CalendarModule } from 'primeng/calendar';

@NgModule({
    declarations: [
       InternalerrorComponent
    ],
    imports: [
        CommonModule,
        RouterModule.forChild([
        {path: '', component:  InternalerrorComponent},
        ]),
        SharedModule, CalendarModule
    ],
    providers: [],
    bootstrap: []
})
export class InternalErrorModule { }