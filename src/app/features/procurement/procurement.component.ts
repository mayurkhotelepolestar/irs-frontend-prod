import { Component, OnInit } from '@angular/core';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';
import { Router } from '@angular/router';
import * as _ from 'underscore';
import * as moment from 'moment';
import { IndianCurrency } from 'src/app/shared/pipe/indianCurrency.pipe';
import { S_IFREG } from 'constants';

@Component({
  selector: 'app-procurement',
  templateUrl: './procurement.component.html',
  styleUrls: ['./procurement.component.scss'],
  providers: [ IndianCurrency ]
})
export class ProcurementComponent implements OnInit {
  procurementTypeArr:any=[];
  procurementTypeAllArr:any=[];
  deliveredArr:any=[];
  id: number=0; 
  tabIndex:number=0;
  tabledata: any;
  tabledataAll:any;
  deliverydataAll:any;
  tableOptions = [{icon: 'fas fa-plus-circle', label: 'Raise A New Request', showSelection: false}];
  actionOptions=[{ icon: 'far fa-eye', label: 'View Request',color:'rgb(121, 172, 228)'}];

  constructor(private globalService: GlobalService,
    private router: Router,private indCur:IndianCurrency,
    private toasterService: ToasterService,
    private sweetAlert:SweetAlertService) {
      this.getTable();
      this.getTableData(0);
     }

  ngOnInit() {
  }
  
  getTableData(status){
    let obj={status:status};
    return new Promise((resolve,reject)=>{
      this.globalService.getRequest('procurement/getRaiseData',obj).subscribe(
      (response:any)=>{    
        if(response && response.sc==1 && response.result && response.result.length){ 
          _.each(response.result,item =>{
            item["typename"]=item.type==1?"Standard":"Non-Standard";
            item.created_at =item.created_at && moment(item.created_at).format("DD-MM-YYYY");
            if(item.approval_status && item.approval_status.includes("Approved")){
              item.isStatusActive=1;     
              item.isapproval_status="Approved"; 
              item.approval_status="Approved";
            }    
            else if(item.approval_status && item.approval_status.includes("Rejected")){
              item.isStatusDeactive=1;
              item.isapproval_status="Rejected";
              item.approval_status="Rejected";
            }
            if (item.delivery_status==1 && status==2 && !( item.confirmed_item == item.total_item) )  {
              item.delivery_status="Partial Delivered"
              item.isStatusPartial=1
              console.log('partial' , item.delivery_status)
            }
            else if (item.delivery_status == 2 &&  status ==2 && !( item.confirmed_item == item.total_item)) {
              item.delivery_status="Delivered"
              item.isStatusActive=1
            }
            else if ( item.confirmed_item == item.total_item) {
              item.delivery_status="Confirmed"
              item.isStatusActive=1
            }              
            console.log(response.result, 'delivery')
            
         
            if(!status){
              item.actionOptions= item.isedit==1? [{ icon: 'far fa-eye', label: 'View Request',color:'rgb(121, 172, 228)'}, { icon: 'fas fa-edit', label: 'Edit Request' ,color:'#72b5b7'}] : item.isselfpending==1?[{ icon: 'far fa-eye', label: 'View Request',color:'rgb(121, 172, 228)'}, { icon: 'far fa-thumbs-up', label: 'Approve/Reject' ,color:'rgb(146, 210, 148)'}]:[{ icon: 'far fa-eye', label: 'View Request',color:'rgb(121, 172, 228)'}];
            }
            // } else if (status==2){
            // //  this.actionOptions = [{ icon: 'far fa-eye', label: 'Delivery',color:'rgb(121, 172, 228)'}]
            // }

           if (status==2){
            item.actionOptions=(item.delivery_status=='Delivered' || item.delivery_status=='Partial Delivered')? [{ icon: 'fas fa-edit', label: 'Confirm',color:'rgb(121, 172, 228)'}] : [{ icon: 'far fa-eye', label: 'View',color:'rgb(121, 172, 228)'}]
           }
            item.total_amount=item.total_amount && this.indCur.transform(item.total_amount)  ;
            // item["delivery_status"]=item.delivery_status==0?"Pending" : (item.delivery_status==1 ? "Partial Delivered" : (item.delivery_status==2 ? "Delivered" : ""));        
           console.log(status, item.delivery_status, 'status')
        });                     
        if(status)     
          this.tabledataAll=response.result;
        else if (status==2){
          this.deliverydataAll=response.result;
        }
          this.tabledata=response.result;
          
        }
        else{
          this.tabledata = [];
          this.tabledataAll = []
        }
        resolve();
      },
      (error:any)=>{
        reject();
      }
    )
   });
  }

  raiseProcurementRequest(){
    this.router.navigate([`/procurement/raise-request`]);
  }  

  onActionClick(event){    
    if (event && event.action && event.action.label == 'View Request') {
      let id = window.btoa(event.rowData.id);
      let type=window.btoa(event.rowData.type);
      this.router.navigate([`/procurement/view-request/${id}/${type}`]);      
    }
    else if(event && event.action && event.action.label == 'Edit Request'){
      let id = window.btoa(event.rowData.id);
      let type=window.btoa(event.rowData.type);
      this.router.navigate([`/procurement/edit-request/${id}/${type}`]);  
    }
    else if(event && event.action && event.action.label == 'Confirm'){
      let id = window.btoa(event.rowData.id);
      let type=window.btoa(event.rowData.type);
      this.router.navigate([`/procurement/delivery/${id}/${type}`]);  
    }
    else if(event && event.action && event.action.label == 'View'){
      let id = window.btoa(event.rowData.id);
      let type=window.btoa(event.rowData.type);
      this.router.navigate([`/procurement/userdelivery/${id}/${type}`]);  
    }
    else if(event && event.action && event.action.label == 'Approve/Reject'){
      let id = window.btoa(event.rowData.id);
      let type=window.btoa(event.rowData.type);
      this.router.navigate([`/procurement/user-approval/${id}/${type}`]);
    }
  }
  
  getTable() {
    this.procurementTypeArr =
      [        
        {
          label: 'Order ID',
          columnKeyLabel: 'orderid',
          filterType: 'input',
          filterKey: 'searchorderid'  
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
          label: 'Requested on',
          columnKeyLabel: 'created_at',      
        },         
        {
          label: 'Total Amount (Rs.)',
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
          columnKeyLabel: 'approval_status',   
          filterType: 'input',
          filterKey: 'searchapproval_status' 
        },  
      ];

      this.procurementTypeAllArr =
      [  
        {
          label: 'Order ID',
          columnKeyLabel: 'orderid',
          filterType: 'input',
          filterKey: 'searchorderid'  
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
          label: 'Requested on',
          columnKeyLabel: 'created_at',      
        },         
        {
          label: 'Total Amount (Rs.)',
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
          columnKeyLabel: 'approval_status',   
          isButton:true,
          filterType: 'multi-select',
          columnKeyId:'isapproval_status',
          filterKey: 'searchisapproval_status',
          dropdownArr: [{ value: "Approved", label: 'Approved' }, { value: "Rejected", label: 'Rejected' }]
         
        },  
      ];

      this.deliveredArr =
      [  
        {
          label: 'Order ID',
          columnKeyLabel: 'orderid',
          filterType: 'input',
          filterKey: 'searchorderid'  
        },
        {
          label: 'Category',
          columnKeyLabel: 'categoryname', 
          filterType: 'input',
          filterKey: 'searchtypename'        
        },   
       
        {
          label: 'Total Amount (Rs.)',
          columnKeyLabel: 'total_amount', 
          filterType: 'input',
          filterKey: 'searchtotal_amount'        
        },           
         {
          label: 'Requested Date',
           columnKeyLabel: 'created_at', 
           filterType: 'input',
          filterKey: 'searchraise_reason'        
         },
         {
          label: 'Delivered On',
          columnKeyLabel: 'updated_at', 
          filterType: 'input',
          filterKey: 'searchtypename'        
        },   
        {
          label: 'Confirmed On',
          columnKeyLabel: 'confirmed_on', 
          filterType: 'input',
          filterKey: 'searchcategoryname'        
        },
        {
          label: 'Delivery Status',
          columnKeyLabel: 'delivery_status',   
          isButton:true,
          filterType: 'multi-select',
          columnKeyId:'delivery_status',
          filterKey: 'searchdelivery_status',
          dropdownArr: [{ value: "Pending", label: 'Pending' }, { value: "Delivered", label: 'Delivered' }, { value: "Partial Delivered", label: 'Partial Delivered' }, { value: "Confirmed", label: 'Confirmed' }]
         
        },  
      ];

    }
    
}
