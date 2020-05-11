import { Component, OnInit, ViewChild } from '@angular/core';
import { Validators } from '@angular/forms';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import { MasterService } from 'src/app/core/services/master/master.service';
import * as _ from 'underscore'
import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';

@Component({
  selector: 'app-master',
  templateUrl: './master.component.html',
  styleUrls: ['./master.component.scss']
})
export class MasterComponent implements OnInit {
  columns: any = [];
  tableOptions = [{ icon: 'fas fa-plus-circle', label: 'Add', showSelection: false }]
  data: any;
  tabIndex: number = 0;
  display: boolean;
  formArray: any = []
  categoryFormArr: any[];
  apihitting = false;
  @ViewChild('form') form;
  master: any;
  edit: boolean;
  subcategoryColumn: any[];
  subcategoryFormArr: any;
  locationColumn: any[];
  stationaryColumn: any[];
  infraColumn: any[];
  vendorColumn: { label: string; columnKeyLabel: string; columnKeyId: string; filterType: string; filterKey: string; }[];
  vendorFormArr: any;
  rowData: any;
  projectColumn: any[];
  projectFromArr: any[];
  locationFromArr: any[];
  stationaryFromArr:any[];
  infraFromArr:any[];
  userOptions:any=[];
  constructor(private globalservice: GlobalService, private toaster: ToasterService, private masterService: MasterService,private sweetAlert :SweetAlertService) {
    this.getColumn();
    this.assignFormArray('category')
  }

  ngOnInit(): void {

  }

  getColumn() {
    this.columns = [
      {
        label: 'Category Name',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      },
      // {
      //   label: 'Type',
      //   columnKeyLabel: 'typeText',
      //   columnKeyId: 'value',
      //   filterType: 'input',
      //   filterKey: 'name'
      // },
      {
        label: 'Status',
        columnKeyLabel: 'statusTxt',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      },
    ]

    this.subcategoryColumn = [
      {
        label: 'Sub-Category',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      },
      {
        label: 'Category',
        columnKeyLabel: 'category_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      },
      {
        label: 'Type',
        columnKeyLabel: 'typeText',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      },
      {
        label: 'Level',
        columnKeyLabel: 'level',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      },
      {
        label: 'Price(in Rs.)',
        columnKeyLabel: 'price',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      },
      {
        label: 'Configuration',
        columnKeyLabel: 'configuration',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      },
      {
        label: 'Initial Approver',
        columnKeyLabel: 'initial_approvername',
        columnKeyId: 'initial_approvername',
        filterType: 'input',
        filterKey: 'initial_approvername'
      },
      {
        label: 'Max Access Level',
        columnKeyLabel: 'max_level',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      },
      {
        label: 'Status',
        columnKeyLabel: 'statusTxt',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      },
    ],
      this.vendorColumn = [
        {
          label: 'Name',
          columnKeyLabel: 'name',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        },
        {
          label: 'Vendor Code',
          columnKeyLabel: 'code',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        },
        {
          label: 'Ramco Code',
          columnKeyLabel: 'ramco_code',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        },        
        {
          label: 'Email',
          columnKeyLabel: 'email',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        },
        {
          label: 'Contact No',
          columnKeyLabel: 'contact_no',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        },
        {
          label: 'Address',
          columnKeyLabel: 'address',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        },
        {
          label: 'Status',
          columnKeyLabel: 'statusTxt',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        },
      ]

      this.projectColumn=[
        {
          label: 'Name',
          columnKeyLabel: 'name',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        },
        {
          label: 'Project Code',
          columnKeyLabel: 'code',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        },
      ]
     this.locationColumn=[
      {
        label: 'Name',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      }, 
     ]

     this.stationaryColumn=[
      {
        label: 'Name',
        columnKeyLabel: 'name',
        columnKeyId: 'name',
        filterType: 'input',
        filterKey: 'name'
      }, 
      {
        label: 'Value',
        columnKeyLabel: 'price',        
      },
     ]
     this.infraColumn=[
      {
        label: 'Name',
        columnKeyLabel: 'name',
        columnKeyId: 'name',
        filterType: 'input',
        filterKey: 'name'
      }, 
      {
        label: 'Value',
        columnKeyLabel: 'price',        
      },
     ]


  }

  assignFormArray(type) {
    if(type=="sub_category" && !this.userOptions.length){
      this.getDropdownData();
    }
    this.master = type
    this.categoryFormArr = [
      {
        label: 'Category Name',
        placeholder: 'Category Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-12'
      },
      // {
      //   label: 'Type',
      //   placeholder: 'Type',
      //   control_name: 'type',
      //   inputType: 'single-select',
      //   options: [{ label: 'Standard', value: '1' }, { label: 'Non-Standard', value: '2' }],
      //   validations: [Validators.required, Validators.maxLength(100)],
      //   field_width: 'col-md-6'
      // },
    ]

    this.subcategoryFormArr = [
      {
        label: 'Sub-Category Name',
        placeholder: 'Sub-Category Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-6'
      },
      {
        label: 'Type',
        placeholder: 'Type',
        control_name: 'type',
        inputType: 'single-select',
        options: [{ label: 'Standard', value: '1' }, { label: 'Non-Standard', value: '2' }],
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-6'
      },
      {
        label: 'Category Name',
        placeholder: 'Category Name',
        control_name: 'category_id',
        inputType: 'single-select',
        options: [],
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-6'
      },
      {
        label: 'Price(in Rs.)',
        placeholder: 'Price(in Rs.)',
        control_name: 'price',
        inputType: 'number',
        initial_value: null,
        validations: [],
        field_width: 'col-md-6',
        hideField: true
      },
      {
        label: 'Level',
        placeholder: 'Level',
        control_name: 'level',
        inputType: 'single-select',
        options: [{label: 1, value: 1}, {label: 2, value: 2}],
        validations: [],
        field_width: 'col-md-6',
      },
      // {
      //   label: 'Configuration',
      //   placeholder: 'Configuration',
      //   control_name: 'configuration',
      //   inputType: 'textarea',
      //   initial_value: null,
      //   validations: [Validators.required, Validators.maxLength(200)],
      //   field_width: 'col-md-6'
      // },
      {
        label: 'Initial Approver',
        placeholder: 'Initial Approver',
        control_name: 'initial_approver',
        inputType: 'single-select',
        options: this.userOptions,
        validations: [],
        field_width: 'col-md-6'
      },
      {
        label: 'Max Access Level',
        placeholder: 'Max Access Level',
        control_name: 'max_level',
        inputType: 'single-select',
        options: [{label: 1, value: 1}, {label: 2, value: 2}, {label: 3, value: 3}, {label: 4, value: 4}, {label: 5, value: 5}, {label: 6, value: 6}, {label: 7, value: 7}, {label: 8, value: 8}, {label: 9, value: 9}],
        validations: [],
        field_width: 'col-md-6',
      },
      {
        label: 'Configuration',
        placeholder: 'Configuration',
        control_name: 'configuration',
        inputType: 'editor',
        initial_value: null,
        validations: [Validators.required,  Validators.maxLength(10000), Validators.minLength(3)],
        field_width: 'col-md-12'
      },
    ]

    this.vendorFormArr = [
      {
        label: 'Vendor Name',
        placeholder: 'Vendor Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-6'
      },
      {
        label: 'Vendor Code',
        placeholder: 'Vendor Code',
        control_name: 'code',
        inputType: 'input', 
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-6'
      },
      {
        label: 'Ramco Code',
        placeholder: 'Ramco Code',
        control_name: 'ramco_code',
        inputType: 'input', 
        initial_value: null,
        validations: [Validators.maxLength(100)],
        field_width: 'col-md-6'
      },      
      {
        label: 'Email',
        placeholder: 'Email',
        control_name: 'email',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.pattern(this.globalservice.emailPattern)],
        field_width: 'col-md-6'
      },
      {
        label: 'Contact No',
        placeholder: 'Contact No',
        control_name: 'contact_no',
        inputType: 'number',
        initial_value: null,
        validations: [Validators.required, Validators.pattern(this.globalservice.phonePattern)],
        field_width: 'col-md-6'
      },
      {
        label: 'Address',
        placeholder: 'Address',
        control_name: 'address',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(200)],
        field_width: 'col-md-6'
      },

    ]

    this.projectFromArr=[
        {
          label: 'Project Name',
          placeholder: 'Project Name',
          control_name: 'name',
          inputType: 'input',
          initial_value: null,
          validations: [Validators.required, Validators.maxLength(100)],
          field_width: 'col-md-6'
        },
        {
          label: 'Project Code',
          placeholder: 'Project Code',
          control_name: 'code',
          inputType: 'input',
          initial_value: null,
          validations: [Validators.maxLength(100)],
          field_width: 'col-md-6'
        },
    ]

    this.locationFromArr=[
      {
        label: 'Name',
        placeholder: 'Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-12'
      },
    ]

    this.stationaryFromArr=[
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
        label: 'Value',
        placeholder: 'Price',
        control_name: 'price',
        inputType: 'number',
        initial_value: null,
        validations: [],
        field_width: 'col-md-6',
      },
    ]

    this.infraFromArr=[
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
        label: 'Value',
        placeholder: 'Price',
        control_name: 'price',
        inputType: 'number',
        initial_value: null,
        validations: [],
        field_width: 'col-md-6',
      },
    ]

    switch (this.tabIndex) {
      case 0: {
        this.formArray = this.categoryFormArr;
        this.getMasterData(type)
        break;
      }

      case 1: {
        this.formArray = this.subcategoryFormArr;
        this.getMasterData(type);
        break;
      }
      case 2: {
        this.formArray = this.vendorFormArr
        this.getMasterData(type);
        break;
      }
      case 3:{
        this.formArray = this.projectFromArr;
        this.getMasterData(type);
        break;
      }
      case 4:{
        this.formArray = this.locationFromArr;
        this.getMasterData(type);
        break;
      }
      case 5:{
        this.formArray = this.stationaryFromArr;
        this.getMasterData(type);
        break;
      }
      case 6:{
        this.formArray = this.infraFromArr;
        this.getMasterData(type);
        break;
      }
    }
  }

  onOperationClick(event) {
    this.edit = false;
    if (event && event.action == 'Add') {
      this.display = true
    }
  }

  onCancelClick(event) {
    this.display = false;
    this.form ? this.form.isFormInvalid = false : '';
    this.form.newForm.reset();
    switch(this.tabIndex){
      case 1:{
    let indexPrice = _.findIndex(this.subcategoryFormArr, { control_name: 'price' });
    // let indexLevel = _.findIndex(this.subcategoryFormArr, { control_name: 'level' });
    let indexCategory = _.findIndex(this.subcategoryFormArr, { control_name: 'category_id' });
    if (indexPrice > -1) {
      this.subcategoryFormArr[indexPrice]['hideField'] = true;
      this.form.newForm.controls['price'].clearValidators();
      this.form.newForm.controls['price'].updateValueAndValidity();
    }
    // if (indexLevel > -1) {
    //   this.subcategoryFormArr[indexLevel]['hideField'] = true
    //   this.form.newForm.controls['level'].clearValidators();
    //   this.form.newForm.controls['level'].updateValueAndValidity();
    // }
    this.subcategoryFormArr[indexCategory]['options'] = [];
    break;
  }
  }
  }

  addMaster(event) {
    if (this.form && this.form.newForm && this.form.newForm.valid) {
      let obj = this.form.newForm && this.form.newForm.value;
      obj['masterType'] = this.master
      this.apihitting = true;
      this.form.isFormInvalid = false;
      this.globalservice.postRequest('master/create', obj).subscribe(
        (res: any) => {
          if (res && res.sc == 1) {
            this.toaster.showToaster('success', 'Master Added Successfully')
            this.display = false
            this.apihitting = false;
            this.getMasterData(this.master)
          }
        },
        (err: any) => {
          this.apihitting = false
        }
      )
    }
    else {
      this.form.isFormInvalid = true;
    }
  }

  editMaster(event) {
    if (this.form && this.form.newForm && this.form.newForm.valid) {
      let obj = this.form.newForm && this.form.newForm.value;
      obj['masterType'] = this.master;
      obj['id'] = this.rowData && this.rowData.id
      this.apihitting = true;
      this.form.isFormInvalid = false;
      this.globalservice.putRequest('master/update', obj).subscribe(
        (res: any) => {
          if (res && res.sc == 1) {
            this.toaster.showToaster('success', 'Master Updated Successfully')
            this.display = false
            this.apihitting = false;
            this.getMasterData(this.master)
          }
        },
        (err: any) => {
          this.apihitting = false
        }
      )
    }
    else {
      this.form.isFormInvalid = true;
    }
  }

  onActionClick(event) {
    console.log(event, "eventttttttttttttt");
    if (event && event.action && event.action.label == 'Edit') {
      this.edit = true;
      this.display = true;
      this.rowData = event.rowData
      event.rowData.type = event.rowData.type && event.rowData.type.toString();
      event.rowData.initial_approver  = event.rowData && event.rowData.initial_approver && event.rowData.initial_approver.toString();
      event.rowData.category_id = event.rowData.category_id && event.rowData.category_id.toString();
      setTimeout(() => {
        
        this.form.newForm.patchValue(event.rowData)
      }, 0);

    }

    else if(event && event.action && (event.action.label=='Activate' ||  event.action.label=='Deactivate') ){
      this.changeStatus(event.rowData,event.action.label)
    }

  }

  changeStatus(row, type) {
    let obj = {
      masterType: this.master,
      id: row && row.id && row.id.toString(),
      status: type=='Activate'?'1':'2'
    }
      this.sweetAlert.confirm('Are you sure you want to '+ type + ' this master?').then(
        val=>{
          this.globalservice.patchRequest('master/update-status', obj).subscribe(
            (res: any) => {
              if (res && res.sc == 1) {
                this.toaster.showToaster("success",this.master+" master " + type + "d " + " Successfully");
                this.getMasterData(this.master)
        }
      }
      )
  })
}


  getMasterData(master) {
    this.masterService.getMaster(master).then(
      (res: any) => {
        this.data = JSON.parse(JSON.stringify(res));
        _.each(this.data, item => {
          if (item.type)
          item.typeText = item.type == 1 ? 'Standard' : 'Non-Standard'
           item.status==1?item.isColorBlocked = 0:item.isColorBlocked=1;
          item.actionOptions= item.status==1? [{ icon: 'fa fa-times-circle', label: 'Deactivate',color:'#e89da2'}, { icon: 'fas fa-edit', label: 'Edit' ,color:'#72b5b7'}] : [{ icon: 'fa fa-check-circle', label: 'Activate',color:'#94d3ac' }]
        })
      }
    )
      .catch(err => err)
  }

  showValueChanges(event) {
    switch(this.tabIndex){
      case 1:{
    this.form.newForm.controls['type'].valueChanges.subscribe(
      (val: any) => {
        if(val){
        let indexPrice = _.findIndex(this.subcategoryFormArr, { control_name: 'price' });
        // let indexLevel = _.findIndex(this.subcategoryFormArr, { control_name: 'level' });
        let indexCategory = _.findIndex(this.subcategoryFormArr, { control_name: 'category_id' });
        if (val == '1') {
          if (indexPrice > -1) {
            this.subcategoryFormArr[indexPrice]['hideField'] = false;
            // this.form.newForm.controls['price'].setValidators([Validators.required]);
            this.form.newForm.controls['price'].updateValueAndValidity();
          }
          // if (indexLevel > -1) {
          //   this.subcategoryFormArr[indexLevel]['hideField'] = false
          //   this.form.newForm.controls['level'].setValidators([Validators.required, Validators.min(1), Validators.max(10)]);
          //   this.form.newForm.controls['level'].updateValueAndValidity();
          // }
        }

        else {
          if (indexPrice > -1) {
            this.subcategoryFormArr[indexPrice]['hideField'] = true;
            this.form.newForm.controls['price'].clearValidators();
            this.form.newForm.controls['price'].updateValueAndValidity();
          }
          // if (indexLevel > -1) {
          //   this.subcategoryFormArr[indexLevel]['hideField'] = true
          //   this.form.newForm.controls['level'].clearValidators();
          //   this.form.newForm.controls['level'].updateValueAndValidity();
          // }
        }
        this.getMasterDropdown('category').then(data=>{
          this.subcategoryFormArr[indexCategory]['options'] = _.filter(data,item=>item.type == +val)
        })
        .catch(err=>err)
      }
      })
      break;
    
    }
  }
  }

  getMasterDropdown(master){
    return new Promise((resolve,reject)=>{
      this.masterService.getMaster(master).then(
        (res:any)=>{
          resolve(res)
        }
      ).catch(
        (err)=>{
          reject()
        }
      )
    })
  }

  getDropdownData(){    
    return new Promise((resolve, reject) => {
      this.globalservice.getRequest('procurement/getDropdownData', {"masterType":"userlist"}).subscribe(
        (response: any) => {

          if (response && response.sc == 1) {

            _.each(response.result, item => {
              item.value = item.id && item.id.toString();
              item.label = item.name;
            });
            let options = JSON.parse(JSON.stringify(response.result));
            this.subcategoryFormArr[_.findIndex(this.subcategoryFormArr, { control_name: 'initial_approver' })].options = options;
            this.userOptions=[...options]
             
            // if(masterType=="masterdata" && type=="location"){
            //   
            //   this.locationOptions=[...options];
            // }
            // else{
            //   console.log("i was not in ",options);
              
            //   this.formFieldDropdownArray[_.findIndex(this.formFieldDropdownArray, { control_name: masterType })].options = options;
            // }
          }
          resolve();
        },
        (error: any) => {
          reject();
        }
      )
    });
  }

}



