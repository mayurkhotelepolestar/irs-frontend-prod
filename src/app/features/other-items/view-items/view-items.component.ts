import { Component, OnInit } from '@angular/core';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth/auth.service';
import * as _ from 'underscore';
import * as moment from 'moment';

@Component({
  selector: 'app-view-items',
  templateUrl: './view-items.component.html',
  styleUrls: ['./view-items.component.scss']
})
export class ViewItemsComponent implements OnInit {

  id:number=0;
  url:any;
  approverRemark:any;
  viewItems:boolean=false;
  approveItems:boolean=false;
  raisedByUserHeader: any=[];
  raisedByUserData: any=[];
  tabledataItems:any=[];
  tableColumnItemsArr:any=[];
  tableColumnItemsStatusArr:any=[];
  propertyAttachments:any=[];
  allowedFormats: any[] = ['pdf','jpeg','png','jpg','doc','docx'];
  itemsActionOptions=[{ icon: 'fa fa-times-circle', label: 'Remove Item',color:'#e89da2'}];
  fileDetails:string="Browse/click on plus button for attachment";
  apihitting:boolean=false;
  apihitting2:boolean=false;

  constructor(private globalService:GlobalService,private toasterService:ToasterService,private sweetAlert:SweetAlertService,private ngxService: NgxUiLoaderService, private router: Router,private route:ActivatedRoute,public authInfo: AuthService) {   

    this.ngxService.start();

    this.route.params.subscribe(
      (params:any)=>{
        if(params && params['id'])
           this.id = +window.atob(params['id']);
      });

      this.route.url.subscribe((url: any)=>{
        this.url = url && url[0].path;
                
        if(url && url[0].path == "view-items")
        {
          this.viewItems=true;
        }
        else if(url && url[0].path == "approve-items")
        {
          this.approveItems=true;
        }   
            
      });		

      this.getTable();
      this.getdata();

   }

  ngOnInit(): void {
  }

  getdata(){

    this.raisedByUserHeader=["Order ID","Requested by","Manager","Requested date","Total Items"];

    this.raisedByUserData.push("OD-202052913");
    this.raisedByUserData.push("Shubham Sachdeva");
    this.raisedByUserData.push("Shubham Sachdeva");
    this.raisedByUserData.push("25-05-2020");
    this.raisedByUserData.push("10");

    this.tabledataItems=[{"id":978,"header_id":135,"approver_id":6,"status":1,"seqno":4,"approval_status":7,"orderid":"Stationary","approval_status_name":"Approved","approvar_name":"Shubham Sachdeva","approvar_level":"HOD","approvar_level_id":"1","raised_by":6,"raised_date":"2020-06-04 17:30:31","name":"Pen","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"10"},{"id":900,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"Stationary","approval_status_name":"Approved","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Pencil","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"},{"id":900,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"Stationary","approval_status_name":"Approved","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Ruler","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"},{"id":900,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"Stationary","approval_status_name":"Approved","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Eraser","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"},{"id":900,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"Stationary","approval_status_name":"Approved","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Compass","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"}];

    _.each(this.tabledataItems, item => {
      item.actionOptions= item.status==1? [{ icon: 'fa fa-times-circle', label: 'Remove Item',color:'#e89da2'}] : [{ icon: 'fa fa-check-circle', label: 'Add Item',color:'#94d3ac' }]
    });

  }

  onCancelClick(){
    this.router.navigate([`/other-items`]);
  }

  onItemActionClick(event){
    if (event && event.action && event.action.label == 'Remove Item') {
      
      event.rowData.status=0;
      event.rowData.approval_status_name="Rejected";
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
      event.rowData.approval_status_name="Approved";
      // event.action={ icon: 'fa fa-times-circle', label: 'Remove Item',color:'#e89da2'}
      _.each(this.tabledataItems, item => {
        item.actionOptions= item.status==1? [{ icon: 'fa fa-times-circle', label: 'Remove Item',color:'#e89da2'}] : [{ icon: 'fa fa-check-circle', label: 'Add Item',color:'#94d3ac' }]
      });  
      console.log("event.rowData add iss",event);

      console.log("tabledataItems add iss",this.tabledataItems);
      
        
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
    this.router.navigate([`/procurement/approve-request`]);
  }

  getTable(){
    this.tableColumnItemsArr=[               
      {
        label: 'Category',
        columnKeyLabel: 'orderid',
        filterType: 'input',
        filterKey: 'searchorderid'  
      },                       
      {
        label: 'Sub-Category',
        columnKeyLabel: 'name',
        filterType: 'input',
        filterKey: 'searchname'  
      },                       
      {
        label: 'Current Status',
        columnKeyLabel: 'approval_status_name',
        filterType: 'multi-select',
        columnKeyId:'approval_status_name',
        filterKey: 'searchapproval_status_name',
        dropdownArr: [{ value: "Approved", label: 'Approved' }, { value: "Rejected", label: 'Rejected' }]
         
      },
    ];
    this.tableColumnItemsStatusArr=[               
      {
        label: 'Category',
        columnKeyLabel: 'orderid',
        filterType: 'input',
        filterKey: 'searchorderid'  
      },                       
      {
        label: 'Sub-Category',
        columnKeyLabel: 'name',
        filterType: 'input',
        filterKey: 'searchname'  
      },                       
      {
        label: 'Current Status',
        columnKeyLabel: 'approval_status_name',
        filterType: 'multi-select',
        columnKeyId:'approval_status_name',
        filterKey: 'searchapproval_status_name',
        dropdownArr: [{ value: "Approved", label: 'Approved' }, { value: "Rejected", label: 'Rejected' }]
         
      },
    ];
  }

}
