import { NgModule } from '@angular/core';
import {
  MatTabsModule
  } from "@angular/material";
import { CommonModule } from '@angular/common';
import {DialogModule} from 'primeng/dialog';
import { DynamicFormModule } from './dynamic-form/dynamic-form.module';
import { DynamicTableModule } from './dynamic-table/dynamic-table.module';
import { MaterialModule } from './material.module';
import { IndianCurrency } from './pipe/indianCurrency.pipe';
// import { AngularEditorModule } from '@kolkov/angular-editor';


@NgModule({
  declarations: [IndianCurrency],
  imports: [
    DynamicFormModule,
    DynamicTableModule,
    MatTabsModule,
    CommonModule,
    DialogModule,
    MaterialModule,
    // AngularEditorModule
  ],
  providers: [
  ],
  exports: [DynamicFormModule,DynamicTableModule,MatTabsModule,DialogModule,MaterialModule,IndianCurrency],
  entryComponents: []
})
export class SharedModule { }
