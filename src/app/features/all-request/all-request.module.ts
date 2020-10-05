import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { AllRequestComponent } from './all-request.component';


@NgModule({
    declarations: [
        AllRequestComponent
    ],
    imports: [
        CommonModule,
        RouterModule.forChild([
        {path: '', component: AllRequestComponent}
        ]),
        SharedModule
    ],
    providers: [],
    bootstrap: []
})
export class AllRequestModule { }
