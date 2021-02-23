import { Component, OnInit } from '@angular/core';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';
import * as _ from 'underscore';
import { ExcelService } from 'src/app/core/services/excel/excel.service';
import * as moment from 'moment';
import * as FileSaver from 'file-saver';
import * as XLSX from 'xlsx';
const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
const EXCEL_EXTENSION = '.xlsx';
declare var $: any;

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

  tableOptionsReport = [{icon: 'fa fa-download', label: 'Export to Excel', showSelection: false}];
  tableOptionsReportApihitting = [{icon: 'fas fa-circle-notch fa-spin', label: 'Export to Excel', showSelection: false}];

  constructor(private globalService: GlobalService,
    private router: Router,
    private toasterService: ToasterService,
    private sweetAlert:SweetAlertService, private excel: ExcelService,private route:ActivatedRoute) {
      this.getTable();
      this.route.params.subscribe(
        (params:any)=>{
          if(params && params['tab']){
            this.tabIndex = +window.atob(params['tab']);
            this.getTableData();
          }
        });
      // this.getTableData(0);
      // this.getdata();
     }

  ngOnInit() {
  }

  // getdata(){
  //   this.tabledataAll=[{"id":978,"header_id":135,"approver_id":6,"status":1,"seqno":4,"approval_status":7,"orderid":"OD-202052913","approval_status_name":"Pending","approvar_name":"Shubham Sachdeva","approvar_level":"HOD","approvar_level_id":"1","raised_by":6,"raised_date":"2020-06-04 17:30:31","name":"Shubham Sachdeva","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"10"},{"id":900,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"OD-202052913","approval_status_name":"Pending","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Shubham Sachdeva","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"}];

  //   this.raisedByUserHeader=["Order ID","Requested by","Manager","Requested date","Total Items"];

  //   this.raisedByUserData.push("OD-202052913");
  //   this.raisedByUserData.push("Shubham Sachdeva");
  //   this.raisedByUserData.push("Shubham Sachdeva");
  //   this.raisedByUserData.push("25-05-2020");
  //   this.raisedByUserData.push("10");

  //   this.tabledataItems=[{"id":978,"header_id":135,"approver_id":6,"status":1,"seqno":4,"approval_status":7,"orderid":"Stationary","approval_status_name":"Pending","approvar_name":"Shubham Sachdeva","approvar_level":"HOD","approvar_level_id":"1","raised_by":6,"raised_date":"2020-06-04 17:30:31","name":"Pen","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"10"},{"id":900,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"Stationary","approval_status_name":"Pending","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Pencil","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"},{"id":900,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"Stationary","approval_status_name":"Pending","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Ruler","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"},{"id":900,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"Stationary","approval_status_name":"Pending","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Eraser","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"},{"id":900,"header_id":135,"approver_id":6,"status":1,"seqno":2,"approval_status":6,"orderid":"Stationary","approval_status_name":"Pending","approvar_name":"Shubham Sachdeva","approvar_level":"COST ADMIN 2","approvar_level_id":"6","raised_by":6,"raised_date":"2020-05-29 19:29:52","name":"Compass","type":2,"categoryname":"New Recruit","raise_reason":"nnbmnbnmbn","total_amount":"20"}];

  // }

  getTableData(){
    this.propertyAttachments=[];
    let obj={};
    return new Promise((resolve,reject)=>{
      this.globalService.postRequest('order/getorderdata',obj).subscribe(
      (response:any)=>{    
        if(response && response.sc==1 && response.result && response.result.length){ 
          _.each(response.result,item =>{
            item.approval_date =item.approval_date && moment(item.approval_date).format("DD-MM-YYYY HH:mm");
            item.raised_date =item.raised_date && moment(item.raised_date).format("DD-MM-YYYY HH:mm");       
            
        });  
        this.tabledataAll=response.result;
        }
        else 
        {
          this.tabledataAll = [];
        }
        resolve(this.tabledataAll);
      },
      (error:any)=>{
        reject();
      }
    )
   });
  }
  
  onActionClick(event){    
    if (event && event.action && event.action.label == 'View Request') {      
      // this.itemsDisplay=true;  
      let id = window.btoa(event.rowData.id);
      let status="";
      if(event.rowData.approval_status_name=="Pending"){
        status=window.btoa("1");
      }
      else{
        status=window.btoa("0");
      }
      let tab=window.btoa(this.tabIndex.toString());
      this.router.navigate([`/other-items/view-items/${id}/${status}/${tab}`]); 
    }
  }

  apihitting3:boolean=false;
  downloadTemplate() {
    this.apihitting3=true;
    return new Promise((resolve, reject) => {
      this.globalService.getRequest('order/excel-headers', {}).subscribe(
        (response: any) => {
          this.apihitting3=false;
          if (response && response.sc == 1 && response.result && response.result.length) {
            let obj = Object.assign({},...response.result.map(key => ({[key]: ""})));
            let jsonData = JSON.parse(JSON.stringify(obj));            
            let arr=[jsonData]            
            this.excel.exportAsExcelFile(arr, "File");
          }
          else {
            this.toasterService.showToaster('error',"No data available for selected mall");
            return;
          }
          // resolve(response);
        },
        (error: any) => {
          reject();
        }
      )
    });
    // let jsonData=[{"employeeid":1,"managerid":2,"category":"stationary","sub-category":"pen"}]
    // this.excel.exportAsExcelFile(jsonData, "File");
  }


  downloadTemplateTest(){
    let jsonData1=[{"employeeid":1,"managerid":2,"category":"stationary","sub-category":"pen"}];
    let jsonData2=[{"emp":1,"manager":2,"cat":"station","sub-cat":"pen"}];

    const worksheet1: XLSX.WorkSheet = XLSX.utils.json_to_sheet(jsonData1);
    const worksheet2: XLSX.WorkSheet = XLSX.utils.json_to_sheet(jsonData2);
    const workbook: XLSX.WorkBook = { Sheets: { 'sheet1': worksheet1,'sheet2': worksheet2}, SheetNames: ['sheet1','sheet2'] };
    const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    
    this.saveAsExcelFile(excelBuffer, 'file');

  }

  saveAsExcelFile(buffer: any, fileName: string): void {
    const data: Blob = new Blob([buffer], { type: EXCEL_TYPE });
    FileSaver.saveAs(data, fileName + '_export_' + new Date().getTime() + EXCEL_EXTENSION);
  }


  remove(i){   
    if(this.propertyAttachments && this.propertyAttachments.length){
      this.propertyAttachments.splice(i,1); 
      this.propertyAttachments.length?this.fileDetails=this.propertyAttachments.length.toString()+" file(s) selected":this.fileDetails="Click to upload or Drag your files here for attachments.";   
    }
  }

  onSelectFile(event){
    if(this.propertyAttachments && !this.propertyAttachments.length){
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


  }

  onFormSubmit(){
    if(!this.propertyAttachments.length){
      return this.toasterService.showToaster('error','Please upload 1 or more attachments');
    }
      let formData = new FormData();
       
      _.each(this.propertyAttachments, item => {
        formData.append('file', item);
      });
      
      this.sweetAlert.confirm(`Are you sure you want to upload this file?`).then((value) => {
        this.apihitting = true;
        this.globalService.fileSelected(formData, 'order/excel-upload').then((res:any) => { 
          this.apihitting = false;
          if(res && res.sc==1){
            if(res.result && res.result.err){
              this.propertyAttachments=[];
              return this.toasterService.showToaster('error',res.result.err);
            }
            if(res.result && !res.result.length){
              this.toasterService.showToaster('success','File uploaded successfully');
              this.propertyAttachments=[];
              this.getTableData();
              this.tabIndex=1;
            }
            else if(res.result && res.result && res.result.length){
              let jsonData=res.result && res.result;              
              this.excel.exportAsExcelFile(jsonData, "Error");
              this.propertyAttachments=[];
              this.toasterService.displayToaster('error','Please upload file with correct data, check error file for more info',true);
            }
          }
          else{
            this.toasterService.showToaster('error','Please upload file with correct data');
            this.propertyAttachments=[];
          }
        }).catch((err) => {
          this.apihitting = false;
          this.toasterService.showToaster('error','Please upload file with correct data');
          this.propertyAttachments=[];

        });

      }).catch((value) => {
        this.apihitting = false;
      });
  }

  apihitting4:boolean=false;
  exportReportData(){
    this.apihitting4=true;
    return new Promise((resolve,reject)=>{
      this.globalService.getRequest('order/order-report',{}).subscribe(
      (response:any)=>{  
        this.apihitting4=false;  
        if(response && response.sc==1 && response.result && response.result.length){
          // this.excel.exportAsExcelFile(response.result, "File");
          let ws = XLSX.utils.json_to_sheet(response.result);
          $.each(ws, function(cell, item) {
            if (item.v && item.v.toString() && item.v.toString().includes('http')){
              ws[cell] = {f: '=HYPERLINK("' + item.v.toString() + '","' + item.v.toString() + '")'};
            }
          });
          let wb = XLSX.utils.book_new();
          XLSX.utils.book_append_sheet(wb, ws, "sheet");
          XLSX.writeFile(wb, 'File_export_' + new Date().getTime() + '.xlsx');
        }
        else{
          this.toasterService.showToaster('error','No record found');
        }
        
        // resolve();
      },
      (error:any)=>{
        reject();
      }
    )
   });

  }

  getTable() {      
      this.tableColumnAllArr =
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
    
}
