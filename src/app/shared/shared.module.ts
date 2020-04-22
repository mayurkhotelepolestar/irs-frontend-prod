import { NgModule } from '@angular/core';
import {
  MatTabsModule
  } from "@angular/material";
import { CommonModule } from '@angular/common';
import {DialogModule} from 'primeng/dialog';
import { DynamicFormModule } from './dynamic-form/dynamic-form.module';
import { DynamicTableModule } from './dynamic-table/dynamic-table.module';

@NgModule({
  declarations: [],
  imports: [
    DynamicFormModule,
    DynamicTableModule,
    MatTabsModule,
    CommonModule,
    DialogModule,
  ],
  providers: [
  ],
  exports: [DynamicFormModule,DynamicTableModule,MatTabsModule,DialogModule],
  entryComponents: []
})
export class SharedModule { }
