import { Component, OnInit , ViewChild } from '@angular/core';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { ActivatedRoute, Router } from '@angular/router';
import * as _ from 'underscore';
import { Validators } from "@angular/forms";
import * as moment from 'moment'
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';
import { AngularEditorConfig } from "@kolkov/angular-editor";
import { MasterService } from 'src/app/core/services/master/master.service';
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
  displayPobtn:boolean;
  tabledataAll:any;
  id: number=0; 
  orderdetail:any;
  apihitting: boolean = false;
  poList: any=[];
  rowData: any;
  rowData1: any;
  companyOptions: any = [];
  @ViewChild('form') form: any;
  @ViewChild('form1') form1: any;
  posaveDetails: any=[];
  displayPo: boolean;
  displayPo1: boolean;
  formArray: any[];
  formArray1: any[];
  Poshow:boolean;
  PoFile: File;
  // PDF attachment properties
  poAttachment: File;
  allowedFormats: any[] = ["pdf"];
  fileDetails: string = "Click to upload or Drag your PDF file here";
  isClickFile: boolean;
  result: any;
  allocatedFile: any;
  
  constructor(private globalService: GlobalService ,private masterService: MasterService ,private toaster: ToasterService, private route:ActivatedRoute,private router: Router , private sweetAlert :SweetAlertService) {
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


  getMasterDropdown(master) {
    return new Promise((resolve, reject) => {
      this.masterService.getMaster(master).then(
        (res: any) => {
          resolve(res)
        }
      ).catch(
        (err) => {
          reject()
        }
      )
    })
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
        label: 'PO Value',
        columnKeyLabel: 'po_value', 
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
        columnKeyLabel: 'price', 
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
  editorConfig: AngularEditorConfig = {
    spellcheck: true,
    editable: false,
    height: "auto",
    minHeight: "0",
    maxHeight: "auto",
    width: "auto",
    minWidth: "0",
    translate: "yes",
    enableToolbar: false,
    showToolbar: false,
    placeholder: "Enter Po Number",
    defaultParagraphSeparator: "",
    defaultFontName: "",
    defaultFontSize: "",
    fonts: [
      { class: "arial", name: "Arial" },
      { class: "times-new-roman", name: "Times New Roman" },
      { class: "calibri", name: "Calibri" },
      { class: "comic-sans-ms", name: "Comic Sans MS" },
    ],
    customClasses: [
      {
        name: "quote",
        class: "quote",
      },
      {
        name: "redText",
        class: "redText",
      },
      {
        name: "titleText",
        class: "titleText",
        tag: "h1",
      },
    ],
    uploadUrl: "v1/image",
    uploadWithCredentials: false,
    sanitize: true,
    toolbarPosition: "top",
    toolbarHiddenButtons: [],
  };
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
        inputType: 'unEditable',
        initial_value: null,
        field_width: 'col-md-4'
      },
      {
        label: 'Category',
        placeholder: 'Name',
        control_name: 'categoryname',
        inputType: 'unEditable',
        initial_value: null,
        field_width: 'col-md-4'
      },
      {
        label: 'SubCategory',
        placeholder: 'Name',
        control_name: 'subcategory',
        inputType: 'unEditable',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Requested By',
        placeholder: 'Name',
        control_name: 'requested_by',
        inputType: 'unEditable',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
     
      {
        label: 'Value',
        placeholder: 'Name',
        control_name: 'value',
        inputType: 'unEditable',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Quantity',
        placeholder: 'Name',
        control_name: 'unit',
        inputType: 'unEditable',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Requested Date',
        placeholder: 'Name',
        control_name: 'created_at',
        inputType: 'unEditable',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Approved Date',
        placeholder: 'Name',
        control_name: 'updated_at',
        inputType: 'unEditable',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Vendor',
        placeholder: 'Company',
        control_name: 'vendor',
        inputType: 'unEditable',
        field_width: 'col-md-4'
      },
      {
        label: 'Total Amount',
        placeholder: 'Company',
        control_name: 'total_amount',
        inputType: 'unEditable',
        field_width: 'col-md-4'
      },
      {
        label: 'Raised Reason',
        placeholder: 'reason',
        control_name: 'raise_reason',
        inputType: 'unEditable',
        field_width: 'col-md-4'
      },
      {
        label: 'Typename',
        placeholder: 'Company',
        control_name: 'typename',
        inputType: 'unEditable',
        field_width: 'col-md-4'
      },
      {
        label: 'Company',
        placeholder: 'Company',
        control_name: 'company',
        inputType: 'single-select',
        options: [],
        validations: [Validators.required],
        field_width: 'col-md-4'
      },
     
        {
        label: 'Po Number',
         placeholder: 'Name',
         control_name: 'number',
        inputType: 'input',
         initial_value: null,
         validations: [Validators.required],
        field_width: 'col-md-4'
       },
       {
        label: 'Po Value',
         placeholder: 'Name',
         control_name: 'po_value',
        inputType: 'input',
         initial_value: null,
         validations: [Validators.required],
        field_width: 'col-md-4'
       },
      {
        label: 'Po Date',
        placeholder: 'Date',
        control_name: 'date',
        inputType: 'datepicker',
        initial_value: null,
        validations: [Validators.required],
        field_width: 'col-md-4'
      },
 
    ]

    this.formArray1 = [
      {
        label: 'Order ID',
        placeholder: 'Name',
        control_name: 'orderid',
        inputType: 'unEditable',
        initial_value: null,
        field_width: 'col-md-4'
      },
      {
        label: 'Category',
        placeholder: 'Name',
        control_name: 'categoryname',
        inputType: 'unEditable',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'SubCategory',
        placeholder: 'Name',
        control_name: 'subcategory',
        inputType: 'unEditable',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Requested By',
        placeholder: 'Name',
        control_name: 'requested_by',
        inputType: 'unEditable',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Company',
        placeholder: 'Name',
        control_name: 'company',
        inputType: 'unEditable',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Value',
        placeholder: 'Name',
        control_name: 'value',
        inputType: 'unEditable',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Quantity',
        placeholder: 'Name',
        control_name: 'unit',
        inputType: 'unEditable',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Requested Date',
        placeholder: 'Name',
        control_name: 'created_at',
        inputType: 'unEditable',
        initial_value: null,
        
        field_width: 'col-md-4'
      },
      {
        label: 'Approved Date',
        placeholder: 'Name',
        control_name: 'updated_at',
        inputType: 'unEditable',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'Vendor',
        placeholder: 'Company',
        control_name: 'vendor',
        inputType: 'unEditable',
        field_width: 'col-md-4'
        
      },
      {
        label: 'Total Amount',
        placeholder: 'Company',
        control_name: 'total_amount',
        inputType: 'unEditable',
        field_width: 'col-md-4'
      },

      {
        label: 'Po Number',
        placeholder: 'Name',
        control_name: 'number',
        inputType: 'unEditable',
        initial_value: null,
         rows: 10 ,
        field_width: 'col-md-4'
      },
      {
        label: 'Po Value',
        placeholder: 'Name',
        control_name: 'po_value',
        inputType: 'unEditable',
        initial_value: null,
         rows: 10 ,
        field_width: 'col-md-4'
      },
      {
        label: 'Po Date',
        placeholder: 'Name',
        control_name: 'date',
        inputType: 'unEditable',
        initial_value: null,
        field_width: 'col-md-4'
      },
    ]
  }
  
  getPoList() {
   
      this.globalService.getRequest('/po/detail-submitted').subscribe(
        (res: any) => {
       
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
      this.globalService.getRequest('po/order-list').subscribe(
      (response:any)=>{    
       
        if(response && response.sc==1 && response.result && response.result.length){ 
          _.each(response.result,item =>{
            item["typename"]=item.type==1?"Standard":"Non-Standard";
            item.header_id=item.id;
            item.created_at =item.created_at && moment(item.created_at).format("YYYYY-MM-DD");
            // item.raised_date =item.raised_date && moment(item.raised_date).format("YYYYY-MM-DD");
            // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY HH:mm:ss");
            // item.total_amount=item.total_amount && this.indCur.transform(item.total_amount);
            (item.approvar_level_id ==7 || item.approvar_level_id ==8 || item.approvar_level_id ==9) ? item.isColorYellow = 1 : item.isColorBlocked=0;     
            item.actionOptions= [{ icon: 'far fa-eye', label: 'View Request',color:'rgb(121, 172, 228)'}]  
           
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
  onPofileSelected(event: any) {
    const allowedExtensions = /\.(jpg|jpeg|png|xlsx|xls|pdf)$/i;
    const maxFileSize = 10 * 1024 * 1024; // 10 MB in bytes
    this.isClickFile = true;
  
    this.PoFile = event.target.files[0];

    if (!allowedExtensions.test(this.PoFile.name)) {
        this.toaster.showToaster("error", "Only JPG, JPEG, PNG, XLSX, XLS, and PDF files are allowed.");
        return;
    }

    if (this.PoFile.size > maxFileSize) {
        this.toaster.showToaster("error", "Cannot upload files larger than 10 MB.");
        return;
    }

   
    this.result.pofilename = this.PoFile.name;
    this.allocatedFile.pofilename = this.PoFile.name;

    // Call your server-side upload method here
    // Ensure that your server-side logic also checks the file extension and size
    // If the server-side logic detects disallowed extensions or size, it should reject the upload and return an appropriate error response
}

  getTableData1(event){

    return new Promise((resolve,reject)=>{
      this.globalService.getRequest('po/detail-submitted').subscribe(
      (response:any)=>{    
    
        if(response && response.sc==1 && response.result && response.result.length){ 
          _.each(response.result,item =>{
            item["typename"]=item.type==1?"Standard":"Non-Standard";
            item.header_id=item.id;
            item.created_at =item.created_at && moment(item.created_at).format("YYYYY-MM-DD");
            // item.raised_date =item.raised_date && moment(item.raised_date).format("YYYYY-MM-DD");
            // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY HH:mm:ss");
            // item.total_amount=item.total_amount && this.indCur.transform(item.total_amount);
            (item.approvar_level_id ==7 || item.approvar_level_id ==8 || item.approvar_level_id ==9) ? item.isColorYellow = 1 : item.isColorBlocked=0;       
            
            item.actionOptions= [{ icon: 'far fa-eye', label: 'View PO',color:'rgb(121, 172, 228)'}]

           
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
  this.displayPo1 = false
  this.form && this.form.newForm && this.form.newForm.reset();
  // Reset file attachment
  this.poAttachment = null;
  this.fileDetails = "Click to upload or Drag your PDF file here";
  }


  number: any;
  
  date:any;
  isPoRemarkRequired: boolean = false;
  onsendpodetails(event: any) {
    if (this.form && this.form.newForm && this.form.newForm.valid) {
    let obj = this.form.newForm && this.form.newForm.value;
   
    this.apihitting = true;
    this.sweetAlert.confirm(`Are you sure you want to Send this request?`).then((value) => {
      // subcategory_id: this.data[0].subcategory_id , header_id: this.data[0].id ,
      
      // Create FormData for file upload
      const formData = new FormData();
      formData.append('subcategory_id', this.rowData.subcategory_id.toString());
      formData.append('header_id', this.rowData.id.toString());
      formData.append('number', obj.number);
      formData.append('date', obj.date);
      formData.append('company_id', obj.company);
      formData.append('po_value', obj.po_value);
      
      // Add PDF file if selected
      console.log('poAttachment:', this.poAttachment);
      console.log('fileDetails:', this.fileDetails);
      
      if (this.poAttachment) {
        formData.append('po_attachment', this.poAttachment);
        console.log('File appended to FormData');
      } else {
        console.log('No file selected');
      }
       
        this.globalService.putRequest('po/save-detail', formData).subscribe(
          (response: any) => {
            if (response && response.sc == 1){
              this.displayPo=false
              this.apihitting = false;
              this.toaster.showToaster('success', "PO added successfully");
              this.displayPo = false;
              this.getTableData(event);
              // Reset file attachment
              this.poAttachment = null;
              this.fileDetails = "Click to upload or Drag your PDF file here";
              //  this.router.navigate([`/po/`]); 
               
            
            // resolve();
          }
          }
        )
      

    }).catch((value) => {
    

    });
  }
  else {
    this.form.isFormInvalid = true;
  }
  }

  // PDF file selection method
  onPoFileSelected(event: any) {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      
      // Check file format
      const fileExtension = file.name.split('.').pop().toLowerCase();
      if (this.allowedFormats.indexOf(fileExtension) === -1) {
        this.toaster.showToaster('error', 'Only PDF files are allowed');
        event.target.value = null;
        return;
      }
      
      // Check file size (10MB limit)
      if (file.size > 10485760) {
        this.toaster.showToaster('error', 'File size is too large, allowed maximum size is 10 MB');
        event.target.value = null;
        return;
      }
      
      this.poAttachment = file;
      this.fileDetails = file.name;
    }
  }

  // Remove PDF file
  removePoFile() {
    this.poAttachment = null;
    this.fileDetails = "Click to upload or Drag your PDF file here";
  }

  // Download existing PO attachment
  downloadFile(filename) {
    this.globalService.downloadFile(filename);
  }


  onActionClick(event){    
    
   if ((event && event.action && event.action.label == 'View Request') ) {
    this.displayPobtn = true;
    this.displayPo=true  
    this.rowData = event.rowData
  
    event.rowData = _.omit(event.rowData)
    for (var key in event.rowData) {
      event.rowData[key] = event.rowData[key] && event.rowData[key].toString();
    }
   
    this.getMasterDropdown('company').then(data => {
      data = _.filter(data, item => {
        return item.status == 1
      });
      this.companyOptions = data;
      let indexCompany = _.findIndex(this.formArray, { control_name: 'company' });
      this.formArray[indexCompany]['options'] = data
    })     
    setTimeout(() => {
      this.form.newForm.patchValue(event.rowData)
      
    }, 100);
  } else if ((event && event.action && event.action.label == 'View PO') ) {
    this.displayPobtn = true;
    this.displayPo1=true 
  
    this.rowData = event.rowData
    
    event.rowData = _.omit(event.rowData)
    for (var key in event.rowData) {
      event.rowData[key] = event.rowData[key] && event.rowData[key].toString();
    }

         
    setTimeout(() => {
      this.form1.newForm.patchValue(event.rowData)

    }, 100);
  }
  } 
    
  

  // if (event && event.action && event.action.label == 'View PO') {
     
  //   this.displayPo1=true
  //   this.rowData = event.rowData
  //   console.log(this.rowData,'rowdatataata')
  //   event.rowData = _.omit(event.rowData)
  //   for (var key in event.rowData) {
  //     event.rowData[key] = event.rowData[key] && event.rowData[key].toString();
  //   }
  //   console.log(event.rowData, "hhhhh");

  //   setTimeout(() => {
  //     this.form.newForm.patchValue(event.rowData)
  //   }, 100);

  // }
        // this.router.navigate([`/po/po-details/` ,event.rowData ]); 
        // console.log(event.rowData,'rowwwwwwdata')


        
  }
    
   
  
         // this.router.navigate([`/po/po-details/` ,event.rowData ]); 
         
         // console.log(event.rowData,'rowwwwwwdata')
 
 
        
   

  
