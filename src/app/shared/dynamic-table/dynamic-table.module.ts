import { NgModule } from "@angular/core";
import {OverlayPanelModule} from 'primeng/overlaypanel';
import {ProgressBarModule} from 'primeng/progressbar';
import { DropdownModule } from 'primeng/dropdown';
import { MultiSelectModule } from 'primeng/multiselect';
import {PaginatorModule} from 'primeng/paginator';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {CalendarModule} from 'primeng/calendar';
import { TooltipModule } from 'primeng/tooltip';
import {  DynamicTableComponent } from './dynamic-table.component';
import { TableModule } from 'primeng/table';

@NgModule({
    declarations:[
        DynamicTableComponent
    ],
    imports:[OverlayPanelModule,ProgressBarModule, DropdownModule, MultiSelectModule,PaginatorModule,TableModule,FormsModule,ReactiveFormsModule,CommonModule,CalendarModule,TooltipModule],
    exports:[OverlayPanelModule,ProgressBarModule, DropdownModule, MultiSelectModule,PaginatorModule,DynamicTableComponent,TooltipModule,TableModule],
    providers: [ 
      
    ],
})
    
    export class DynamicTableModule{
    
    }