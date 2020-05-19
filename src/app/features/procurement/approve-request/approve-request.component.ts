import { Component, OnInit } from '@angular/core';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { Router } from '@angular/router';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';
import * as _ from 'underscore';
import * as moment from 'moment';

@Component({
  selector: 'app-approve-request',
  templateUrl: './approve-request.component.html',
  styleUrls: ['./approve-request.component.scss']
})
export class ApproveRequestComponent implements OnInit {
  
  tableColumnArr:any=[];
  tableColumnAllArr:any=[];
  id: number=0; 
  tabIndex:number=0;
  tabledata: any=[];
  tabledataAll:any=[];
  actionOptions=[{ icon: 'far fa-eye', label: 'View Request',color:'rgb(121, 172, 228)'}];

  constructor(private globalService: GlobalService,
    private router: Router,
    private toasterService: ToasterService,
    private sweetAlert:SweetAlertService) {
      this.getTable();
      this.getTableData(0);
      // this.getdata();
     }

  ngOnInit() {
  }

  getdata(){
    this.tabledata=[{"sno":1,"name":"New Device1","type":"Standard","status":"Pending","raisedby":"Yashneet","totalamount":1000,"raiseddate":"2020-04-24 21:04:48","updatedAt":"2020-04-24 21:04:48"},{"sno":2,"name":"New Consumables","type":"Standard","status":"Pending","raisedby":"Yashneet","totalamount":2000,"raiseddate":"2020-04-24 20:54:41","updatedAt":"2020-04-24 20:54:41"},{"sno":3,"name":"New Cartrsnoge1","type":"P1","status":"Pending","raisedby":"Yashneet","totalamount":2000,"raiseddate":"2020-04-24 20:54:29","updatedAt":"2020-04-24 20:54:29"},{"sno":4,"name":"New Recruit","type":"Non Standard","status":"Pending","raisedby":"Yashneet","totalamount":2000,"raiseddate":"2020-04-24 20:51:00","updatedAt":"2020-04-24 20:51:00"},{"sno":5,"name":"New Infra","type":"Non Standard","status":"Pending","raisedby":"Yashneet","totalamount":2000,"raiseddate":"2020-04-24 20:50:42","updatedAt":"2020-04-24 20:50:42"}];
  }

  getTableData(status){
    let obj={status:status};
    return new Promise((resolve,reject)=>{
      this.globalService.getRequest('procurement/getApproverData',obj).subscribe(
      (response:any)=>{    
        if(response && response.sc==1 && response.result && response.result.length){ 
          _.each(response.result,item =>{
            item["typename"]=item.type==1?"Standard":"Non-Standard";
            item.raised_date =item.raised_date && moment(item.raised_date).format("DD-MM-YYYY");
            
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
      let id = window.btoa(event.rowData.header_id);
      let type=window.btoa(event.rowData.type);
      let status=this.tabIndex?window.btoa("1"):window.btoa("0");
      this.router.navigate([`/procurement/approve-request/${id}/${type}/${status}`]);      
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
          label: 'Raised by',
          columnKeyLabel: 'name',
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
          label: 'Category',
          columnKeyLabel: 'categoryname', 
          filterType: 'input',
          filterKey: 'searchcategoryname'        
        },   
        {
          label: 'Raised date',
          columnKeyLabel: 'raised_date',      
        },         
        {
          label: 'Total Amount(Rs.)',
          columnKeyLabel: 'total_amount', 
          filterType: 'input',
          filterKey: 'searchtotal_amount'        
        },           
        {
          label: 'Reason',
          columnKeyLabel: 'raise_reason', 
          filterType: 'input',
          filterKey: 'searchraise_reason'        
        },
        {
          label: 'Status',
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
          label: 'Raised by',
          columnKeyLabel: 'name',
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
          label: 'Category',
          columnKeyLabel: 'categoryname', 
          filterType: 'input',
          filterKey: 'searchcategoryname'        
        }, 
        {
          label: 'Raised date',
          columnKeyLabel: 'raised_date',      
        },         
        {
          label: 'Total Amount(Rs.)',
          columnKeyLabel: 'total_amount', 
          filterType: 'input',
          filterKey: 'searchtotal_amount'        
        },           
        {
          label: 'Reason',
          columnKeyLabel: 'raise_reason', 
          filterType: 'input',
          filterKey: 'searchraise_reason'        
        },
        {
          label: 'Status',
          columnKeyLabel: 'approval_status_name', 
          filterType: 'input',
          filterKey: 'searchapproval_status_name'        
        },  
      ];
    }
    

}
