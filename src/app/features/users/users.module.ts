import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UsersComponent } from './users.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { MatDialogModule } from '@angular/material';
import { UserdataComponent } from './userdata/userdata.component';



@NgModule({
    declarations: [
        UsersComponent,
        UserdataComponent,
       
    ],
    imports: [
        CommonModule,
        RouterModule.forChild([
        {path: '', component: UsersComponent}
        ]),
        SharedModule,MatDialogModule
    ],
    providers: [],
    bootstrap: []
})
export class UsersModule { }
