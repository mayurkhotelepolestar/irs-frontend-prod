import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MasterComponent } from './master.component';
import { SharedModule } from '../../shared/shared.module';
import {MatChipsModule} from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material';

@NgModule({
    declarations: [
        MasterComponent
    ],
    imports: [
        CommonModule,
        RouterModule.forChild([
        // {path:'',redirectTo:'master',pathMatch:'full'},
        {path: '', component: MasterComponent}
        ]),
        MatChipsModule,
        MatIconModule,
        MatButtonModule,
        SharedModule
    ],
    providers: [],
    bootstrap: []
})
export class MasterModule { }
