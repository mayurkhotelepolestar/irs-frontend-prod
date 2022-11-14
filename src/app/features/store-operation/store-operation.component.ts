import { Component, OnInit ,ViewChild} from '@angular/core';
import * as moment from 'moment';
import { GlobalService } from 'src/app/core/services/global/global.service';
import * as _ from 'underscore';
import { Validators } from "@angular/forms";
import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
@Component({
  selector: 'app-store-operation',
  templateUrl: './store-operation.component.html',
  styleUrls: ['./store-operation.component.scss']
})
export class StoreOperationComponent implements OnInit {
  tabIndex:number=0;
  tabledata:any;
  tabledataAll:any;
  display:boolean
  formArray: any[];
  formArr1: any=[];
  formArr2: any=[];
  formArr3: any=[];
  poList: any=[];
  @ViewChild('form') form: any;
  poListdetails: any;
  apihitting: boolean;
  constructor(private globalService: GlobalService,private toaster: ToasterService,private sweetAlert :SweetAlertService ) {
    this.getColumns()
    this.initializeForm()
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
        label: 'Type',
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
        label: 'Requested by',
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
 
        field_width: 'col-md-6'
      },
      {
        label: 'Manufacturer',
        placeholder: 'Manufacturer',
        control_name: 'brand',
        inputType: 'input',
        
 
        field_width: 'col-md-3'
      },
      {
        label: 'Model Number',
        placeholder: 'Model Number',
        control_name: 'model_number',
        inputType: 'input',
        initial_value: null,
        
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
      
        field_width: 'col-md-3'
      },
      
      {
        label: 'End of Life Date',
        placeholder: 'End of life date',
        control_name: 'eol_date',
        inputType: 'datepicker',
       
        
        field_width: 'col-md-3'
      },
      
      {
        label: 'Residue Value',
        placeholder: 'Level',
        control_name: 'residue_value',
        inputType: 'input',
       
       
        field_width: 'col-md-3'
      },
      
      {
        label: 'Purchase Type',
        placeholder: 'Level',
        control_name: 'purchase_type',
        inputType: 'single-select',
        options: [{ label: 'Owned', value: '1' }, { label: 'Lease', value: '2' },{ label: 'Rental', value: '3' },{ label: 'Subscription', value: '4' }],
   
        field_width: 'col-md-3'
      },
      
      {
        label: 'Asset Location',
        placeholder: 'Level',
        control_name: 'asset_location',
        inputType: 'input',
       
   
        field_width: 'col-md-3'
      },
      
      {
        label: 'Insured By',
        placeholder: 'Level',
        control_name: 'insured_by',
        inputType: 'input',
       
      
        field_width: 'col-md-3'
      },
      
      {
        label: 'Insured to',
        placeholder: 'Level',
        control_name: 'insured_to',
        inputType: 'input',
       
    
        field_width: 'col-md-3'
      },
      {
        label: 'Insured From',
        placeholder: 'Role',
        control_name: 'insured_from',
        inputType: 'input',
     
       
        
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
       
    ]}
  showValueChanges(e) {

  }
  getTableData(event){

    return new Promise((resolve,reject)=>{
      this.globalService.getRequest('vendor/order-list').subscribe(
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
            item.actionOptions= [{ icon: 'fa fa-plus-circle', label: 'View Request',color:'rgb(121, 172, 228)'}]     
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
  getTableData1(e){

  }
  onCancelClick(e){

  }
  addAsset(e){
    if (this.form && this.form.newForm && this.form.newForm.valid) {
      let obj = this.form.newForm && this.form.newForm.value;
         console.log( 'roeowowowowowowow' ,this.form.newForm.value)
     
      // this.apihitting = true;
      this.sweetAlert.confirm(`Are you sure you want to Send this request?`).then((value) => {
        // subcategory_id: this.data[0].subcategory_id , header_id: this.data[0].id ,
        
         
          this.globalService.putRequest('po/save-detail', {  
              }).subscribe(
            (response: any) => {
              if (response && response.sc == 1){
                
                this.apihitting = false;
                this.toaster.showToaster('success', "PO added successfully");
                //  this.router.navigate([`/po/`]); 
                 window.location.reload();
              
              // resolve();
            }
            }
          )
        
  
      }).catch((value) => {
      
  
      });
    }
  }
  onActionClick(event){    
    console.log("event iss",event);
    
    if (event && event.action && event.action.label == 'View Request') {
      this.display= true
    }
  }
}
