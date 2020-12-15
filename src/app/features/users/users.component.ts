import { Component, OnInit, ViewChild } from '@angular/core';
import { Validators } from '@angular/forms';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import * as _ from 'underscore'
import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';
import { MasterService } from 'src/app/core/services/master/master.service';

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
  userList: any;
  rowData: any;
  levelList: any=[];
  companyOptions:any=[];
  constructor(private globalService:GlobalService,private toaster:ToasterService,private sweetAlert:SweetAlertService, private masterService: MasterService) { 
    this.getColumns();
    var levelLabel="L";
    _.each(_.range(10),(item,index)=>{
      if(item){        
        this.levelList.push({label:levelLabel+item ,value:item && item.toString()})
      }
    })
    this.levelList
    this.getUserList().then(
      val=>{
        this.initializeForm();
        this.getMasterDropdown('company').then(data=>{
          data=_.filter(data,item=>{
            return item.status==1
          });
          this.companyOptions=data;
          let indexCompany = _.findIndex(this.formArr, { control_name: 'company' });
          this.formArr[indexCompany]['options'] = data
        })
        .catch(err=>err)
      }
    )
    .catch(err=>err);
 
  }

  ngOnInit(): void {
    
     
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

  getColumns(){
    this.userColumn=[
      // {
      //   label: 'Employee ID',
      //   columnKeyLabel: 'empid',
      //   columnKeyId: 'value',
      //   filterType: 'input',
      //   filterKey: 'name',        
      // },
      {
        label: 'Name',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',        
      },
      {
        label: 'Company',
        columnKeyLabel: 'company_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',        
      },
      {
        label: 'Contact No.',
        columnKeyLabel: 'contactno',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',        
      },
      {
        label: 'Email',
        columnKeyLabel: 'email',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        
      },
      {
        label: 'Levels',
        columnKeyLabel: 'level',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        
      },
      {
        label: 'Role',
        columnKeyLabel: 'rolename',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        
      },
      {
        label: 'HOD',
        columnKeyLabel: 'hod_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name', 
        
      },
      {
        label: 'BU Head',
        columnKeyLabel: 'bu_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        
      },
      {
        label: 'CFO',
        columnKeyLabel: 'cfo_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        
      },
      {
        label: 'GCFO',
        columnKeyLabel: 'gcfo_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        
      },
      {
        label: 'Cost Admin 1',
        columnKeyLabel: 'cost_admin1_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        
      },
      {
        label: 'Cost Admin 2',
        columnKeyLabel: 'cost_admin2_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        
      },
      {
        label: 'IT-1',
        columnKeyLabel: 'it_l1_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        
      },
      {
        label: 'IT-2',
        columnKeyLabel: 'it_l2_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        
      },
      {
        label: 'IT-3',
        columnKeyLabel: 'it_l3_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        
      },
    ]
  }

  initializeForm(){
    this.formArr=[
      // {
      //   label: 'Employee ID',
      //   placeholder: 'Employee ID',
      //   control_name: 'empid',
      //   inputType: 'input',
      //   initial_value: null,
      //   validations: [Validators.required, Validators.maxLength(100)],
      //   field_width: 'col-md-6'
      // },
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
        label: 'Company',
        placeholder: 'Company',
        control_name: 'company',
        inputType: 'single-select',
        options:[],
        validations: [Validators.required],
        field_width: 'col-md-3'
      },
      {
        label: 'Contact No.',
        placeholder: 'Contact No.',
        control_name: 'contactno',
        inputType: 'number',
        initial_value: null,
        validations: [Validators.required, Validators.pattern(this.globalService.phonePattern)],
        field_width:'col-md-3'  
      },
      {
        label: 'Email',
        placeholder: 'Email',
        control_name: 'email',
        inputType: 'input',
        initial_value:null,
        validations: [Validators.required, Validators.pattern(this.globalService.emailPattern)],
        field_width: 'col-md-3'
      },
      {
        label: 'Level',
        placeholder: 'Level',
        control_name: 'level',
        inputType: 'single-select',
        options:this.levelList,
        validations: [Validators.required,Validators.min(1),Validators.max(10)],
        field_width: 'col-md-3'
      },
      {
        label: 'Role',
        placeholder: 'Role',
        control_name: 'role',
        inputType: 'single-select',
        initial_value: '1',
        options:[{label:'User',value:'2'},{label:'Admin',value:'1'}],
        validations: [Validators.required],
        field_width: 'col-md-3'
      },
      {
        label: 'HOD',
        placeholder: 'HOD',
        control_name: 'hod_id',
        inputType: 'single-select',
        options:_.filter(this.userList,item=>item.status==1),
        validations: [Validators.required],
        field_width: 'col-md-3'
      },
      {
        label: 'BU Head',
        placeholder: 'BU Head',
        control_name: 'bu_id',
        inputType: 'single-select',
        options:_.filter(this.userList,item=>item.status==1),
        validations: [Validators.required],
        field_width: 'col-md-3'
      },

      {
        label: 'CFO',
        placeholder: 'CFO',
        control_name: 'cfo_id',
        inputType: 'single-select',
        options:_.filter(this.userList,item=>item.status==1),
        validations: [],
        field_width: 'col-md-3',
        showClear:true
      },
      {
        label: 'GCFO',
        placeholder: 'GCFO',
        control_name: 'gcfo_id',
        inputType: 'single-select',
        options:_.filter(this.userList,item=>item.status==1),
        validations: [],
        field_width: 'col-md-3',
        showClear:true
      },
      {
        label: 'Cost Admin 1',
        placeholder: 'Cost Admin 1',
        control_name: 'cost_admin1_id',
        inputType: 'single-select',
        options:_.filter(this.userList,item=>item.status==1),
        validations: [Validators.required],
        field_width: 'col-md-3'
      },
      {
        label: 'Cost Admin 2',
        placeholder: 'Cost Admin 2',
        control_name: 'cost_admin2_id',
        inputType: 'single-select',
        options:_.filter(this.userList,item=>item.status==1),
        validations: [],
        field_width: 'col-md-3',
        showClear:true
      },
      {
        label: 'IT-1',
        placeholder: 'IT-1',
        control_name: 'it_l1_id',
        inputType: 'single-select',
        options:_.filter(this.userList,item=>item.status==1),
        validations: [],
        field_width: 'col-md-3',
        showClear:true
      },

      {
        label: 'IT-2',
        placeholder: 'IT-2',
        control_name: 'it_l2_id',
        inputType: 'single-select',
        options:_.filter(this.userList,item=>item.status==1),
        validations: [],
        field_width: 'col-md-3',
        showClear:true
      },
      {
        label: 'IT-3',
        placeholder: 'IT-3',
        control_name: 'it_l3_id',
        inputType: 'single-select',
        options:_.filter(this.userList,item=>item.status==1),
        validations: [Validators.required],
        field_width: 'col-md-3'
      }
    ]
  }

  onOperationClick(event){
    
    let costAdmin1Obj=_.findWhere(this.userList,{name:"Vishal Johari"});

    let costAdmin2Obj=_.findWhere(this.userList,{name:"Gyan Tripathy"});

    let itHead3Obj=_.findWhere(this.userList,{name:"Deepankar Srivastava"});

    if(!(_.isEmpty(costAdmin1Obj))){
      this.form.newForm.controls["cost_admin1_id"].patchValue(costAdmin1Obj.value);
      this.form.newForm.controls["it_l1_id"].patchValue(costAdmin1Obj.value);
    }
    if(!(_.isEmpty(costAdmin2Obj))){
      this.form.newForm.controls["cost_admin2_id"].patchValue(costAdmin2Obj.value);
      this.form.newForm.controls["it_l2_id"].patchValue(costAdmin2Obj.value);
    }
    if(!(_.isEmpty(itHead3Obj))){
      this.form.newForm.controls["it_l3_id"].patchValue(itHead3Obj.value);
    }
    
   this.edit = false;
   if (event && event.action == 'Add') {
    this.display = true
  }
  }

  onActionClick(event){
    if (event && event.action && event.action.label == 'Edit') {
      this.edit = true;
      this.display = true;
      this.rowData = event.rowData
     event.rowData =  _.omit(event.rowData,'createdAt','updatedAt','password')
      for(var key in event.rowData){
        event.rowData[key] = event.rowData[key] && event.rowData[key].toString();
      }
      console.log(event.rowData,this.form,"hhhhh");
      
      setTimeout(() => {
        this.form.newForm.patchValue(event.rowData)
      }, 100);

    }

    else if(event && event.action && (event.action.label=='Activate' ||  event.action.label=='Deactivate') ){
      this.changeStatus(event.rowData,event.action.label)
    }
  }

  changeStatus(row, type) {
    let obj = {
      masterType: 'user',
      id: row && row.id && row.id.toString(),
      status: type=='Activate'?'1':'2'
    }
      this.sweetAlert.confirm('Are you sure you want to '+ type + ' this user?').then(
        val=>{
          this.globalService.patchRequest('master/update-status', obj).subscribe(
            (res: any) => {
              if (res && res.sc == 1) {
                this.toaster.showToaster("success",'User ' + type + "d " + " Successfully");
                this.getUserList().then(
                  val=>{
                    this.initializeForm();
                    let indexCompany = _.findIndex(this.formArr, { control_name: 'company' });
                    this.formArr[indexCompany]['options'] = this.companyOptions
                  }
                )
                .catch(err=>err)
        }
      }
      )
  })
}

  onCancelClick(event){
    this.display = false;
    this.form.isFormInvalid = false;
    this.form && this.form.newForm && this.form.newForm.reset();
  }

  addUser(event){
    if(this.form && this.form.newForm && this.form.newForm.valid){
      this.apihitting = true;
      this.form.isFormInvalid = false;
      this.form.newForm ? this.form.newForm.value['level'] = +this.form.newForm.value['level']:'';
      this.globalService.postRequest('master/create-user',this.form.newForm && this.form.newForm.value).subscribe(
        (res:any)=>{
          this.apihitting = false;
          if(res && res.sc==1){
            this.toaster.showToaster('success',"User added successfully");
            this.display = false;
            this.getUserList().then(val=>{
              this.initializeForm();
              let indexCompany = _.findIndex(this.formArr, { control_name: 'company' });
                    this.formArr[indexCompany]['options'] = this.companyOptions
            })
            .catch(err=>err);
          }
        },
        err=>this.apihitting = false
      )
    }
    else{
      this.form.isFormInvalid = true;
    }
  }

  editUser(event){
    if(this.form && this.form.newForm && this.form.newForm.valid){
      this.apihitting = true;
      this.form.isFormInvalid = false;
      let obj = this.form.newForm && this.form.newForm.value;
      obj['id'] = this.rowData && this.rowData.id;
      obj['masterType'] = 'user'
      this.globalService.putRequest('master/update',obj).subscribe(
        (res:any)=>{
          this.apihitting = false;
          if(res && res.sc==1){
            this.toaster.showToaster('success',"User edited successfully");
            this.display = false;
            this.getUserList().then(val=>{
              this.initializeForm();
              let indexCompany = _.findIndex(this.formArr, { control_name: 'company' });
                    this.formArr[indexCompany]['options'] = this.companyOptions
            })
            .catch(err=>err);
          }
        },
        err=>this.apihitting = false
      )
    }
    else{
      this.form.isFormInvalid = true;
    }
  }


  getUserList(){
   return new Promise((resolve,reject)=>{
    this.globalService.getRequest('master/get-users').subscribe(
      (res:any)=>{
        if(res.sc==1){
         this.userList = res.result;
        _.each(this.userList,item=>{
          item.label = item.name + " " + '('+ item.email+')';
          item.value = item.id && item.id.toString()
          item.rolename = item.role==1?'Admin':'User';
          item.status==1?item.isColorBlocked = 0:item.isColorBlocked=1;
          item.actionOptions= item.status==1? [{ icon: 'fa fa-times-circle', label: 'Deactivate',color:'#e89da2'}, { icon: 'fas fa-edit', label: 'Edit' ,color:'#72b5b7'}] : [{ icon: 'fa fa-check-circle', label: 'Activate',color:'#94d3ac' }];
          resolve();
        }) 
      }
    },
    err=>{
      reject()
    }
    )
   })
  }

}
