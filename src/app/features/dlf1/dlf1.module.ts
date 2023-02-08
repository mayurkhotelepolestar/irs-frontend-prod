import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RouterModule } from '@angular/router';
import { DynamicFormModule } from 'src/app/shared/dynamic-form/dynamic-form.module';
import { SharedModule } from '../../shared/shared.module';
import { Dlf1Component } from './dlf1.component';

@NgModule({
    declarations: [
        Dlf1Component
    ],
    imports: [
        CommonModule,
        RouterModule.forChild([
            // {path: '', redirectTo: 'login/sso', pathMatch: 'full'},
        {path: 'login/sso', component: Dlf1Component}
        ]),
        DynamicFormModule,
        SharedModule
    ],
    providers: [],
    bootstrap: []
})
export class DlfModule {}