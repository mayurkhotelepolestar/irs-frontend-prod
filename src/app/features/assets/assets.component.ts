import { Component, OnInit ,ViewChild  } from '@angular/core';

import { Validators } from '@angular/forms';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import * as _ from 'underscore';
import * as moment from 'moment';
import { Router } from '@angular/router';
import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';
import { MasterService } from 'src/app/core/services/master/master.service';
import { ExcelService } from 'src/app/core/services/excel/excel.service';
import * as XLSX from 'xlsx';
import {MenuItem} from 'primeng/api';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
@Component({
  selector: 'app-assets',
  templateUrl: './assets.component.html',
  styleUrls: ['./assets.component.scss']
})
export class AssetsComponent implements OnInit {
  tabIndex:number=0;
  collapsed = false
  items: MenuItem[];
  tabledata: any;
  formArr: any[];
  userColumn: any[];
  @ViewChild('form') form:any;
  display: boolean;
  tabledataAll : any;
  formArr1: any=[];
  formArr2: any = []
  formArr3: any = []
  tableOptions = [{icon: 'fas fa-plus-circle', label: 'Add Asset', showSelection: false}];
  constructor(private globalService: GlobalService ,  private router: Router, private toaster: ToasterService, private sweetAlert: SweetAlertService, private masterService: MasterService, private excel: ExcelService, public dialog: MatDialog) { 
    this.initializeForm()
    this.getColumns()
  }
 
  ngOnInit(): void {
    this.initializeForm()
    this.getColumns()
    this.items = [{
      label: 'Personal',
      
  },
  {
      label: 'Seat',
      routerLink: 'seat'
  },
  {
      label: 'Payment',
      routerLink: 'payment'
  },
  {
      label: 'Confirmation',
      routerLink: 'confirmation'
  }
];
  }

  getColumns() {
    this.userColumn = [
      // {
      //   label: 'Employee ID',
      //   columnKeyLabel: 'empid',
      //   columnKeyId: 'value',
      //   filterType: 'input',
      //   filterKey: 'name',        
      // },
      {
        label: 'Company Name',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
      },
      {
        label: 'Sub Location',
        columnKeyLabel: 'company_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
      },
      {
        label: 'Main Location',
        columnKeyLabel: 'contactno',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
      },
      {
        label: 'Sell/Outsourced',
        columnKeyLabel: 'email',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'Previous User',
        columnKeyLabel: 'level',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'Last Updated Date',
        columnKeyLabel: 'rolename',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: '',
        columnKeyLabel: 'hod_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'Employee ID',
        columnKeyLabel: 'bu_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'Username',
        columnKeyLabel: 'cfo_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
     
    ]
  }
 
  initializeForm(){
    this.formArr1 = [
      // {
      //   label: 'Employee ID',
      //   placeholder: 'Employee ID',
      //   control_name: 'empid',
      //   inputType: 'input',
      //   initial_value: null,
      //   validations: [Validators.required, Validators.maxLength(100)],
      //   field_width: 'col-md-3'
      // },
      {
        label: 'Asset Type',
        placeholder: 'Asset Type',
        control_name: 'type',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-6'
      },
      {
        label: 'Manufacturer',
        placeholder: 'Manufacturer',
        control_name: 'brand',
        inputType: 'input',
        
        validations: [Validators.required],
        field_width: 'col-md-3'
      },
      {
        label: 'Model Number',
        placeholder: 'Model Number',
        control_name: 'model_number',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.pattern(this.globalService.phonePattern)],
        field_width: 'col-md-3'
      },
      {
        label: 'Serial No',
        placeholder: 'Serial Number',
        control_name: 'serial_number',
        inputType: 'input',
        initial_value: null,
      
        field_width: 'col-md-3'
      },
      {
        label: 'Key Confuguration',
        placeholder: 'Key Configuration',
        control_name: 'configs',
        inputType: 'single-select',
        options: [{ label: 'RAM', value: 'RAM' }, { label: 'Hard Disk', value: 'harddisk' },{ label: 'CPU', value: 'cpu' },{ label: 'Screen Size', value: 'screensize' },{ label: 'Other Specifications', value: 'otherspecifications' }],
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'Date of Purchase',
        placeholder: 'Date of purchase',
        control_name: 'purchase_at',
        inputType: 'datepicker',
        field_width: 'col-md-3'
      },
      
      {
        label: 'Working Status',
        placeholder: 'Level',
        control_name: 'working_status',
        inputType: 'single-select',
        options: [{ label: 'Working', value: '1' }, { label: 'Not Working', value: '2' },{ label: 'Scrap', value: '3' }],
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'End of Life Date',
        placeholder: 'End of life date',
        control_name: 'eol_date',
        inputType: 'datepicker',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'Residue Value',
        placeholder: 'Level',
        control_name: 'residue_value',
        inputType: 'input',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'Purchase Type',
        placeholder: 'Level',
        control_name: 'purchase_type',
        inputType: 'single-select',
        options: [{ label: 'Owned', value: '1' }, { label: 'Lease', value: '2' },{ label: 'Rental', value: '3' },{ label: 'Subscription', value: '4' }],
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'Asset Location',
        placeholder: 'Level',
        control_name: 'asset_location',
        inputType: 'input',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'Insured By',
        placeholder: 'Level',
        control_name: 'insured_by',
        inputType: 'input',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'Insured to',
        placeholder: 'Level',
        control_name: 'insured_to',
        inputType: 'input',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      {
        label: 'Insured From',
        placeholder: 'Role',
        control_name: 'insured_from',
        inputType: 'input',
     
       
        validations: [Validators.required],
        field_width: 'col-md-3'
      },
      
     

      
    
    ],


    this.formArr2=[
      {
        label: 'Supplier Name',
        placeholder: 'Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-3'
      },
      {
        label: 'Waranty Type',
        placeholder: 'Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-3'
      },
      {
        label: 'AMC vendor',
        placeholder: 'Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-3'
      },
      {
        label: 'AMC Expiry date',
        placeholder: 'Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-3'
      },
      {
        label: 'Order ID',
        placeholder: 'Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-3'
      },
      {
        label: 'PO Number',
        placeholder: 'Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-3'
      },
      {
        label: 'PO Date',
        placeholder: 'Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-3'
      }
    ],

    this.formArr3 = [
      // {
      //   label: 'Employee ID',
      //   placeholder: 'Employee ID',
      //   control_name: 'empid',
      //   inputType: 'input',
      //   initial_value: null,
      //   validations: [Validators.required, Validators.maxLength(100)],
      //   field_width: 'col-md-3'
      // },
      {
        label: 'Status',
        placeholder: 'Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-3'
      },
      {
        label: 'Allocated to',
        placeholder: 'Company',
        control_name: 'company',
        inputType: 'single-select',
        options: [],
        validations: [Validators.required],
        field_width: 'col-md-3'
      },
      {
        label: 'Employee Id',
        placeholder: 'Contact No.',
        control_name: 'contactno',
        inputType: 'number',
        initial_value: null,
        validations: [Validators.required, Validators.pattern(this.globalService.phonePattern)],
        field_width: 'col-md-3'
      },
      {
        label: 'User email Id',
        placeholder: 'Email',
        control_name: 'email',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.pattern(this.globalService.emailPattern)],
        field_width: 'col-md-3'
      },
      {
        label: 'Company name',
        placeholder: 'Level',
        control_name: 'level',
        inputType: 'input',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'Deparment',
        placeholder: 'Level',
        control_name: 'level',
        inputType: 'input',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'Allocation type',
        placeholder: 'Level',
        control_name: 'level',
        inputType: 'input',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'Outsourced Resource',
        placeholder: 'Level',
        control_name: 'level',
        inputType: 'input',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'Allocation',
        placeholder: 'Level',
        control_name: 'level',
        inputType: 'input',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'Last Allocation date',
        placeholder: 'Level',
        control_name: 'level',
        inputType: 'input',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'Asset Location',
        placeholder: 'Level',
        control_name: 'level',
        inputType: 'input',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'Main location',
        placeholder: 'Level',
        control_name: 'level',
        inputType: 'input',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'Sub Location',
        placeholder: 'Level',
        control_name: 'level',
        inputType: 'input',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
       
    ]
  }
  getTableData(event){

  }


  onCancelClick(event){
    this.formArr2=true
  }

  showValueChanges(event){

  }
  addasset(event){

  }
  addUser(event) {
    if (this.form && this.form.newForm && this.form.newForm.valid) {
    
      this.form.isFormInvalid = false;
  
      this.globalService.postRequest('asset', this.form.newForm && this.form.newForm.value).subscribe(
        (res: any) => {
          console.log
          // if (res && res.sc == 1) {
          //   this.toaster.showToaster('success', "User added successfully");
          //   this.display = false;
          //   this.getUserList().then(val => {
          //     this.initializeForm();
          //     let indexCompany = _.findIndex(this.formArr, { control_name: 'company' });
          //     this.formArr[indexCompany]['options'] = this.companyOptions
          //   })
          //     .catch(err => err);
          // }
        },
        
      )
    }
    else {
      this.form.isFormInvalid = true;
    }
  }
  raiseRequest(event){
     if (event && event.action == 'Add Asset') {
       this.display = true
      
     }
    // this.router.navigate([`/Assets/assets-details`]);
  }

  
  
}
