import { Component, OnInit, ViewChild } from '@angular/core';
import { Validators } from '@angular/forms';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit {
  userColumn: any[];
  tableOptions = [{ icon: 'fas fa-plus-circle', label: 'Add', showSelection: false }]
  formArr: any[];
  edit: boolean;
  display: boolean;
  apihitting = false
  @ViewChild('form') form:any;
  constructor(private globalService:GlobalService,private toaster:ToasterService) { }

  ngOnInit(): void {
    this.getColumns();
    this.initializeForm();
  }

  getColumns(){
    this.userColumn=[
      {
        label: 'Name',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        smallWidth:true,
      },
      {
        label: 'Email',
        columnKeyLabel: 'email',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        smallWidth:true,
      },
      {
        label: 'Contact No',
        columnKeyLabel: 'contact_no',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        smallWidth:true,
      },
      {
        label: 'Levels',
        columnKeyLabel: 'level',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        smallWidth:true,
      },
      {
        label: 'Role',
        columnKeyLabel: 'role',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        smallWidth:true,
      },
      {
        label: 'HOD',
        columnKeyLabel: 'hod_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name', 
        smallWidth:true,
      },
      {
        label: 'BU Name',
        columnKeyLabel: 'bu_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        smallWidth:true,
      },
      {
        label: 'CFO',
        columnKeyLabel: 'cfo_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        smallWidth:true,
      },
      {
        label: 'GCFO',
        columnKeyLabel: 'gcfo_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        smallWidth:true,
      },
      {
        label: 'Cost Admin 1',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        smallWidth:true,
      },
      {
        label: 'Cost Admin 2',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        smallWidth:true,
      },
      {
        label: 'IT-1',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        smallWidth:true,
      },
      {
        label: 'IT-2',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        smallWidth:true,
      },
      {
        label: 'IT-3',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        smallWidth:true,
      },
    ]
  }

  initializeForm(){
    this.formArr=[
      {
        label: 'Name',
        placeholder: 'Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-6'
      },
      {
        label: 'Email',
        placeholder: 'Email',
        control_name: 'email',
        inputType: 'input',
        initial_value:null,
        validations: [Validators.required, Validators.pattern(this.globalService.emailPattern)],
        field_width: 'col-md-6'
      },
      {
        label: 'Contact Number',
        placeholder: 'Contact Number',
        control_name: 'contact_no',
        inputType: 'number',
        initial_value: null,
        validations: [Validators.required, Validators.pattern(this.globalService.phonePattern)],
        field_width: 'col-md-6'
      },
      {
        label: 'Role',
        placeholder: 'Role',
        control_name: 'role',
        inputType: 'single-select',
        initial_value: '1',
        options:[{label:'User',value:'1'},{label:'Admin',value:'2'}],
        validations: [Validators.required],
        field_width: 'col-md-6'
      },
      {
        label: 'BU',
        placeholder: 'BU',
        control_name: 'bu',
        inputType: 'single-select',
        options:[],
        validations: [Validators.required],
        field_width: 'col-md-6'
      },
      {
        label: 'HOD',
        placeholder: 'HOD',
        control_name: 'hod',
        inputType: 'single-select',
        options:[],
        validations: [Validators.required],
        field_width: 'col-md-6'
      },
      {
        label: 'CFO',
        placeholder: 'CFO',
        control_name: 'cfo',
        inputType: 'single-select',
        options:[],
        validations: [Validators.required],
        field_width: 'col-md-6'
      },
      {
        label: 'CGFO',
        placeholder: 'CGFO',
        control_name: 'cgfo',
        inputType: 'single-select',
        options:[],
        validations: [Validators.required],
        field_width: 'col-md-6'
      },
      {
        label: 'Cost Admin 1',
        placeholder: 'Cost Admin 1',
        control_name: 'costadmin1',
        inputType: 'single-select',
        options:[],
        validations: [Validators.required],
        field_width: 'col-md-6'
      },
      {
        label: 'Cost Admin 2',
        placeholder: 'Cost Admin 2',
        control_name: 'costadmin2',
        inputType: 'single-select',
        options:[],
        validations: [Validators.required],
        field_width: 'col-md-6'
      },
      {
        label: 'IT-1',
        placeholder: 'IT-1',
        control_name: 'it1',
        inputType: 'single-select',
        options:[],
        validations: [Validators.required],
        field_width: 'col-md-6'
      },

      {
        label: 'IT-2',
        placeholder: 'IT-2',
        control_name: 'it2',
        inputType: 'single-select',
        options:[],
        validations: [Validators.required],
        field_width: 'col-md-6'
      },
      {
        label: 'IT-3',
        placeholder: 'IT-3',
        control_name: 'it3',
        inputType: 'single-select',
        options:[],
        validations: [Validators.required],
        field_width: 'col-md-6'
      }
    ]
  }

  onOperationClick(event){
   this.edit = false;
   if (event && event.action == 'Add') {
    this.display = true
  }
  }

  onActionClick(event){
   this.edit = true;
  }

  onCancelClick(event){
    this.display = false;
    this.form.isFormInvalid = false;
    this.form && this.form.newForm && this.form.newForm.reset();
  }

  submitUser(event){
    if(this.form && this.form.newForm && this.form.newForm.valid){
      this.apihitting = true;
      this.form.isFormInvalid = false;
      this.globalService.postRequest('',this.form.newForm && this.form.newForm.value).subscribe(
        (res:any)=>{
          this.apihitting = false;
          if(res && res.sc==1){
            this.toaster.showToaster('success',"User added successfully")
          }
        },
        err=>this.apihitting = false
      )
    }
    else{
      this.form.isFormInvalid = true;
    }
  }

}
