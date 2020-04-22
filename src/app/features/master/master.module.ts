import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MasterComponent } from './master.component';
import { SharedModule } from '../../shared/shared.module';


@NgModule({
    declarations: [
        MasterComponent
    ],
    imports: [
        CommonModule,
        RouterModule.forChild([
        {path:'',redirectTo:'master',pathMatch:'full'},
        {path: 'master', component: MasterComponent}
        ]),
        SharedModule
    ],
    providers: [],
    bootstrap: []
})
export class MasterModule { }
