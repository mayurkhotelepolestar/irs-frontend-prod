import { Component, OnInit, ViewChild } from '@angular/core';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { Router } from '@angular/router';
import { IndianCurrency } from 'src/app/shared/pipe/indianCurrency.pipe';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';
import { AuthService } from 'src/app/core/services/auth/auth.service';
import * as _ from 'underscore';
import * as moment from 'moment';
import { Validators } from '@angular/forms';
import { FormField } from 'src/app/shared/dynamic-form/interface/form-field.interface';
import { ExcelService } from 'src/app/core/services/excel/excel.service';

@Component({
  selector: 'app-all-request',
  templateUrl: './all-request.component.html',
  styleUrls: ['./all-request.component.scss'],
  providers: [ IndianCurrency ]
})
export class AllRequestComponent implements OnInit {
  tableColumnArrOrder:any=[];
  tabledataOrder:any=[];
  categoryOptions:any=[];
  userList:any=[];
  apihitting:boolean=false;
  apihitting2:boolean=false;
  actionOptions=[{ icon: 'far fa-eye', label: 'View Request',color:'rgb(121, 172, 228)'}];
  @ViewChild('dropdownForm') dropdownForm;
  formFieldDropdownArray: FormField[] = [    
    {
      label: 'From Date',
      placeholder: 'From Date',
      control_name: 'fromdate',
      inputType: 'datepicker',
      validations: [],
      // initial_value:new Date(moment().subtract(1, 'months').startOf('month').format('YYYY-MM-DD hh:mm')),
      initial_value:new Date(moment().startOf('month').format('YYYY-MM-DD hh:mm')),
      field_width: 'col-md-2'
    },
    {
      label: 'To Date',
      placeholder: 'To Date',
      control_name: 'todate',
      inputType: 'datepicker',
      validations: [],
      initial_value:new Date(moment().format('YYYY-MM-DD hh:mm')),
      field_width: 'col-md-2'
    },
    {
      label: 'Requested by',
      placeholder: 'Requested by',
      control_name: 'requestedby',
      inputType: 'multi-select',
      options: [],
      validations: [],
      field_width: 'col-md-3'
    },
    {
      label: 'Category',
      placeholder: 'Category',
      control_name: 'category',
      inputType: 'multi-select',
      options: [],
      validations: [],
      field_width: 'col-md-3'
    },
    {
      label: 'Request ID',
      placeholder: 'Request ID',
      control_name: 'orderid',
      inputType: 'input',
      validations: [],
      field_width: 'col-md-2'
    },    
    // {
    //   label: 'Approved by',
    //   placeholder: 'Approved by',
    //   control_name: 'approvedby',
    //   inputType: 'multi-select',
    //   options: [],
    //   validations: [],
    //   field_width: 'col-md-2'
    // },
  ];

  constructor(private globalService: GlobalService,
    private router: Router,private indCur:IndianCurrency,
    private toasterService: ToasterService,
    private sweetAlert:SweetAlertService,public authService: AuthService, private excel: ExcelService) {
    this.getColumns();
    Promise.all([this.getDropdownData('category'), this.getUserList()]).then(val =>{    
      this.getTableDataOrder();
    }).catch(err=>{
    });
   }

  ngOnInit(): void {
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
           resolve();
         });
         let options = JSON.parse(JSON.stringify(this.userList));
         this.formFieldDropdownArray[_.findIndex(this.formFieldDropdownArray, { control_name: 'requestedby' })].options = options;
       }
     },
     err=>{
       reject()
     }
     )
    })
   }

  getDropdownData(masterType,type?){
    let obj={};
    if(masterType=="category"){
      obj= {'masterType':masterType};
    }
    
    return new Promise((resolve, reject) => {
      this.globalService.getRequest('procurement/getDropdownData',obj).subscribe(
        (response: any) => {

          if (response && response.sc == 1) {
            // this.ngxService.stop();

            _.each(response.result, item => {
              item.value = item.id && item.id.toString();
              item.label = masterType=="masterdata"?item.master_value:masterType=="sub_category"?item.name+" ("+(item.type==2?"Non Standard":"Standard")+")":item.name;
            });
            let options = JSON.parse(JSON.stringify(response.result));
            
            if(masterType=="category"){
              console.log("options",options);
              
              this.categoryOptions=[...options];
            }
                         
            this.formFieldDropdownArray[_.findIndex(this.formFieldDropdownArray, { control_name: masterType })].options = options;
          }
          resolve();
        },
        (error: any) => {
          reject();
        }
      )
    });
  }

  getTableDataOrder(){
    this.apihitting=true;
    let obj=this.dropdownForm.newForm.value;
    return new Promise((resolve,reject)=>{
      this.globalService.getRequest('procurement/order-review',obj).subscribe(
      (response:any)=>{  
        this.apihitting=false;  
        if(response && response.sc==1 && response.result && response.result.length){ 
          _.each(response.result,item =>{
            item.header_id=item.id;
            item.approver_id=item.created_by;
            item.approval_status_name=item.status;
            item["typename"]=item.type==1?"Standard":"Non-Standard";
            item.raised_date =item.created_at && moment(item.created_at).format("DD-MMM-YYYY HH:mm:ss");
            //item.total_amount=item.price && this.indCur.transform(item.price)          
        });  
        
        this.tabledataOrder=response.result;
          
        }
        else 
        {
          this.tabledataOrder = [];
        }
        resolve();
      },
      (error:any)=>{
        reject();
      }
    )
   });
  }

  exportData(){
    this.apihitting2=true;
    let obj=this.dropdownForm.newForm.value;
    return new Promise((resolve,reject)=>{
      this.globalService.getRequest('procurement/order-review-excel',obj).subscribe(
      (response:any)=>{  
        this.apihitting2=false;  
        if(response && response.sc==1 && response.result && response.result.length){ 
        //   _.each(response.result,item =>{
        //     // item.header_id=item.id;
        //     // item.approver_id=item.created_by;
        //     // item.approval_status_name=item.status;
        //     // item["typename"]=item.type==1?"Standard":"Non-Standard";
        //     item.raised_date =item.created_at && moment(item.created_at).format("DD-MMM-YYYY HH:mm:ss");
        //     //item.total_amount=item.price && this.indCur.transform(item.price)          
        // });  
        this.excel.exportAsExcelFile(response.result, "File");
        // this.tabledataOrder=response.result;
          
        }
        
        resolve();
      },
      (error:any)=>{
        reject();
      }
    )
   });    
    
  }

  onActionClick(event){    
    if (event && event.action && event.action.label == 'View Request') {
      if(event.rowData && event.rowData.categoryname=="ERP"){
        let id = window.btoa(event.rowData.id);
        this.router.navigate([`/other-items/review-items/${id}`]); 
      }
      else{
        let id = window.btoa(event.rowData.header_id);
        let type=window.btoa(event.rowData.type);
        let status=window.btoa("1");
        let userid=window.btoa(event.rowData.created_by);
        this.router.navigate([`/all-request/display-request/${id}/${type}/${status}/${userid}`]);      
      }      
    }
  }

  getColumns(){
    this.tableColumnArrOrder =
      [
        {
          label: 'Transaction ID',
          columnKeyLabel: 'order_id',
          filterType: 'input',
          filterKey: 'searchorder_id'  
        },               
        {
          label: 'Requested by',
          columnKeyLabel: 'name',
          filterType: 'input',
          filterKey: 'searchname'  
        },
        {
          label: 'Requested date',
          columnKeyLabel: 'raised_date', 
        },        
        {
          label: 'Pending at',
          columnKeyLabel: 'pendingat', 
          filterType: 'input',
          filterKey: 'searchpendingat'        
        },      
        {
          label: 'Final Status',
          columnKeyLabel: 'approval_status_name', 
          filterType: 'input',
          filterKey: 'searchapproval_status_name'        
        },              
        {
          label: 'HOD Name',
          columnKeyLabel: 'hod_name',
          filterType: 'input',
          filterKey: 'searchhod_name'  
        },               
        {
          label: 'BU Head Name',
          columnKeyLabel: 'bu_name',
          filterType: 'input',
          filterKey: 'searchbu_name'  
        },      
        {
          label: 'Request Type',
          columnKeyLabel: 'typename', 
          filterType: 'input',
          filterKey: 'searchtypename'        
        },      
        {
          label: 'Category',
          columnKeyLabel: 'category_name', 
          filterType: 'input',
          filterKey: 'searchcategory_name'        
        },   
      ];
  }

}
