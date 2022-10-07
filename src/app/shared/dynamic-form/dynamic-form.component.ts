import { Component, OnInit, Input, ViewChild, Output, EventEmitter, ElementRef, ViewChildren, QueryList, Injectable, AfterViewInit } from '@angular/core';
import { FormBuilder, FormGroup, FormGroupDirective, FormControl } from '@angular/forms';
import * as _ from 'underscore';
import { CalendarModule } from 'primeng/calendar';
import {DateAdapter, MAT_DATE_FORMATS} from '@angular/material/core';
import { AngularEditorConfig } from '@kolkov/angular-editor';

// import { tinymce } from '@tinymce/tinymce-angular/editor/editor.component';
// export const MY_FORMATS = {
//   parse: {
//     dateInput: 'LL',
//   },
//   display: {
//     dateInput: 'LL',
//     monthYearLabel: 'MMM YYYY',
//     dateA11yLabel: 'LL',
//     monthYearA11yLabel: 'MMMM YYYY',
//   },
// };
import { NativeDateAdapter } from "@angular/material";
import { checkSapceValidator } from './validators/checkspace-validator';
import { compareValueValidator } from './validators/compare-value-validator';

@Injectable({
  providedIn: 'root'
})
export class AppDateAdapter extends NativeDateAdapter {

    format(date: Date, displayFormat: Object): string {

        if (displayFormat === 'input') {

            const day = date.getDate();
            const month = date.getMonth() + 1;
            const year = date.getFullYear();

            return `${day}/${month}/${year}`;
        }

        return date.toDateString();
    }
}
export const APP_DATE_FORMATS =
{
    parse: {
        dateInput: { month: 'short', year: 'numeric', day: 'numeric' },
    },
    display: {
        dateInput: 'input',
        monthYearLabel: { year: 'numeric', month: 'numeric' },
        dateA11yLabel: { year: 'numeric', month: 'long', day: 'numeric' },
        monthYearA11yLabel: { year: 'numeric', month: 'long' },
    }
};
declare var $: any;
@Component({
  selector: 'app-dynamic-form',
  templateUrl: './dynamic-form.component.html',
  styleUrls: ['./dynamic-form.component.css'],
  providers: [
    {
        provide: DateAdapter, useClass: AppDateAdapter
    },
    {
        provide: MAT_DATE_FORMATS, useValue: APP_DATE_FORMATS
    }
]
})
export class DynamicFormComponent implements OnInit, AfterViewInit{
  @ViewChild(FormGroupDirective) formGroupDirective: FormGroupDirective;
  @ViewChildren('datetime') datetime: QueryList<CalendarModule>;
  @ViewChildren('dateRangeFormat') dateRangeFormat: QueryList<CalendarModule>;
  isFormInvalid: boolean = false;
  formName: any;
  formField: any;
  vehicles: any[];
  count: number = 0;
  tinyInitObj: {} = {};
  compareValidators: any;

  @Input('addValidator') set addValidations(val){
    if(val && val.length){
      console.log('val',val);
      
      _.each(val,item=>{
        this.newForm.controls[item.control].setValidators(item.validations);
        this.newForm.controls[item.control].updateValueAndValidity();
        console.log('field',this.newForm.controls[item.control]);
        
      })
      console.log('his.newform',this.newForm);
      
    }
  };

  @Input('compareValidators') set addcompareValidators(val){
    if(val){
    this.compareValidators = val
    console.log(this.compareValidators,"this........");
    
    }
  };
  editorConfig :AngularEditorConfig= {
    spellcheck: true,
    height: '45px',
    minHeight: '0',
    maxHeight: '45px',
    width: '',
    minWidth: '0',
    translate: 'yes',
    enableToolbar: false,
    showToolbar: false,
    placeholder: 'Enter text here...',
    defaultParagraphSeparator: '',
    defaultFontName: '',
    defaultFontSize: '',
    fonts: [
      { class: 'arial', name: 'Arial' },
      { class: 'times-new-roman', name: 'Times New Roman' },
      { class: 'calibri', name: 'Calibri' },
      { class: 'comic-sans-ms', name: 'Comic Sans MS' }
    ],
    customClasses: [
      {
        name: 'quote',
        class: 'quote',
      },
      {
        name: 'redText',
        class: 'redText'
      },
      {
        name: 'titleText',
        class: 'titleText',
        tag: 'h1',
      },
    ],
    uploadUrl: 'v1/image',
    uploadWithCredentials: false,
   
   
    
  };
   editorConfig1 :AngularEditorConfig= {
    spellcheck: true,
    height: 'auto',
    minHeight: '0',
    maxHeight: 'auto',
    width: 'auto',
    minWidth: '0',
    translate: 'yes',
    enableToolbar: true,
    showToolbar: true,
    placeholder: 'Enter text here...',
    defaultParagraphSeparator: '',
    defaultFontName: '',
    defaultFontSize: '',
    fonts: [
      { class: 'arial', name: 'Arial' },
      { class: 'times-new-roman', name: 'Times New Roman' },
      { class: 'calibri', name: 'Calibri' },
      { class: 'comic-sans-ms', name: 'Comic Sans MS' }
    ],
    customClasses: [
      {
        name: 'quote',
        class: 'quote',
      },
      {
        name: 'redText',
        class: 'redText'
      },
      {
        name: 'titleText',
        class: 'titleText',
        tag: 'h1',
      },
    ],
    uploadUrl: 'v1/image',
    uploadWithCredentials: false,
    sanitize: true,
    toolbarPosition: 'top',
    toolbarHiddenButtons: [
    ]
  };
  @Input('formField') set formFields(arr) {
    if (arr) {
      _.each(arr , (item) => {
        item.validations && item.validations.push(checkSapceValidator);
      })

      _.each(arr, item => {
        if (item.inputType == 'editor' && !item.editable){
          this.editorConfig['editable'] = false;
          console.log("first iff");
          
        }
          if(item.inputType == 'editor' && item.editable)
          {
          this.editorConfig['editable'] = true;
          console.log("second iff");
          
          }
          
        })
        
        _.each(arr, item => {
          if (item.inputType == 'edito' && !item.editable){
            this.editorConfig['editable'] = false;
            console.log("first iff");
            
          }
            if(item.inputType == 'edito' && item.editable)
            {
            this.editorConfig['editable'] = true;
            console.log("second iff");
            
            }
            
          })

      this.formField = arr;
      console.log(arr, "arr in formFields",this.editorConfig);
      this.createControl();
    }
  }

  newForm: FormGroup;
  @Output('onCustomEvent') onCustomEvent = new EventEmitter();
  @Output('onElementFocus') onElementFocus = new EventEmitter();
 
  constructor(
    public fb: FormBuilder,
    ) {

      
    this.tinyInitObj = {
      theme: "modern",
      height: 150,
      plugins: [
        'advlist autolink lists link image charmap print preview hr anchor pagebreak',
        'searchreplace wordcount visualblocks visualchars fullscreen',
        'insertdatetime media nonbreaking save table contextmenu directionality',
        'emoticons template paste textcolor colorpicker textpattern imagetools'
      ],
    }

    
    // console.log("tinymve", this.tinyInitObj);

    // console.log('newform', this.newForm,this.compareValidators);
  }


  ngOnInit() {
   
  }

ngAfterViewInit(){
  console.log("in afterview initttttt")
  // $('.inputText').each(function(){
  //   console.log("in afterview initttttt",$(this))
   
  //   var $this = $(this);
  //   let tdWidth = $(this).width();
   
  //   if (tdWidth< this.scrollWidth && !$this.attr('title')) {
  //     $this.attr('title', $this.value);
  //   }

  // })
}

  createControl() {
    
    if (this.compareValidators) {
      console.log("incompareValidatirs");
      
      this.newForm = this.fb.group({}, {
        validators: compareValueValidator(this.compareValidators)
      });
    } else {
      this.newForm = this.fb.group({});
    }
    _.each(this.formField, field => {

      const control = new FormControl(
        { value: field.initial_value, disabled: field.disable || false },
        field.validations
      );

      this.newForm.addControl(field.control_name, control);
      checkSapceValidator(control)
    });
    console.log('form created',this.newForm,this.compareValidators);
    

  }
  modifyData(control){
    this.newForm.value[control] = this.newForm.value[control].replace(new RegExp('\n', 'g'), "<br />");
  }

  hasValidator(control: any, validations): boolean {
    if (this.newForm && this.newForm.controls && this.newForm.controls[control] && validations && validations.length){
    
      return _.has(this.newForm.controls[control].validator(control), 'required');
    }else
      return false;
    // returns true if control has the validator
  }

  customEventTriggered(event){
    console.log(event);
    this.onCustomEvent.emit(event);
  }

  clearDate(control){
    this.newForm.controls[control].patchValue(null);
    _.each(this.datetime.toArray(),item=>{
      item.overlayVisible  = false;
    })
  }

  submitDate(){
    _.each(this.datetime.toArray(),item=>{
      item.overlayVisible  = false;
    })
  }
  
  clearDateData(model) {
    this.newForm.controls[model].patchValue(null);
    _.each(this.dateRangeFormat.toArray(), item => {
      item.overlayVisible = false;
    })
    console.log("in claer")
  }
  createDateFilter() {
    console.log("33333333333333333333333333333333333333333",this.dateRangeFormat);
    _.each(this.dateRangeFormat.toArray(), item => {
      item.overlayVisible = false;
    })
  }

  onelementfocus(event,field){
   this.onElementFocus.emit(field)
  }
  // check(){

  //     console.log('tiny',this.tinyInitObj['activeEditor']);
      
  // }

}
