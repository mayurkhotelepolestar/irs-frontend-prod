import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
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
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';


import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
pdfMake.vfs = pdfFonts.pdfMake.vfs;
import htmlToPdfmake from 'html-to-pdfmake';

@Component({
  selector: 'app-all-request',
  templateUrl: './all-request.component.html',
  styleUrls: ['./all-request.component.scss'],
  providers: [ IndianCurrency ]
})
export class AllRequestComponent implements OnInit {
  @ViewChild('contentpdf') pdfTable: ElementRef;
  exportPdfDataArr:any=[];
  tableColumnArrOrder:any=[];
  tabledataOrder:any=[];
  categoryOptions:any=[];
  userList:any=[];
  apihitting:boolean=false;
  apihitting2:boolean=false;
  apihitting3:boolean=false;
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
      field_width: 'col-md-2'
    },
    {
      label: 'Category',
      placeholder: 'Category',
      control_name: 'category',
      inputType: 'multi-select',
      options: [],
      validations: [],
      field_width: 'col-md-2'
    },
    {
      label: 'Request ID',
      placeholder: 'Request ID',
      control_name: 'orderid',
      inputType: 'input',
      validations: [],
      field_width: 'col-md-4'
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

  exportPdf(){
    this.apihitting3=true;

    this.exportPdfDataArr=[[[{category_id: 1,category_name: "Device",configuration: "<div></div>",header_id: 27,id: 47,level: 1,price: 40000,remark: null,subcategory_id: 1,subcategory_name: "Laptop- Low",unit: 1,value: 40000,vendor: 6,vendor_name: "TATA Communications Ltd."},{category_id: 1,category_name: "Device",configuration: "<div></div>",header_id: 27,id: 47,level: 1,price: 40000,remark: null,subcategory_id: 1,subcategory_name: "Mouse",unit: 1,value: 40000,vendor: 6,vendor_name: "Rising Stationary & Printers"}],[{approvalDate: "2020-10-23 15:58:28",approval_status: 6,approval_status_name: "Approved",approvar_level_id: "5",approvar_level_name: "COST ADMIN 1",approver_id: 28,approver_name: "Vibhor Malik",filepath: "eml.png",header_id: 27,id: 123,iscurrent: 0,remark: "cost1"},{approvalDate: "2020-10-23 15:58:28",approval_status: 6,approval_status_name: "Approved",approvar_level_id: "5",approvar_level_name: "COST ADMIN 2",approver_id: 28,approver_name: "Vibhor Kumar",filepath: "eml.png",header_id: 27,id: 123,iscurrent: 0,remark: "cost2"}],[{bu_id: "28",category_id: 15,category_name: "New Recruit",description: null,filepath: null,finance_level: null,gl_code: null,id: 27,
    level: "1",location_id: 108,location_name: "MyPad Club, TCG-6/6 Vibhuti Khand, Gomti Nagar, Lucknow",orderid: "OD-202010237",project: null,raise_time: "2020-10-23 12:08:41",raised_by: 28,raised_by_name: "Vibhor Malik",remark: "new",
    subcategory: "1,6,5,1,6,5",type: 2,vendor_id: 11}]], [[{category_id: 1,category_name: "Device2",configuration: "<div></div>",header_id: 27,id: 47,level: 1,price: 40000,remark: null,subcategory_id: 1,subcategory_name: "Laptop- Low2",unit: 1,value: 40000,vendor: 6,vendor_name: "TATA Communications Ltd.2"},{category_id: 1,category_name: "Device2",configuration: "<div></div>",header_id: 27,id: 47,level: 1,price: 40000,remark: null,subcategory_id: 1,subcategory_name: "Mouse2",unit: 1,value: 40000,vendor: 6,vendor_name: "Rising Stationary & Printers2"}],[{approvalDate: "2020-10-23 15:58:28",approval_status: 6,approval_status_name: "Approved",approvar_level_id: "5",approvar_level_name: "COST ADMIN 12",approver_id: 28,approver_name: "Vibhor Malik2",filepath: "eml.png",header_id: 27,id: 123,iscurrent: 0,remark: "cost12"},{approvalDate: "2020-10-23 15:58:28",approval_status: 6,approval_status_name: "Approved",approvar_level_id: "5",approvar_level_name: "COST ADMIN 22",approver_id: 28,approver_name: "Vibhor Kumar2",filepath: "eml.png",header_id: 27,id: 123,iscurrent: 0,remark: "cost22"}],[{bu_id: "28",category_id: 15,category_name: "New Recruit2",description: null,filepath: null,finance_level: null,gl_code: null,id: 27,
    level: "1",location_id: 108,location_name: "MyPad Club, TCG-6/6 Vibhuti Khand, Gomti Nagar, Lucknow2",orderid: "OD-2020102372",project: null,raise_time: "2020-10-23 12:08:41",raised_by: 28,raised_by_name: "Vibhor Malik2",remark: "new2",
    subcategory: "1,6,5,1,6,5",type: 2,vendor_id: 11}]], [[{category_id: 1,category_name: "Device2",configuration: "<div></div>",header_id: 27,id: 47,level: 1,price: 40000,remark: null,subcategory_id: 1,subcategory_name: "Laptop- Low2",unit: 1,value: 40000,vendor: 6,vendor_name: "TATA Communications Ltd.2"},{category_id: 1,category_name: "Device2",configuration: "<div></div>",header_id: 27,id: 47,level: 1,price: 40000,remark: null,subcategory_id: 1,subcategory_name: "Mouse2",unit: 1,value: 40000,vendor: 6,vendor_name: "Rising Stationary & Printers2"}],[{approvalDate: "2020-10-23 15:58:28",approval_status: 6,approval_status_name: "Approved",approvar_level_id: "5",approvar_level_name: "COST ADMIN 12",approver_id: 28,approver_name: "Vibhor Malik2",filepath: "eml.png",header_id: 27,id: 123,iscurrent: 0,remark: "cost12"},{approvalDate: "2020-10-23 15:58:28",approval_status: 6,approval_status_name: "Approved",approvar_level_id: "5",approvar_level_name: "COST ADMIN 22",approver_id: 28,approver_name: "Vibhor Kumar2",filepath: "eml.png",header_id: 27,id: 123,iscurrent: 0,remark: "cost22"}],[{bu_id: "28",category_id: 15,category_name: "New Recruit2",description: null,filepath: null,finance_level: null,gl_code: null,id: 27,
    level: "1",location_id: 108,location_name: "MyPad Club, TCG-6/6 Vibhuti Khand, Gomti Nagar, Lucknow2",orderid: "OD-2020102372",project: null,raise_time: "2020-10-23 12:08:41",raised_by: 28,raised_by_name: "Vibhor Malik2",remark: "new2",
    subcategory: "1,6,5,1,6,5",type: 2,vendor_id: 11}]], [[{category_id: 1,category_name: "Device2",configuration: "<div></div>",header_id: 27,id: 47,level: 1,price: 40000,remark: null,subcategory_id: 1,subcategory_name: "Laptop- Low2",unit: 1,value: 40000,vendor: 6,vendor_name: "TATA Communications Ltd.2"},{category_id: 1,category_name: "Device2",configuration: "<div></div>",header_id: 27,id: 47,level: 1,price: 40000,remark: null,subcategory_id: 1,subcategory_name: "Mouse2",unit: 1,value: 40000,vendor: 6,vendor_name: "Rising Stationary & Printers2"}],[{approvalDate: "2020-10-23 15:58:28",approval_status: 6,approval_status_name: "Approved",approvar_level_id: "5",approvar_level_name: "COST ADMIN 12",approver_id: 28,approver_name: "Vibhor Malik2",filepath: "eml.png",header_id: 27,id: 123,iscurrent: 0,remark: "cost12"},{approvalDate: "2020-10-23 15:58:28",approval_status: 6,approval_status_name: "Approved",approvar_level_id: "5",approvar_level_name: "COST ADMIN 22",approver_id: 28,approver_name: "Vibhor Kumar2",filepath: "eml.png",header_id: 27,id: 123,iscurrent: 0,remark: "cost22"}],[{bu_id: "28",category_id: 15,category_name: "New Recruit2",description: null,filepath: null,finance_level: null,gl_code: null,id: 27,
    level: "1",location_id: 108,location_name: "MyPad Club, TCG-6/6 Vibhuti Khand, Gomti Nagar, Lucknow2",orderid: "OD-2020102372",project: null,raise_time: "2020-10-23 12:08:41",raised_by: 28,raised_by_name: "Vibhor Malik2",remark: "new2",
    subcategory: "1,6,5,1,6,5",type: 2,vendor_id: 11}]]];
    
    setTimeout(() => {
      var data = document.getElementById('contentpdf');  

     // data.style.display = "block";
      
      console.log("data iss",data);
      
      
      const pdfTable = this.pdfTable.nativeElement;
      console.log("pdfTable iss",pdfTable);
      console.log("pdfTable.innerHTML iss",pdfTable.innerHTML);
      
      
      //html to pdf format
      var html = htmlToPdfmake(pdfTable.innerHTML);

      console.log("html iss",html);
      
      // const documentDefinition = { content: html,styles:{custometable:
      //   {
      //   'width': '100%'
      // },
      // custometabletb:
      //   {
      //   'width': '100%',
      //   'margin-bottom': '0px'
      // },
      // custometableth:
      //   {
      //     'background': '#007ed6',
      //     'color': '#fff',
      //     'border': '1px solid #54a3da',
      //     'text-align': 'center',
      //     'font-size': '11px',
      //     'padding': '3px 8px',
      //     'position': 'sticky',
      //     'top': 0
      // },
      // custometabletd:
      //   {
      //     'border': '1px solid #d8d3d3',
      //     'font-size': '11px',
      //     'color': '#000 !important',
      //     'text-align': 'center',
      //     'padding': '2px 6px'
      // },
      // } };
      const documentDefinition = { content: html
        //,styles:{
        // 'html-th':{
        //   background: '#007ed6',
        //   color: '#fff',
        //   border: '1px solid #54a3da',
        //   'text-align': 'center',
        //   'font-size': '11px',
        //   padding: '3px 8px',
        //   position: 'sticky',
        //   top: 0
        // }
        // 'html-div':{
        //   width:'100%'
        // },
// 'html-table':{
//           width:'100%'
//         },
      //   table:{
      //     widths: [200, 'auto', 'auto'],
      //   },
      // }
    }
      pdfMake.createPdf(documentDefinition).download();
  


      //  html2canvas(data).then(canvas => {  
         


      //   var imgData = canvas.toDataURL('image/png');
      //   var imgWidth = 208;
      //   var pageHeight = 295;
      //   var imgHeight = canvas.height * imgWidth / canvas.width;
      //   var heightLeft = imgHeight;
  
      //   var doc = new jsPDF('p', 'mm', "a4");
      //   var position = 8;
  
      //   doc.addImage(imgData, 'PNG', 1, position, imgWidth, imgHeight+10);
      //   heightLeft -= pageHeight;
  
      //   while (heightLeft >= 0) {
      //       position = heightLeft - imgHeight;
      //       doc.addPage();
      //       doc.addImage(imgData, 'PNG', 1, position, imgWidth, imgHeight+10);
      //       heightLeft -= pageHeight;
      //   }
      // doc.save("File.pdf");



      //   //  var imgWidth = 208;   
      //   //  var pageHeight = 295;    
      //   //  var imgHeight = canvas.height * imgWidth / canvas.width;  
      //   //  var heightLeft = imgHeight;  
     
      //   //  const contentDataURL = canvas.toDataURL('image/png')  
         
      //   //  let pdf = new jsPDF('p', 'mm', 'a4'); // A4 size page of PDF  
      //   //  var position = 2;  
      //   //  pdf.addImage(contentDataURL, 'PNG', 1, position, imgWidth, imgHeight)  
      //   //  pdf.save('File.pdf'); // Generated PDF  
        
        


      //    data.style.display = "none";
         this.apihitting3=false;
      //  });  

     }, 1000);   
    
    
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
