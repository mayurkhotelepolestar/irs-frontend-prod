import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { OtherItemsComponent } from './other-items.component';
import { SharedModule } from '../../shared/shared.module';
import {MatChipsModule} from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material';
import { ViewItemsComponent } from './view-items/view-items.component';
import { OwlModule } from 'ngx-owl-carousel';

@NgModule({
    declarations: [
        OtherItemsComponent,
        ViewItemsComponent
    ],
    imports: [
        CommonModule,
        RouterModule.forChild([
        {path: '', component: OtherItemsComponent},
        {path: 'reports/:tab', component: OtherItemsComponent},
        {path: 'view-items/:id/:status/:tab', component: ViewItemsComponent},
        {path: 'review-items/:id/:tab', component: ViewItemsComponent},
        {path: 'approve-items/:id/:tab', component: ViewItemsComponent}, 
        ]),
        SharedModule,
        MatChipsModule,
        MatIconModule,
        MatButtonModule,
        OwlModule
    ],
    providers: [],
    bootstrap: []
})
export class OtherItemsModule { }
