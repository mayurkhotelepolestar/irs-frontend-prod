import { Component, OnInit , ViewChild } from '@angular/core';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { ActivatedRoute, Router } from '@angular/router';
import * as _ from 'underscore';
import * as moment from 'moment'
import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';
@Component({
  selector: 'app-po',
  templateUrl: './po.component.html',
  styleUrls: ['./po.component.scss']
})
export class PoComponent implements OnInit {
  tabIndex:number=0;
  tabledata: any;
  poLiistdetails:any;
  poListdetails:any;
  tabledataAll:any;
  id: number=0; 
  poList: any=[];
  rowData: any;
  @ViewChild('form') form: any;
  posaveDetails: any=[];
  displayPo: boolean;
  formArray: any[];
  formArray1: any[];
  actionOptions=[{ icon: 'far fa-eye', label: 'View Request',color:'rgb(121, 172, 228)'}];

  constructor(private globalService: GlobalService , private route:ActivatedRoute,private router: Router , private sweetAlert :SweetAlertService) {
    this.getColumns();
    this.initializeForm();
    this.route.params.subscribe(
      (params:any)=>{          
           if(params && params['status']){
            
              
             if(this.tabIndex==1){
              this.getTableData(1);
             }                     
                                        
           }  
                      
      });
    this.getTableData(0);

   }

  ngOnInit(): void {
  }


  getColumns() {
    this.poList = [
      {
        label: 'Order ID',
        columnKeyLabel: 'orderid',
        filterType: 'input',
        filterKey: 'searchorderid'  
      },               
      {
        label: 'Requested by',
        columnKeyLabel: 'requested_by',
        filterType: 'input',
        filterKey: 'searchname'  
      },
      {
        label: 'Category',
        columnKeyLabel: 'categoryname',
        filterType: 'input',
        filterKey: 'searchname'  
      },
      {
        label: 'Subcategory',
        columnKeyLabel: 'subcategory',
        filterType: 'input',
        filterKey: 'searchname'  
      },
      {
        label: 'Company',
        columnKeyLabel: 'company',
        filterType: 'input',
        filterKey: 'searchname'  
      },
      {
        label: 'Vendor',
        columnKeyLabel: 'vendor',
        filterType: 'input',
        filterKey: 'searchname'  
      },
      {
        label: 'Type',
        columnKeyLabel: 'typename', 
        filterType: 'input',
        filterKey: 'searchtypename'        
      },      
          
      {
        label: 'Value',
        columnKeyLabel: 'value', 
        filterType: 'input',
        filterKey: 'searchvalue'        
      },           
      // {
      //   label: 'Reason',
      //   columnKeyLabel: 'raise_reason', 
      //   filterType: 'input',
      //   filterKey: 'searchraise_reason'        
      // },
   
      {
        label: 'Requested date',
        columnKeyLabel: 'created_at',    
 
      },  
     
    ]




    this.posaveDetails = [
      {
        label: 'Order ID',
        columnKeyLabel: 'orderid',
        filterType: 'input',
        filterKey: 'searchorderid'  
      },               
      {
        label: 'Requested by',
        columnKeyLabel: 'requested_by',
        filterType: 'input',
        filterKey: 'searchname'  
      },
      {
        label: 'Category',
        columnKeyLabel: 'categoryname',
        filterType: 'input',
        filterKey: 'searchname'  
      },
      {
        label: 'Company',
        columnKeyLabel: 'company',
        filterType: 'input',
        filterKey: 'searchname'  
      },
      {
        label: 'Type',
        columnKeyLabel: 'typename', 
        filterType: 'input',
        filterKey: 'searchtypename'        
      },   
      {
        label: 'PO Number',
        columnKeyLabel: 'number', 
        filterType: 'input',
        filterKey: 'searchtypename'        
      }, 
      {
        label: 'PO Date',
        columnKeyLabel: 'date', 
        filterType: 'input',
        filterKey: 'searchtypename'        
      },    
          
      {
        label: 'Total Amount(Rs.)',
        columnKeyLabel: 'total_amount', 
        filterType: 'input',
        filterKey: 'searchtotal_amount'        
      },           
      // {
      //   label: 'Reason',
      //   columnKeyLabel: 'raise_reason', 
      //   filterType: 'input',
      //   filterKey: 'searchraise_reason'        
      // },
   
      {
        label: 'Requested date',
        columnKeyLabel: 'created_at',    
        filterType: 'input',
        filterKey: 'searchname'  
      },  
     
    ]
  }

  initializeForm() {
    this.formArray = [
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
        label: 'Order ID',
        placeholder: 'Name',
        control_name: 'orderid',
        inputType: 'input',
        initial_value: null,
        editable:false,
        field_width: 'col-md-4'
      },
      {
        label: 'Category',
        placeholder: 'Name',
        control_name: 'categoryname',
        inputType: 'input',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'SubCategory',
        placeholder: 'Name',
        control_name: 'subcategory',
        inputType: 'input',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Requested By',
        placeholder: 'Name',
        control_name: 'requested_by',
        inputType: 'input',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Company',
        placeholder: 'Name',
        control_name: 'company',
        inputType: 'input',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Value',
        placeholder: 'Name',
        control_name: 'value',
        inputType: 'input',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Quantity',
        placeholder: 'Name',
        control_name: 'unit',
        inputType: 'input',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Requested Date',
        placeholder: 'Name',
        control_name: 'created_at',
        inputType: 'input',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Approved Date',
        placeholder: 'Name',
        control_name: 'updated_at',
        inputType: 'input',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Vendor',
        placeholder: 'Company',
        control_name: 'vendor',
        inputType: 'input',
        field_width: 'col-md-4'
      },
      {
        label: 'Total Amount',
        placeholder: 'Company',
        control_name: 'total_amount',
        inputType: 'input',
        field_width: 'col-md-4'
      },
 
    ]

    this.formArray1 = [
      {
        label: 'Order ID',
        placeholder: 'Name',
        control_name: 'orderid',
        inputType: 'input',
        initial_value: null,
        
        field_width: 'col-md-4'
      },
      {
        label: 'Category',
        placeholder: 'Name',
        control_name: 'categoryname',
        inputType: 'input',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'SubCategory',
        placeholder: 'Name',
        control_name: 'subcategory',
        inputType: 'input',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Requested By',
        placeholder: 'Name',
        control_name: 'requested_by',
        inputType: 'input',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Company',
        placeholder: 'Name',
        control_name: 'company',
        inputType: 'input',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Value',
        placeholder: 'Name',
        control_name: 'value',
        inputType: 'input',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Quantity',
        placeholder: 'Name',
        control_name: 'unit',
        inputType: 'input',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Requested Date',
        placeholder: 'Name',
        control_name: 'created_at',
        inputType: 'input',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Approved Date',
        placeholder: 'Name',
        control_name: 'updated_at',
        inputType: 'input',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Vendor',
        placeholder: 'Company',
        control_name: 'vendor',
        inputType: 'input',
        field_width: 'col-md-4'
      },
      {
        label: 'Total Amount',
        placeholder: 'Company',
        control_name: 'total_amount',
        inputType: 'input',
        field_width: 'col-md-4'
      },

      {
        label: 'Po Number',
        placeholder: 'Name',
        control_name: 'number',
        inputType: 'input',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Po Date',
        placeholder: 'Name',
        control_name: 'date',
        inputType: 'datepicker',
        initial_value: null,
        field_width: 'col-md-4'
      },
    ]
  }
  
  getPoList() {
   
      this.globalService.getRequest('/po/detail-submitted').subscribe(
        (res: any) => {
          console.log('mayur api', res)
          if(res && res.sc==1 && res.result && res.result.length){ 
            _.each(res.result,item =>{
              item["typename"]=item.type==1?"Standard":"Non-Standard";
           
            });  
          
          this.poListdetails=res.result
          }
        },
        err => {
          
        }
      )
   
  }
  getTableData(event){

    return new Promise((resolve,reject)=>{
      this.globalService.getRequest('/po/order-list').subscribe(
      (response:any)=>{    
        console.log(response,'mayur')
        if(response && response.sc==1 && response.result && response.result.length){ 
          _.each(response.result,item =>{
            item["typename"]=item.type==1?"Standard":"Non-Standard";
            item.header_id=item.id;
            item.created_at =item.created_at && moment(item.created_at).format("DD-MM-YYYY");
            // item.raised_date =item.raised_date && moment(item.raised_date).format("DD-MM-YYYY");
            // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY HH:mm:ss");
            // item.total_amount=item.total_amount && this.indCur.transform(item.total_amount);
            (item.approvar_level_id ==7 || item.approvar_level_id ==8 || item.approvar_level_id ==9) ? item.isColorYellow = 1 : item.isColorBlocked=0;          
          });  
            
          
       
          this.poListdetails=response.result
          
        }
        
      },
      (error:any)=>{
        reject();
      }
    )
   });
  }


  getTableData1(event){

    return new Promise((resolve,reject)=>{
      this.globalService.getRequest('/po/detail-submitted').subscribe(
      (response:any)=>{    
        console.log(response,'mayur')
        if(response && response.sc==1 && response.result && response.result.length){ 
          _.each(response.result,item =>{
            item["typename"]=item.type==1?"Standard":"Non-Standard";
            item.header_id=item.id;
            item.created_at =item.created_at && moment(item.created_at).format("DD-MM-YYYY");
            // item.raised_date =item.raised_date && moment(item.raised_date).format("DD-MM-YYYY");
            // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY HH:mm:ss");
            // item.total_amount=item.total_amount && this.indCur.transform(item.total_amount);
            (item.approvar_level_id ==7 || item.approvar_level_id ==8 || item.approvar_level_id ==9) ? item.isColorYellow = 1 : item.isColorBlocked=0;          
          });  
            
          
       
          this.tabledata=response.result
        }
        
      },
      (error:any)=>{
        reject();
      }
    )
   });
  }

  
  onCancelClick(event){
  this.displayPo= false

  }


  number: any;
  
  date:any;
  isPoRemarkRequired: boolean = false;
  onsendpodetails(event: any) {
    this.isPoRemarkRequired = false;
    if (!this.number) {
      this.isPoRemarkRequired = true;
      return;
    }
    this.sweetAlert.confirm(`Are you sure you want to Send this request?`).then((value) => {
      // subcategory_id: this.data[0].subcategory_id , header_id: this.data[0].id ,
      
       
        this.globalService.putRequest('po/save-detail', {  subcategory_id: this.poListdetails[0].subcategory_id.toString() , header_id: this.poListdetails[0].id.toString() ,
           number: this.number , date:this.date }).subscribe(
          (response: any) => {
              
              this.displayPo=false
              this.router.navigate([`/po/`]); 
              window.location.reload();
            
            // resolve();
          },
        
        )
      

    }).catch((value) => {
    

    });
  }

  editMaster(event){
    
      if (this.form && this.form.newForm && this.form.newForm.valid) {
        this.form.isFormInvalid = false;
       
        this.globalService.putRequest('po/save-detail',  this.form.newForm && this.form.newForm.value).subscribe(
          (res: any) => {
           
            if (res && res.sc == 1) {
              // this.toaster.showToaster('success', "User added successfully");
              // this.display = false;
            
          }
          }  
        )
      
      }
      else {
        this.form.isFormInvalid = true;
      }
    }
  
  onActionClick(event){    
   this.displayPo=true
   if (event && event.action && event.action.label == 'View Request') {
    
    this.displayPo=true
    this.rowData = event.rowData
    event.rowData = _.omit(event.rowData)
    for (var key in event.rowData) {
      event.rowData[key] = event.rowData[key] && event.rowData[key].toString();
    }
    console.log(event.rowData, this.form, "hhhhh");

    setTimeout(() => {
      this.form.newForm.patchValue(event.rowData)
    }, 100);

  }
        // this.router.navigate([`/po/po-details/` ,event.rowData ]); 
        // console.log(event.rowData,'rowwwwwwdata')


        if (event && event.action && event.action.label == 'View Podetail') {
    
          this.displayPo=true
          this.rowData = event.rowData
          event.rowData = _.omit(event.rowData)
          for (var key in event.rowData) {
            event.rowData[key] = event.rowData[key] && event.rowData[key].toString();
          }
          console.log(event.rowData, this.form, "hhhhh");
      
          setTimeout(() => {
            this.form.newForm.patchValue(event.rowData)
          }, 100);
      
        }
  }
}
