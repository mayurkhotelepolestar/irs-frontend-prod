import { Component, OnInit } from '@angular/core';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { Router } from '@angular/router';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';
import * as _ from 'underscore';
import { ExcelService } from 'src/app/core/services/excel/excel.service';

@Component({
  selector: 'app-other-items',
  templateUrl: './other-items.component.html',
  styleUrls: ['./other-items.component.scss']
})
export class OtherItemsComponent implements OnInit {  
  
  tableColumnArr:any=[];
  tableColumnAllArr:any=[];
  tabledataItems:any=[];
  tableColumnItemsArr:any=[];
  id: number=0; 
  tabIndex:number=0;
  tabledata: any=[];
  tabledataAll:any=[];
  propertyAttachments:any=[];
  raisedByUserData:any=[];
  raisedByUserHeader:any=[];

  allowedFormats: any[] = ['xls','xlsx'];
  fileDetails:string="Browse/click on plus button for attachment";
  apihitting:boolean=false;
  itemsDisplay:boolean=false;
  actionOptions=[{ icon: 'far fa-eye', label: 'View Request',color:'rgb(121, 172, 228)'}];


  constructor(private globalService: GlobalService,
    private router: Router,
    private toasterService: ToasterService,
    private sweetAlert:SweetAlertService, private excel: ExcelService) {
      this.getTable();
      // this.getTableData(0);
      this.getdata();
     }

  ngOnInit() {
  }

  getdata(){
    this.tabledataAll=[{"id":978,"header_id":135,"approver_id":6,"status":1,"seqno":4,"approval_status":7,"orderid":"OD-202052913","approval_status_name":"Pending","approvar_name":"Shubham Sachdeva","approvar_level":"HOD","approvar_level_id":"1","raised_by":6,"raised_date":"2020-06-04 17:30:31","name":"Shubham Sachdeva","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"10"},{"id":900,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"OD-202052913","approval_status_name":"Pending","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Shubham Sachdeva","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"}];

    this.raisedByUserHeader=["Order ID","Requested by","Manager","Requested date","Total Items"];

    this.raisedByUserData.push("OD-202052913");
    this.raisedByUserData.push("Shubham Sachdeva");
    this.raisedByUserData.push("Shubham Sachdeva");
    this.raisedByUserData.push("25-05-2020");
    this.raisedByUserData.push("10");

    this.tabledataItems=[{"id":978,"header_id":135,"approver_id":6,"status":1,"seqno":4,"approval_status":7,"orderid":"Stationary","approval_status_name":"Pending","approvar_name":"Shubham Sachdeva","approvar_level":"HOD","approvar_level_id":"1","raised_by":6,"raised_date":"2020-06-04 17:30:31","name":"Pen","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"10"},{"id":900,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"Stationary","approval_status_name":"Pending","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Pencil","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"},{"id":900,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"Stationary","approval_status_name":"Pending","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Ruler","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"},{"id":900,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"Stationary","approval_status_name":"Pending","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Eraser","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"},{"id":900,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"Stationary","approval_status_name":"Pending","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Compass","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"}];

  }

  // getTableData(status){
  //   let obj={status:status};
  //   return new Promise((resolve,reject)=>{
  //     this.globalService.getRequest('procurement/getApproverData',obj).subscribe(
  //     (response:any)=>{    
  //       if(response && response.sc==1 && response.result && response.result.length){ 
  //         _.each(response.result,item =>{
  //           item["typename"]=item.type==1?"Standard":"Non-Standard";
  //           item.raised_date =item.raised_date && moment(item.raised_date).format("DD-MM-YYYY");
  //           item.total_amount=item.total_amount && this.indCur.transform(item.total_amount)          
  //       });  
  //       if(status)     
  //         this.tabledataAll=response.result;
  //       else
  //         this.tabledata=response.result;

  //       }
  //       else 
  //       {
  //         this.tabledataAll = [];
  //         this.tabledata = []
  //       }
  //       resolve();
  //     },
  //     (error:any)=>{
  //       reject();
  //     }
  //   )
  //  });
  // }
  
  onActionClick(event){    
    if (event && event.action && event.action.label == 'View Request') {      
      // this.itemsDisplay=true;  
      let id = window.btoa(event.rowData.id);
      this.router.navigate([`/other-items/view-items/${id}`]); 
    }
  }

  downloadTemplate() {
    // return new Promise((resolve, reject) => {
    //   this.globalService.getRequest('mstprice/_getmall', { reqtype: '_getproperties', projectid: this.selectedMall }).subscribe(
    //     (response: any) => {
    //       if (response && response.state == 1 && response.data && response.data.length) {
    //         let jsonData = JSON.parse(JSON.stringify(response.data));
    //         this.excel.exportAsExcelFile(jsonData, "File");
    //       }
    //       else {
    //         this.toasterService.showToaster("No data available for selected mall", 'error');
    //         return;
    //       }
    //       resolve();
    //     },
    //     (error: any) => {
    //       reject();
    //     }
    //   )
    // });
    let jsonData=[{"employeeid":1,"managerid":2,"category":"stationary","sub-category":"pen"}]
    this.excel.exportAsExcelFile(jsonData, "File");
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

  onFormSubmit(){
    this.propertyAttachments=[];
    this.tabIndex=1;
    return this.toasterService.showToaster('success','File uploaded successfully');
  }

  getTable() {      
      this.tableColumnAllArr =
      [
        {
          label: 'Order ID',
          columnKeyLabel: 'orderid',
          filterType: 'input',
          filterKey: 'searchorderid'  
        },               
        {
          label: 'Employee Name',
          columnKeyLabel: 'name',
          filterType: 'input',
          filterKey: 'searchname'  
        },
                       
        {
          label: 'Manager Name',
          columnKeyLabel: 'name',
          filterType: 'input',
          filterKey: 'searchname'  
        },
        {
          label: 'Requested date',
          columnKeyLabel: 'raised_date',      
        },         
        {
          label: 'Approved date',
          columnKeyLabel: 'raised_date',      
        },         
        {
          label: 'Total Items',
          columnKeyLabel: 'total_amount', 
          filterType: 'input',
          filterKey: 'searchtotal_amount'        
        },  
        {
          label: 'Status',
          columnKeyLabel: 'approval_status_name', 
          filterType: 'input',
          filterKey: 'searchapproval_status_name'        
        },  
      ];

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
      ];
    }
    
}
