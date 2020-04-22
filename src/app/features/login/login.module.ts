import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from '../login/login.component';
import { RouterModule } from '@angular/router';
import { DynamicFormModule } from 'src/app/shared/dynamic-form/dynamic-form.module';

@NgModule({
    declarations: [
        LoginComponent,
    ],
    imports: [
        CommonModule,
        RouterModule.forChild([
        {path: '', redirectTo: 'login', pathMatch: 'full'},
        {path: 'login', component: LoginComponent}
        ]),
        DynamicFormModule
    ],
    providers: [],
    bootstrap: []
})
export class LoginModule { }
