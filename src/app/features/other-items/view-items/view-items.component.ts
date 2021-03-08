import { Component, OnInit } from '@angular/core';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth/auth.service';
import * as _ from 'underscore';
import * as moment from 'moment';
import { DomSanitizer } from '@angular/platform-browser';
import { environment } from 'src/environments/environment';

import * as FileSaver from 'file-saver';
import * as XLSX from 'xlsx';
const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
const EXCEL_EXTENSION = '.xlsx';


@Component({
  selector: 'app-view-items',
  templateUrl: './view-items.component.html',
  styleUrls: ['./view-items.component.scss']
})
export class ViewItemsComponent implements OnInit {

  id:number=0;
  ispending:number=0;
  url:any;
  approverRemark:any;
  stationaryReasonOfRequest:any;
  viewItems:boolean=false;
  approveItems:boolean=false;
  raisedByUserHeader: any=[];
  raisedByUserData: any=[];
  tabledataItems:any=[];
  tableColumnItemsArr:any=[];
  tableColumnItemsStatusArr:any=[];
  propertyAttachments:any=[];
  allowedFormats: any[] = ['pdf','jpeg','png','jpg','doc','docx','xls','xlsx','eml','zip'];
  itemsActionOptions=[{ icon: 'fa fa-times-circle', label: 'Reject',color:'#e89da2'}];
  fileDetails:string="Browse/click on plus button for attachment";
  apihitting:boolean=false;
  apihitting2:boolean=false;
  apihitting3:boolean=false;
  reasonRequired:boolean=false;
  reviewItems:boolean=false;
  stationaryApprovedAttachments:any=[];
  attachmentFilesStationary:any=[];
  attachmentStationaryDisplay:boolean=false;
  carouselOptions = {
    margin: 25,
    nav: true,
    navText: ["<div class='nav-btn prev-slide'></div>", "<div class='nav-btn next-slide'></div>"],
    responsiveClass: true,
    responsive: {
      0: {
        items: 1,
        nav: true
      },
      600: {
        items: 1,
        nav: true
      },
      1000: {
        items: 1,
        nav: true,
        loop: false
      },
      1500: {
        items: 1,
        nav: true,
        loop: false
      }
    },
    startPosition: 0
  }
  currentTabindex:any;

  constructor(private globalService:GlobalService,private toasterService:ToasterService,private sweetAlert:SweetAlertService,private ngxService: NgxUiLoaderService, private router: Router,private route:ActivatedRoute,public authInfo: AuthService, protected sanitizer: DomSanitizer) {   

    this.ngxService.start();

    this.route.params.subscribe(
      (params:any)=>{
        if(params && params['id'])
           this.id = +window.atob(params['id']);

           if(params && params['status'])
           this.ispending = +window.atob(params['status']);

           if(params && params['tab'])
           this.currentTabindex = +window.atob(params['tab']);
      });

      this.route.url.subscribe((url: any)=>{
        this.url = url && url[0].path;
                
        if(url && url[0].path == "view-items")
        {
          this.viewItems=true;          
        }
        else if(url && url[0].path == "review-items")
        {
          this.reviewItems=true;
          this.viewItems=true;          
        }
        else if(url && url[0].path == "approve-items")
        {
          this.approveItems=true;
        }   
            
      });		

      this.getTable();
      // this.getdata();
      this.getTableData();

   }

  ngOnInit(): void {
  }

  getdata(){

    // this.raisedByUserHeader=["Order ID","Requested by","Manager","Requested date","Total Items"];

    // this.raisedByUserData.push("OD-202052913");
    // this.raisedByUserData.push("Shubham Sachdeva");
    // this.raisedByUserData.push("Shubham Sachdeva");
    // this.raisedByUserData.push("25-05-2020");
    // this.raisedByUserData.push("10");

    // this.tabledataItems=[{"id":978,"header_id":135,"approver_id":6,"status":1,"seqno":4,"approval_status":7,"orderid":"Stationary","approval_status_name":"Approved","approvar_name":"Shubham Sachdeva","approvar_level":"HOD","approvar_level_id":"1","raised_by":6,"raised_date":"2020-06-04 17:30:31","name":"Pen","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"10"},{"id":900,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"Stationary","approval_status_name":"Approved","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Pencil","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"},{"id":900,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"Stationary","approval_status_name":"Approved","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Ruler","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"},{"id":900,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"Stationary","approval_status_name":"Approved","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Eraser","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"},{"id":900,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"Stationary","approval_status_name":"Approved","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Compass","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"}];

    // _.each(this.tabledataItems, item => {
    //   item.actionOptions= item.status==1? [{ icon: 'fa fa-times-circle', label: 'Reject',color:'#e89da2'}] : [{ icon: 'fa fa-check-circle', label: 'Approve',color:'#94d3ac' }]
    // });

  }

  approvalDataItemsArr:any=[];
  getTableData(){
    this.approvalDataItemsArr=[]
    this.userOuRoleArr=[];
    this.userOuProjectArr=[];
    let obj={id:this.id};
    return new Promise((resolve,reject)=>{
      this.globalService.postRequest('order/ApprovarDatabyId',obj).subscribe(
      (response:any)=>{ 
        this.raisedByUserHeader=["Order ID","Requested by","Approver","Requested date"];
        if(response && response.sc==1 && response.result && response.result[0].length  && response.result[1].length){
          
          if(response.result[2] && response.result[2].length){
            _.each(response.result[2],item =>{
              let userOuProjectObj={
                Emp:item.username,
                OU:item.category_name,
                Project:item.project,
                "FB-ID":item.fb_id
              }            
              this.userOuProjectArr.push(userOuProjectObj);
            });
          }

          _.each(response.result[0],item =>{  
            let userOuRoleObj={
              Emp:item.username,
              "Ramco ID":item.ramco_id,
              OU:item.category_name,
              Role:item.subcategory_name
            }            
            this.userOuRoleArr.push(userOuRoleObj);

            item.approval_status_name=item.status==1?"Approved":"Rejected";
            if(this.approveItems){
              item.actionOptions= item.status==1? [{ icon: 'fa fa-times-circle', label: 'Reject',color:'#e89da2'}] : [{ icon: 'fa fa-check-circle', label: 'Approve',color:'#94d3ac' }];
              if(item.status==1){
                item.isStatusActive=1;  
              }
              else{
                item.isStatusDeactive=1;
              }
            }
        });  
        this.tabledataItems=response.result[0];
        _.each(response.result[0],item=>{
          let obj={};
          obj["id"]=item.id;
          obj["status"]=item.status;
          this.approvalDataItemsArr.push(obj)
        });
        this.raisedByUserData.push(response.result[1] && response.result[1][0] && response.result[1][0].order_id);
        this.raisedByUserData.push(response.result[1] && response.result[1][0] && response.result[1][0].employee_name);
        this.raisedByUserData.push(response.result[1] && response.result[1][0] && response.result[1][0].approvar_name);
        let req_date=response.result[1] && response.result[1][0] && response.result[1][0].created_at && moment(response.result[1][0].created_at).format("DD-MM-YYYY HH:mm");  
        this.raisedByUserData.push(req_date);

        if(this.viewItems){  
          
          if(this.ispending){
            _.each(this.tabledataItems,item=>{
              item.approval_status_name="Pending";
            });
          }

if(response.result[1].length){

  this.stationaryReasonOfRequest=response.result[1] && response.result[1][0] && response.result[1][0].approvar_remark;
  this.stationaryApprovedAttachments=[];
  this.attachmentFilesStationary=[];

  let filepaths="";
  if(response.result[1] && response.result[1][0] && response.result[1][0].filepath){
    filepaths=response.result[1][0].filepath
                     
  }
 
  

let attachments=filepaths && filepaths.split(',');

if(attachments && attachments.length){

this.stationaryApprovedAttachments = _.map(attachments, image => {
let type = (image.split('.')[image.split('.').length - 1]).toLowerCase();
return this.sanitizer.bypassSecurityTrustResourceUrl((type != 'doc' && type != 'docx') ? environment.apiUrl + image : ('https://view.officeapps.live.com/op/embed.aspx?src=' + environment.apiUrl + image))
}); 


_.each(attachments,image=>{
let obj={};
let type=(image.split('.')[image.split('.').length - 1]).toLowerCase();
obj["type"]=type;
obj["name"]=image;
obj["blob"]=this.sanitizer.bypassSecurityTrustResourceUrl((type != 'doc' && type != 'docx') ? environment.apiUrl + image : ('https://view.officeapps.live.com/op/embed.aspx?src=' + environment.apiUrl + image));
this.attachmentFilesStationary.push(obj);
});

}

}
        }

        }
        else 
        {
          this.tabledataItems = [];
          this.raisedByUserData=[];
          this.approvalDataItemsArr=[];
        }
        resolve(this.tabledataItems);
      },
      (error:any)=>{
        reject();
      }
    )
   });
  }

  downloadFile(file){
    if(file)
    {
      this.globalService.downloadFile(file);
    }  
   }
   
   
showImageStationaryCarousel(imageArray, index) {
  this.stationaryApprovedAttachments = _.pluck(imageArray, 'blob');
  this.carouselOptions.startPosition = index;
  this.attachmentStationaryDisplay = true;
}

  onCancelClick(){
    if(this.reviewItems){
      let status=window.btoa(this.currentTabindex.toString());
      this.router.navigate([`/procurement/approve-request/${status}`]);
    }
    else{
      let tab=window.btoa(this.currentTabindex.toString());
      this.router.navigate([`/other-items/reports/${tab}`]);
    }
  }

  onItemActionClick(event){
    if (event && event.action && event.action.label == 'Reject') {
      
      event.rowData.status=0;
      event.rowData.approval_status_name="Rejected";
      event.rowData.isStatusActive=0; 
      event.rowData.isStatusDeactive=1;

      let rowIndex=_.findIndex(this.approvalDataItemsArr,{id:event.rowData.id});
      if(rowIndex>-1){
        this.approvalDataItemsArr[rowIndex].status=0;
      }
      
      _.each(this.tabledataItems, item => {
        // if(item.id==event.rowData.id){
        //   item.status=0;
        // }
        // item.isStatusDeactive=1
        item.actionOptions= item.status==1? [{ icon: 'fa fa-times-circle', label: 'Reject',color:'#e89da2'}] : [{ icon: 'fa fa-check-circle', label: 'Approve',color:'#94d3ac' }]
      });  
      
    }
    else if(event && event.action && event.action.label == 'Approve'){
      event.rowData.status=1;
      event.rowData.approval_status_name="Approved";
      event.rowData.isStatusActive=1; 
      event.rowData.isStatusDeactive=0;


      let rowIndex=_.findIndex(this.approvalDataItemsArr,{id:event.rowData.id});
      if(rowIndex>-1){
        this.approvalDataItemsArr[rowIndex].status=1;
      }
      
      _.each(this.tabledataItems, item => {
        item.actionOptions= item.status==1? [{ icon: 'fa fa-times-circle', label: 'Reject',color:'#e89da2'}] : [{ icon: 'fa fa-check-circle', label: 'Approve',color:'#94d3ac' }]
      });  
           
        
    }
  }
  
  remove(i){   
    if(this.propertyAttachments && this.propertyAttachments.length){
      this.propertyAttachments.splice(i,1); 
      this.propertyAttachments.length?this.fileDetails=this.propertyAttachments.length.toString()+" file(s) selected":this.fileDetails="Click to upload or Drag your files here for attachments.";   
    }
  }

  onSelectFile(event){
    this.propertyAttachments=[];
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

  onApproveRejectClick(statusId){      
      this.reasonRequired=false; 
    if(!this.approverRemark){
      this.reasonRequired=true; 
      return this.toasterService.showToaster('error','Please fill all the required fields!')
    }
    // if(!this.propertyAttachments.length){
    //   return this.toasterService.showToaster('error','Please choose atleast 1 item');
    // }  
    
      let formData = new FormData();           
      formData.append('data',JSON.stringify(this.approvalDataItemsArr));
      formData.append('id',this.id.toString());
      formData.append('approval_status',statusId);
      formData.append('remark',this.approverRemark);
      _.each(this.propertyAttachments, item => {
        formData.append('file', item);
      });
      
      this.sweetAlert.confirm(`Are you sure you want to ${statusId==1?" submit ":" reject "} this request?`).then((value) => {
                
        if(statusId==1){
          this.apihitting = true;
        }
        else{
          this.apihitting2 = true;
        }        
        this.globalService.fileSelected(formData, 'order/approve-data').then(() => { 
          this.apihitting = false;
              this.apihitting2 = false;  
                this.toasterService.showToaster('success',`Request ${statusId==1?" submitted ":" rejected "} successfully.`);
                let status=window.btoa(this.currentTabindex.toString());
                this.router.navigate([`/procurement/approve-request/${status}`]);
        }).catch((err) => {
          this.apihitting = false;
          console.log('err123', err);
        });

      }).catch((value) => {
        this.apihitting = false;
      });
  }

  userOuRoleArr:any=[];
  userOuProjectArr:any=[];
  exportDataToExcel(){
    //let jsonData1=[{"employeeid":1,"managerid":2,"category":"stationary","sub-category":"pen"}];
    //let jsonData2=[{"emp":1,"manager":2,"cat":"station","sub-cat":"pen"}];
    if(this.userOuRoleArr && this.userOuRoleArr.length){
      this.apihitting3=true;
      const worksheet1: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.userOuRoleArr);
      const worksheet2: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.userOuProjectArr);
      const workbook: XLSX.WorkBook = { Sheets: { 'sheet': worksheet1,'sheet2': worksheet2}, SheetNames: ['sheet','sheet2'] };
      const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });      
      this.saveAsExcelFile(excelBuffer, 'file');
      setTimeout(() => {        
        this.apihitting3=false;
      }, 100);
    }
    else{
      return this.toasterService.showToaster('error','No record found!');
    }

  }

  saveAsExcelFile(buffer: any, fileName: string): void {
    const data: Blob = new Blob([buffer], { type: EXCEL_TYPE });
    FileSaver.saveAs(data, fileName + '_export_' + new Date().getTime() + EXCEL_EXTENSION);
  }

  getTable(){
    this.tableColumnItemsArr=[  
      {
        label: 'Status',
        columnKeyLabel: 'approval_status_name',
        filterType: 'multi-select',         
        isButton:true,
        columnKeyId:'approval_status_name',
        filterKey: 'searchapproval_status_name',
        dropdownArr: [{ value: "Approved", label: 'Approved' }, { value: "Rejected", label: 'Rejected' }]
         
      },             
      {
        label: 'OU',
        columnKeyLabel: 'category_name',
        filterType: 'input',
        filterKey: 'searchcategory_name'  
      },                       
      {
        label: 'Role',
        columnKeyLabel: 'subcategory_name',
        filterType: 'input',
        filterKey: 'searchsubcategory_name'  
      }, 
    ];
    this.tableColumnItemsStatusArr=[               
      {
        label: 'OU',
        columnKeyLabel: 'category_name',
        filterType: 'input',
        filterKey: 'searchcategory_name'  
      },                       
      {
        label: 'Role',
        columnKeyLabel: 'subcategory_name',
        filterType: 'input',
        filterKey: 'searchsubcategory_name'  
      },                       
      {
        label: 'Supervisor Input',
        columnKeyLabel: 'approval_status_name',
        filterType: 'multi-select',
        columnKeyId:'approval_status_name',
        filterKey: 'searchapproval_status_name',
        dropdownArr: [{ value: "Approved", label: 'Approved' }, { value: "Rejected", label: 'Rejected' }]
         
      },
    ];
  }

}
