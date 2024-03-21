import { Component, OnInit, ViewChild } from '@angular/core';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';
import * as _ from 'underscore';
import * as moment from 'moment';
import { IndianCurrency } from 'src/app/shared/pipe/indianCurrency.pipe';
import { AuthService } from 'src/app/core/services/auth/auth.service';
import { Validators } from '@angular/forms';
import { ExcelService } from 'src/app/core/services/excel/excel.service';

@Component({
  selector: 'app-approve-request',
  templateUrl: './approve-request.component.html',
  styleUrls: ['./approve-request.component.scss'],
  providers: [ IndianCurrency ]
})
export class ApproveRequestComponent implements OnInit {
 
  approverRemark:any;
  tableColumnArr:any=[];
  tableColumnAllArr:any=[];
  tableColumnTrackArr:any=[];
  tableColumnArrOrder:any=[];
  tableColumnErpArr:any=[];
  raisedByUserHeader:any=[];
  raisedByUserData:any=[];
  tabledataItems:any=[];
  tableColumnItemsArr:any=[];
  propertyAttachments:any=[];
  itemsDisplay:boolean=false;
  isMultipleSelect: boolean = true;
  id: number=0; 
  approved_id=[];
  tabIndex:number=0;
  
  tabledata: any=[];
  tabledata1: any;
  tabledataAll:any=[];
  tabledataTrack:any=[];
  tabledataOrder:any=[];
  tabledataErp:any=[];
  actionOptions=[{ icon: 'far fa-eye', label: 'View Request',color:'rgb(121, 172, 228)'}];
  actionTrackOptions=[{ icon: 'fa fa-redo', label: 'Resend Email',color:'rgb(232, 157, 162)'},{ icon: 'fas fa-edit', label: 'Update Vendor' ,color:'#72b5b7'}];
  allowedFormats: any[] = ['pdf','jpeg','png','jpg','doc','docx'];
  itemsActionOptions=[{ icon: 'fa fa-times-circle', label: 'Remove Item',color:'#e89da2'}];
  tableOperations = [{ icon: 'fa fa-check-circle', label: 'Bulk Approval' ,showSelection: true}]
  fileDetails:string="Browse/click on plus button for attachment";
  apihitting:boolean=false;
  apihitting2:boolean=false;
  displayapproval:boolean=false;
  displayVendorDialog:boolean=false;
  displaytable:boolean=false;
  apihittingVendor:boolean=false;
  apihittingBulk:boolean=false
  orderTrackHeaderId:any;
  @ViewChild('formEmail') formEmail:any;
  formEmailArr: any[]=[
    {
      label: 'Vendor',
      placeholder: 'Vendor',
      control_name: 'vendor_id',
      inputType: 'multi-select',
      options:[],
      validations: [Validators.required],
      field_width: 'col-md-12'
    }
  ];

  tableColumnExceptionArr:any=[];
  tabledataException:any=[];
  exportExceptionDataArr:any=[];
  tableOptionsException = [{icon: 'fa fa-download', label: 'Export to Excel', showSelection: false}];
  tableOptionsExceptionApihitting = [{icon: 'fas fa-circle-notch fa-spin', label: 'Export to Excel', showSelection: false}];
  apihitting3:boolean=false;
  
  constructor(private globalService: GlobalService,
    private router: Router,private indCur:IndianCurrency,
    private toasterService: ToasterService,
    private sweetAlert:SweetAlertService,public authService: AuthService, private route:ActivatedRoute, private excel: ExcelService) {
      this.getTable();
      this.route.params.subscribe(
        (params:any)=>{          
             if(params && params['status']){
               let approveStatus = +window.atob(params['status']);
               this.tabIndex=approveStatus;  
               if(this.tabIndex==1){
                this.getTableData(1);
               }                     
               else if(this.tabIndex==2){
                this.getErpData();
               }                         
               else if(this.tabIndex==3){
                this.getTableDataOrder();
               }                       
               else if(this.tabIndex==4){
                this.getTableDataTrack();
               }                       
               else if(this.tabIndex==5){
                this.getTableDataException();
               }                                 
             }  
                        
        });
      this.getTableData(0);
      
     }

  ngOnInit() {
  }

  // getdata(){
  //   this.tabledataErp=[{"id":978,"header_id":135,"approver_id":6,"status":1,"seqno":4,"approval_status":7,"orderid":"OD-202052913","approval_status_name":"Pending","approvar_name":"Shubham Sachdeva","approvar_level":"HOD","approvar_level_id":"1","raised_by":6,"raised_date":"2020-06-04 17:30:31","name":"Shubham Sachdeva","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"10"},{"id":900,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"OD-202052913","approval_status_name":"Pending","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Shubham Sachdeva","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"}];

  //   this.raisedByUserHeader=["Order ID","Requested by","Manager","Requested date","Total Items"];

  //   this.raisedByUserData.push("OD-202052913");
  //   this.raisedByUserData.push("Shubham Sachdeva");
  //   this.raisedByUserData.push("Shubham Sachdeva");
  //   this.raisedByUserData.push("25-05-2020");
  //   this.raisedByUserData.push("10");

  //   this.tabledataItems=[{"id":978,"header_id":135,"approver_id":6,"status":1,"seqno":4,"approval_status":7,"orderid":"Stationary","approval_status_name":"Pending","approvar_name":"Shubham Sachdeva","approvar_level":"HOD","approvar_level_id":"1","raised_by":6,"raised_date":"2020-06-04 17:30:31","name":"Pen","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"10"},{"id":900,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"Stationary","approval_status_name":"Pending","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Pencil","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"},{"id":901,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"Stationary","approval_status_name":"Pending","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Ruler","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"},{"id":920,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"Stationary","approval_status_name":"Pending","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Eraser","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"},{"id":940,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"Stationary","approval_status_name":"Pending","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Compass","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"}];

  //   _.each(this.tabledataItems, item => {
  //     item.actionOptions= item.status==1? [{ icon: 'fa fa-times-circle', label: 'Remove Item',color:'#e89da2'}] : [{ icon: 'fa fa-check-circle', label: 'Add Item',color:'#94d3ac' }]
  //   });  
    
  // }

  getErpData(){

    let obj={};
    return new Promise((resolve,reject)=>{
      this.globalService.postRequest('order/getApprovarData',obj).subscribe(
      (response:any)=>{    
        if(response && response.sc==1 && response.result && response.result.length){ 
          _.each(response.result,item =>{
            item.approval_date =item.approval_date && moment(item.approval_date).format("DD-MM-YYYY");
            item.raised_date =item.raised_date && moment(item.raised_date).format("DD-MM-YYYY");       
            
        });  
        this.tabledataErp=response.result;
        }
        else 
        {
          this.tabledataErp = [];
        }
        resolve(this.tabledataErp);
      },
      (error:any)=>{
        reject();
      }
    )
   });
   
  }

  getTableDataOrder(){
    let obj={};
    return new Promise((resolve,reject)=>{
      this.globalService.getRequest('procurement/order-review',obj).subscribe(
      (response:any)=>{    
        if(response && response.sc==1 && response.result && response.result.length){ 
          _.each(response.result,item =>{
            item.header_id=item.id;
            item.approver_id=item.created_by;
            item.approval_status_name=item.status;
            item["typename"]=item.type==1?"Standard":"Non-Standard";
            item.raised_date =item.requested_date && moment(item.requested_date).format("DD-MM-YYYY");
            item.total_amount=item.price && this.indCur.transform(item.price)          
        });  
        
        this.tabledataOrder=response.result;
          
        }
        else 
        {
          this.tabledataOrder = [];
        }
        resolve(this.tabledataOrder);
      },
      (error:any)=>{
        reject();
      }
    )
   });
  }

  getTableData(status){
    let obj={status:status};
    return new Promise((resolve,reject)=>{
      this.globalService.getRequest('procurement/getApproverData',obj).subscribe(
      (response:any)=>{ 
        console.log('mayur testing', response)   
        if(response && response.sc==1 && response.result && response.result.length){ 
          _.each(response.result,item =>{
            item["typename"]=item.type==1?"Standard":"Non-Standard";
            item.raised_date =item.raised_date && moment(item.raised_date).format("DD-MM-YYYY");
            item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY HH:mm:ss");
            item.total_amount=item.total_amount && this.indCur.transform(item.total_amount);
            (item.approvar_level_id ==7 || item.approvar_level_id ==8 || item.approvar_level_id ==9) ? item.isColorYellow = 1 : item.isColorBlocked=0;          
          });  
        if(status)     
          this.tabledataAll=response.result;
        else
          this.tabledata=response.result;

        }
        else 
        {
          this.tabledataAll = [];
          this.tabledata = []
        }
        // resolve();
      },
      (error:any)=>{
        reject();
      }
    )
   });
  }

  getTableDataException(){
    this.exportExceptionDataArr=[];
    return new Promise((resolve,reject)=>{
      this.globalService.postRequest('procurement/get-vendor-history',{}).subscribe(
      (response:any)=>{    
        if(response && response.sc==1 && response.result && response.result.length){ 
          _.each(response.result,item =>{
            item.updatedAt=item.updatedAt && moment(item.updatedAt).format("DD-MMM-YYYY HH:mm:ss");    
            let obj={
              "Order ID":item.order_id,
              "Original Vendor":item.original_vendor_name,
              "Final Vendor":item.final_vendor_name,
              "Updated by":item.updated_name,
              "Updated on":item.updatedAt,
              "Vendor Update Log":item.vendor_remark
            };    
            this.exportExceptionDataArr.push(obj);
        }); 
        this.tabledataException=response.result;
        }
        else 
        {
          this.tabledataException = [];
        }
        resolve(this.tabledataException);
      },
      (error:any)=>{
        reject();
      }
    )
   });
   
  }

  exportExceptionData(){
    this.apihitting3=true;
    setTimeout(() => {
      if(this.exportExceptionDataArr && this.exportExceptionDataArr.length){
        this.excel.exportAsExcelFile(this.exportExceptionDataArr, "File");
      }
      else{
        this.toasterService.showToaster('error','No record found');
      }
      this.apihitting3=false;      
    }, 1000);
    
  }



  getTableDataTrack(){
    return new Promise((resolve,reject)=>{
      this.globalService.getRequest('procurement/approve-request-data',{}).subscribe(
      (response:any)=>{    
        if(response && response.sc==1 && response.result && response.result.length){ 
          _.each(response.result,item =>{
            item["typename"]=item.type==1?"Standard":"Non-Standard";
            item.raised_date =item.raised_date && moment(item.raised_date).format("DD-MM-YYYY");
            item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY HH:mm:ss");
            item.vendor_mail_time=item.vendor_mail_time && moment(item.vendor_mail_time).format("DD-MMM-YYYY HH:mm:ss");            
            item.total_amount=item.total_amount && this.indCur.transform(item.total_amount);          
        }); 
        this.tabledataTrack=response.result;
        }
        else 
        {
          this.tabledataTrack = [];
        }
        resolve(this.tabledataTrack);
      },
      (error:any)=>{
        reject();
      }
    )
   });
  }
  opeartionClick(event) {

    
    this.displayapproval=true;
    

    if (event && event.action == 'Bulk Approval') {
      console.log(event, "eventlike");
      let selected=[];
      for(var j=0;j<event.selectedData.length;j++){

        selected.push(event.selectedData[j].header_id )
  
      }
      let obj = {
        approvar_header_id:(selected)
      }
     
      
      for (var i = 0; i < obj.approvar_header_id.length; i++) {
    
        this.approved_id.push(String(obj.approvar_header_id[i]));
    
      }
      for(var k=0;k<this.approved_id.length ;k++){

        if(this.approved_id[k]!=selected[k]){
          this.approved_id.splice(k,1);
          k--;
        }
      }
      
       }
      
      // let obj = {
      //   fitout_design_approval_id: this.id,
      //   fitout_design_id: (_.pluck(event && event.selection, 'fitout_design_id')) && (_.pluck(event && event.selection, 'fitout_design_id')).toString()
      // }
      // this.sweetAlert.confirm("Are you sure you want to send confirmation for the selected sub-checklist?").then(
      //   (val: any) => {
      //     console.log(val);
      //     console.log(this.tableRef, "thissssssssssssssssssss");
      //     this.tableRefTree.tt.selection = [];
      //     if (val && val.value) {
      //       this.globalService.postRequest('approval-process/send-confirmation', obj).subscribe(
      //         (res: any) => {
      //           if (res && res.sc == 1)
      //             this.tableRefTree.selectedData = []
      //           this.tableRefTree.tt.selection = [];
      //           this.toasterService.show(res.result && res.result['message']);
      //           this.getFmsViewData(this.id)

      //         }
      //       )
      //     }
      //   }
      // )
      //   .catch(err => {
      //     console.log(this.tableRefTree, "thissssssssssssssssssss");
      //     this.tableRefTree.selectedData = []
      //     this.tableRefTree.tt.selection = [];
      //   })


     

  }
  onItemActionClick(event){
    if (event && event.action && event.action.label == 'Remove Item') {
      
      event.rowData.status=0;
      // event.action={ icon: 'fa fa-check-circle', label: 'Add Item',color:'#94d3ac' }
      
      
      _.each(this.tabledataItems, item => {
        // if(item.id==event.rowData.id){
        //   item.status=0;
        // }
        item.actionOptions= item.status==1? [{ icon: 'fa fa-times-circle', label: 'Remove Item',color:'#e89da2'}] : [{ icon: 'fa fa-check-circle', label: 'Add Item',color:'#94d3ac' }]
      });  
      
      console.log("event.rowData remove iss",event);


      console.log("tabledataItems remove iss",this.tabledataItems);
    }
    else if(event && event.action && event.action.label == 'Add Item'){
      event.rowData.status=1;
      // event.action={ icon: 'fa fa-times-circle', label: 'Remove Item',color:'#e89da2'}
      _.each(this.tabledataItems, item => {
        item.actionOptions= item.status==1? [{ icon: 'fa fa-times-circle', label: 'Remove Item',color:'#e89da2'}] : [{ icon: 'fa fa-check-circle', label: 'Add Item',color:'#94d3ac' }]
      });  
      console.log("event.rowData add iss",event);

      console.log("tabledataItems add iss",this.tabledataItems);
      
        
    }
  }
  
  onActionClick(event){    
    if (event && event.action && event.action.label == 'View Request') {
      if(event.rowData && event.rowData.categoryname=="ERP"){
        let id = window.btoa(event.rowData.id);
        let tab=window.btoa(this.tabIndex.toString());
        this.router.navigate([`/other-items/review-items/${id}/${tab}`]); 
      }
      else{
        let id = window.btoa(event.rowData.header_id);
        let type=window.btoa(event.rowData.type);
        let status=this.tabIndex?window.btoa("1"):window.btoa("0");
        let userid=window.btoa(event.rowData.raised_by);
        this.router.navigate([`/procurement/approve-request/${id}/${type}/${status}/${userid}`]);      
      }      
    }
    else if(event && event.action && event.action.label == 'Resend Email'){
      // this.displayVendorDialog=true;
      let headerId=event.rowData && event.rowData.header_id;
      this.orderTrackHeaderId=headerId;
      this.getVendorUsingHeaderId(headerId);
      
    }
    else if(event && event.action && event.action.label == 'Update Vendor'){
      let id = window.btoa(event.rowData.header_id);
      let type=window.btoa(event.rowData.type);
      let status=window.btoa(this.tabIndex.toString());
      let userid=window.btoa(event.rowData.raised_by);
      this.router.navigate([`/procurement/update-vendor/${id}/${type}/${status}/${userid}`]);
    }
  }

  getVendorUsingHeaderId(headerId){
    return new Promise((resolve,reject)=>{
      this.globalService.getRequest('procurement/vendor-on-request',{header_id:headerId}).subscribe(
      (response:any)=>{    
        if(response && response.sc==1 && response.result && response.result.length){ 
          _.each(response.result, item => {
            item.value = item.vendor_id && item.vendor_id.toString();
            item.label = item.vendor_name+" ("+item.subcategory_name+")";
          });
          let options = JSON.parse(JSON.stringify(response.result));
          this.formEmailArr[_.findIndex(this.formEmailArr, { control_name: 'vendor_id' })].options = options;
          this.displayVendorDialog=true;
        }
        else{
          this.displayVendorDialog=false;
          this.toasterService.showToaster('error','No vendors available');
        }
        
        // resolve();
      },
      (error:any)=>{
        reject();
      }
    )
   });
    
  }
  onApproveclick(){
    if(!this.approverRemark){ 
      return this.toasterService.showToaster('error','Please fill  the required fields!')
    }
    let formData = new FormData(); 
    formData.append('remark',this.approverRemark);
    formData.append('header_id', this.approved_id.join());
    
    this.sweetAlert.confirm(`Are you sure you want to approve this request?`).then((value) => {
                
      this.globalService.fileSelected(formData, 'procurement/bulkApprove').then(() => {
        this.toasterService.showToaster('success',`Request submitted successfully.`);
     
        this.apihitting=false;
this.displayapproval=false;
window.location.reload();
this.ngOnInit();
      })  
     

    }).catch((err) => {
      this.apihitting=false;
    });
    console.log(formData , 'formdata')
  }
  onCancelClick1(){
    this.displayapproval =false;
    this.router.navigate([`/procurement/approve-request/`]);
  }
 
  onErpActionClick(event){
    
    if (event && event.action && event.action.label == 'View Request') {      
      // this.itemsDisplay=true;  
      let id = window.btoa(event.rowData.id);
      let tab=window.btoa(this.tabIndex.toString());
      this.router.navigate([`/other-items/approve-items/${id}/${tab}`]); 
    }
  }


  remove(i){   
    if(this.propertyAttachments && this.propertyAttachments.length){
      this.propertyAttachments.splice(i,1); 
      this.propertyAttachments.length?this.fileDetails=this.propertyAttachments.length.toString()+" file(s) selected":this.fileDetails="Click to upload or Drag your files here for attachments.";   
    }
  }

  onSelectFile(event){
    if (event.target.files && event.target.files[0]) {
      _.each(event.target.files, eventList => {
        if (this.allowedFormats.indexOf(eventList.name.split('.')[eventList.name.split('.').length - 1].toLowerCase()) > -1) {
          if (eventList.size > 10485760) {
            return this.toasterService.showToaster('error','file size is too large, allowed maximum size is 10 MB.');
          }
          else {
            console.log("eventList iss", eventList);
            this.propertyAttachments.push(eventList);
            console.log("propertyAttachments iss", this.propertyAttachments);
            this.fileDetails=this.propertyAttachments.length.toString()+" file(s) selected";
          }
        }
        else {
          this.toasterService.showToaster('error',`Invalid file format.The allowed file formats are ${this.allowedFormats.toString()}`);
          eventList.target.files[0] = null;
        }
      });

    }

  }

  onApproveRejectClick(status){
    this.itemsDisplay=false;
    console.log(status, "satyam");
    

  }

  onCancelClick(){
    this.displayVendorDialog=false;
    this.formEmail.isFormInvalid = false;
    this.formEmail && this.formEmail.newForm && this.formEmail.newForm.reset();
  }

  onResendClick(){
    
    if(this.formEmail && this.formEmail.newForm && this.formEmail.newForm.valid){
      this.apihittingVendor = true;
      this.formEmail.isFormInvalid = false;
      let vendorid=this.formEmail.newForm && this.formEmail.newForm.value && this.formEmail.newForm.value.vendor_id && this.formEmail.newForm.value.vendor_id.toString();
      this.globalService.postRequest('procurement/resend-mail',{header_id:this.orderTrackHeaderId,vendor:vendorid}).subscribe(
        (res:any)=>{
          this.apihittingVendor = false;
          if(res && res.sc==1){
            this.toasterService.showToaster('success',"Mail sent successfully");
            this.displayVendorDialog = false;            
            this.getTableDataTrack();
          }
        },
        err=>this.apihittingVendor = false
      )
    }
    else{
      this.formEmail.isFormInvalid = true;
    }
  }

  onClickingCell(event){
    if(event && event.column && event.column.columnKeyLabel == 'orderid'){
      let id = window.btoa(event.rowData.header_id);
      let type=window.btoa(event.rowData.type);
      let status=window.btoa(this.tabIndex.toString());
      let userid=window.btoa(event.rowData.raised_by);
      this.router.navigate([`/procurement/approve-request/${id}/${type}/${status}/${userid}`]);
    }
  }

  getTable() {
    this.tableColumnArr =
      [
        {
          label: 'Order ID',
          columnKeyLabel: 'orderid',
          filterType: 'input',
          filterKey: 'searchorderid'  
        },               
        {
          label: 'Requested by',
          columnKeyLabel: 'name',
          filterType: 'input',
          filterKey: 'searchname'  
        },
        {
          label: 'Company',
          columnKeyLabel: 'company_name',
          filterType: 'input',
          filterKey: 'searchname'  
        },
        {
          label: 'Category',
          columnKeyLabel: 'categoryname', 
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
          label: 'Status',
          columnKeyLabel: 'approval_status_name', 
          filterType: 'input',
          filterKey: 'searchapproval_status_name'        
        }, 
        {
          label: 'Requested date',
          columnKeyLabel: 'raised_date',      
        },   
      ];
    
      this.tableColumnArrOrder =
      [
        {
          label: 'Transaction ID',
          columnKeyLabel: 'orderid',
          filterType: 'input',
          filterKey: 'searchorderid'  
        },               
        {
          label: 'Requested by',
          columnKeyLabel: 'name',
          filterType: 'input',
          filterKey: 'searchname'  
        },
        {
          label: 'Company',
          columnKeyLabel: 'company_name',
          filterType: 'input',
          filterKey: 'searchname'  
        },
        {
          label: 'Request Type',
          columnKeyLabel: 'typename', 
          filterType: 'input',
          filterKey: 'searchtypename'        
        },      
        {
          label: 'Requested Date',
          columnKeyLabel: 'raised_date', 
        },         
        {
          label: 'Total Amount(Rs.)',
          columnKeyLabel: 'total_amount', 
          filterType: 'input',
          filterKey: 'searchtotal_amount'        
        },      
        {
          label: 'Final Status',
          columnKeyLabel: 'approval_status_name', 
          filterType: 'input',
          filterKey: 'searchapproval_status_name'        
        }, 
      ];
    

      this.tableColumnAllArr =
      [
        {
          label: 'Order ID',
          columnKeyLabel: 'orderid',
          filterType: 'input',
          filterKey: 'searchorderid'  
        },               
        {
          label: 'Requested by',
          columnKeyLabel: 'name',
          filterType: 'input',
          filterKey: 'searchname'  
        },
        {
          label: 'Company',
          columnKeyLabel: 'company_name',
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
          label: 'Requested date',
          columnKeyLabel: 'raised_date',      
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
          label: 'Current Status',
          columnKeyLabel: 'approval_status_name', 
          filterType: 'input',
          filterKey: 'searchapproval_status_name'        
        },  
        {
          label: 'Approved date',
          columnKeyLabel: 'updated_at',      
        },     
      ];

      this.tableColumnTrackArr=[     
        {
          label: 'Email Trigger date',
          columnKeyLabel: 'vendor_mail_time',      
        }, 
        {
          label: 'Order ID',
          columnKeyLabel: 'orderid',
          filterType: 'input',
          filterKey: 'searchorderid',
          isClickable: true  
        },               
        {
          label: 'Requested by',
          columnKeyLabel: 'name',
          filterType: 'input',
          filterKey: 'searchname'  
        },
        // {
        //   label: 'Type',
        //   columnKeyLabel: 'typename', 
        //   filterType: 'input',
        //   filterKey: 'searchtypename'        
        // },  
        // {
        //   label: 'Requested date',
        //   columnKeyLabel: 'raised_date',      
        // }, 
        {
          label: 'Company',
          columnKeyLabel: 'company_name',
          filterType: 'input',
          filterKey: 'searchname'  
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
          label: 'Current Status',
          columnKeyLabel: 'approval_status_name', 
          filterType: 'input',
          filterKey: 'searchapproval_status_name'        
        },  
        {
          label: 'Approved date',
          columnKeyLabel: 'updated_at',      
        },     
      ];

      this.tableColumnExceptionArr=[
        {
          label: 'Order ID',
          columnKeyLabel: 'order_id',
          filterType: 'input',
          filterKey: 'searchorder_id'
        },                
        {
          label: 'Original Vendor',
          columnKeyLabel: 'original_vendor_name',
          filterType: 'input',
          filterKey: 'searchoriginal_vendor_name'  
        },             
        {
          label: 'Final Vendor',
          columnKeyLabel: 'final_vendor_name',
          filterType: 'input',
          filterKey: 'searchfinal_vendor_name'  
        },             
        {
          label: 'Updated by',
          columnKeyLabel: 'updated_name',
          filterType: 'input',
          filterKey: 'searchupdated_name'  
        },                 
        {
          label: 'Updated on',
          columnKeyLabel: 'updatedAt'  
        },         
        {
          label: 'Vendor Update Log',
          columnKeyLabel: 'vendor_remark',
          filterType: 'input',
          filterKey: 'searchvendor_remark'  
        },
      ]

      this.tableColumnErpArr =
      [
        {
          label: 'Order ID',
          columnKeyLabel: 'order_id',
          filterType: 'input',
          filterKey: 'searchorder_id'  
        },               
        {
          label: 'Requested by',
          columnKeyLabel: 'employee_name',
          filterType: 'input',
          filterKey: 'searchemployee_name'  
        },
                       
        {
          label: 'Approver',
          columnKeyLabel: 'approvar_name',
          filterType: 'input',
          filterKey: 'searchapprovar_name'  
        },
        {
          label: 'Requested date',
          columnKeyLabel: 'raised_date',      
        },         
        {
          label: 'Approved date',
          columnKeyLabel: 'approval_date',      
        },         
        {
          label: 'Total Items',
          columnKeyLabel: 'total_count', 
          filterType: 'input',
          filterKey: 'searchtotal_count'        
        },  
        {
          label: 'Status',
          columnKeyLabel: 'approval_status_name', 
          filterType: 'input',
          filterKey: 'searchapproval_status_name'        
        },  
      ];
      // this.tableColumnItemsArr=[               
      //   {
      //     label: 'Category',
      //     columnKeyLabel: 'orderid',
      //     filterType: 'input',
      //     filterKey: 'searchorderid'  
      //   },                       
      //   {
      //     label: 'Sub-Category',
      //     columnKeyLabel: 'name',
      //     filterType: 'input',
      //     filterKey: 'searchname'  
      //   },
      // ];
    }
    //  operationTable(event){

    //    this.tableOperations = (event.count>0)?[{ icon: 'fa fa-check-circle', label: ' Send Confirmation' ,showSelection: true }]:[]
    //    console.log(event.count, this.tableOperations, 'event dgy')
    //  }   

}


