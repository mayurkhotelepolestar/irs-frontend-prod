import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from '../login/login.component';
import { RouterModule } from '@angular/router';
import { DynamicFormModule } from 'src/app/shared/dynamic-form/dynamic-form.module';
import { SharedModule } from '../../shared/shared.module';
import { RecaptchaV3Module, RECAPTCHA_V3_SITE_KEY } from 'ng-recaptcha';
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
        DynamicFormModule,
        SharedModule ,
        RecaptchaV3Module
    ],
    providers: [  { provide: RECAPTCHA_V3_SITE_KEY, useValue: '6Le8C-ArAAAAAI5ScSSc20zpG7XQr_iwG4SXffYB' }],
    bootstrap: []
})
export class LoginModule { }
