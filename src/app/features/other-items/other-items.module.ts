import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { OtherItemsComponent } from './other-items.component';
import { SharedModule } from '../../shared/shared.module';
import {MatChipsModule} from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material';

@NgModule({
    declarations: [
        OtherItemsComponent
    ],
    imports: [
        CommonModule,
        RouterModule.forChild([
        {path: '', component: OtherItemsComponent}
        ]),
        SharedModule,
        MatChipsModule,
        MatIconModule,
        MatButtonModule
    ],
    providers: [],
    bootstrap: []
})
export class OtherItemsModule { }
