import { Component, OnInit, ViewChild } from '@angular/core';
import { Validators } from '@angular/forms';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';

@Component({
  selector: 'app-master',
  templateUrl: './master.component.html',
  styleUrls: ['./master.component.scss']
})
export class MasterComponent implements OnInit {
  columns:any=[];
  actionOptions=[{icon:'fas fa-edit',label:'Edit',color:'#f8b195'}];
  tableOptions=[{icon: 'fas fa-plus-circle', label: 'Add', showSelection: false}]
  data: {}[];
  tabIndex:number=0;
  display: boolean;
  formArray:any=[]
  categoryFormArr: any[];
  apihitting=false;
  @ViewChild('form')form;
  master: any;
  edit: boolean;
  subcategoryColumn: any[];
  subcategoryFormArr: any;
  locationColumn: any[];
  constructor(private globalservice :GlobalService,private toaster:ToasterService) { 
    this.assignFormArray('category')
  }
  
  ngOnInit(): void {
    this.getColumn();
    this.data = [{name:'Laptop' ,type:'Standard'}]
    
  }
  getColumn(){
   this.columns=[
    {
      label: 'Category Name',
      columnKeyLabel: 'name',
      columnKeyId: 'value',
      filterType: 'input',
      filterKey: 'name'
    },
  ]

  this.subcategoryColumn = [
    {
      label: 'Sub-Category Name',
      columnKeyLabel: 'name',
      columnKeyId: 'value',
      filterType: 'input',
      filterKey: 'name'
    },
    {
      label: 'Category',
      columnKeyLabel: 'type',
      columnKeyId: 'value',
      filterType: 'input',
      filterKey: 'name'
    },
    {
      label: 'Type',
      columnKeyLabel: 'type',
      columnKeyId: 'value',
      filterType: 'input',
      filterKey: 'name'
    },
  ],
  this.locationColumn=[
    {
      label: 'Location',
      columnKeyLabel: 'name',
      columnKeyId: 'value',
      filterType: 'input',
      filterKey: 'name'
    },
    {
      label: 'City',
      columnKeyLabel: 'name',
      columnKeyId: 'value',
      filterType: 'input',
      filterKey: 'name'
    },
  ]

  }

  assignFormArray(type){
    this.master = type
   this.categoryFormArr=[
    {
      label: 'Category Name',
      placeholder: 'Category Name',
      control_name: 'name',
      inputType: 'input',
      initial_value: null,
      validations: [Validators.required,Validators.maxLength(100)],
      field_width: 'col-md-12'
    },
    {
      label: 'Type',
      placeholder: 'Type',
      control_name: 'type',
      inputType: 'single-select',
      options: [{label:'Standard',value:'1'},{label:'Non-Standard',value:'2'}],
      validations: [Validators.required,Validators.maxLength(100)],
      field_width: 'col-md-12'
    },
   ]

   this.subcategoryFormArr=[
    {
      label: 'Sub-Category Name',
      placeholder: 'Category Name',
      control_name: 'name',
      inputType: 'input',
      initial_value: null,
      validations: [Validators.required,Validators.maxLength(100)],
      field_width: 'col-md-12'
    },
    {
      label: 'Category Name',
      placeholder: 'Category Name',
      control_name: 'category_name',
      inputType: 'single-select',
      options: [],
      validations: [Validators.required,Validators.maxLength(100)],
      field_width: 'col-md-12'
    },
    {
      label: 'Type',
      placeholder: 'Type',
      control_name: 'type',
      inputType: 'single-select',
      options: [{label:'Standard',value:'1'},{label:'Non-Standard',value:'2'}],
      validations: [Validators.required,Validators.maxLength(100)],
      field_width: 'col-md-12'
    },
   ]

    switch(this.tabIndex){
      case 0:{
        this.formArray = this.categoryFormArr;
        break;
      }

      case 1:{
        this.formArray = this.subcategoryFormArr
      }
    }
  }

  onOperationClick(event){
    this.edit = false;
    if(event && event.action=='Add'){
      this.display = true
    }
  }

  onCancelClick(event){    
    this.display = false;
    this.form?this.form.isFormInvalid = false:''
    this.form.newForm.reset();
  }

  addMaster(event){
    if(this.form && this.form.newForm && this.form.newForm.valid){
      let obj = this.form.newForm && this.form.newForm.value;
      obj['reqtype'] = this.master
      this.apihitting = true;
      this.form.isFormInvalid = false;
      this.globalservice.postRequest('master/create',obj).subscribe(
        (res:any)=>{
          if(res && res.sc==1){
            this.apihitting = false;
          }
        },
        (err:any)=>{
          this.apihitting = false
        }
      )
    }
    else{
      this.form.isFormInvalid = true;
    }
  }

  onActionClick(event){
    console.log(event,"eventttttttttttttt");
    if(event && event.action && event.action.label=='Edit'){
      this.edit = true;
      this.display = true;
      this.form.newForm.controls['category_name'].patchValue("fhfh")
    }
    
  }

  onElementFocus(event){
    console.log(event,"eventtttttttttttt");
    
  }
  
  

}
