import { NgModule } from "@angular/core";
import {OverlayPanelModule} from 'primeng/overlaypanel';
import {ProgressBarModule} from 'primeng/progressbar';
import { TableModule } from 'primeng/table';
import { DropdownModule } from 'primeng/dropdown';
import { MultiSelectModule } from 'primeng/multiselect';
import {PaginatorModule} from 'primeng/paginator';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AutoCompleteModule } from 'primeng/autocomplete';
import {CalendarModule} from 'primeng/calendar';
import { TooltipModule } from 'primeng/tooltip';
import {CheckboxModule} from 'primeng/checkbox';
import { DynamicFormComponent } from './dynamic-form.component';
import { ButtonComponent } from './button/button.component';
import { ErrorMessageComponent } from './error-message/error-message.component';
import { AngularEditorModule } from '@kolkov/angular-editor';

@NgModule({
    declarations:[
        DynamicFormComponent,
        ButtonComponent,
        ErrorMessageComponent,
        
    ],
    imports:[OverlayPanelModule,ProgressBarModule, DropdownModule,AutoCompleteModule, MultiSelectModule,PaginatorModule,TableModule,FormsModule,ReactiveFormsModule,CommonModule,CalendarModule,TooltipModule,CheckboxModule,AngularEditorModule],
    exports:[OverlayPanelModule,ProgressBarModule, DropdownModule,AutoCompleteModule , MultiSelectModule,PaginatorModule,TooltipModule,CheckboxModule,DynamicFormComponent,ButtonComponent,ErrorMessageComponent,AngularEditorModule],
    providers: [ 
      
    ],
})
    
    export class DynamicFormModule{
    
    }