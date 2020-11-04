import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth/auth.service';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import { IndianCurrency } from 'src/app/shared/pipe/indianCurrency.pipe';
import * as _ from 'underscore';
import * as moment from 'moment';

@Component({
  selector: 'app-deactivate-request',
  templateUrl: './deactivate-request.component.html',
  styleUrls: ['./deactivate-request.component.scss'],
  providers: [ IndianCurrency ]
})
export class DeactivateRequestComponent implements OnInit {

  actionOptions=[{ icon: 'far fa-eye', label: 'View Request',color:'rgb(121, 172, 228)'}];
  
  tabledata: any=[];
  tableColumnArr:any =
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
      label: 'Status',
      columnKeyLabel: 'approval_status_name', 
      filterType: 'input',
      filterKey: 'searchapproval_status_name'        
    }, 
  ];

  constructor(private globalService: GlobalService,
    private router: Router,private indCur:IndianCurrency,
    private toasterService: ToasterService,
    private sweetAlert:SweetAlertService,public authService: AuthService) { 
      this.getTableData();
    }

  ngOnInit(): void {
  }

  getTableData(status=0){
    let obj={status:status};
    return new Promise((resolve,reject)=>{
      this.globalService.getRequest('procurement/getApproverData',obj).subscribe(
      (response:any)=>{    
        if(response && response.sc==1 && response.result && response.result.length){ 
          _.each(response.result,item =>{
            item["typename"]=item.type==1?"Standard":"Non-Standard";
            item.raised_date =item.raised_date && moment(item.raised_date).format("DD-MM-YYYY");
            item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY HH:mm:ss");
            item.total_amount=item.total_amount && this.indCur.transform(item.total_amount);          
        });  
        
        this.tabledata=response.result;

        }
        else 
        {
          this.tabledata = [];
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
    console.log("event iss",event);
    
    if (event && event.action && event.action.label == 'View Request') {
      if(event.rowData && event.rowData.categoryname=="ERP"){
        let id = window.btoa(event.rowData.id);
        this.router.navigate([`/other-items/review-items/${id}`]); 
      }
      else{
        let id = window.btoa(event.rowData.header_id);
        let type=window.btoa(event.rowData.type);
        let userid=window.btoa(event.rowData.raised_by);
        this.router.navigate([`/deactivate-request/suspend-request/${id}/${type}/${userid}`]);      
      }      
    }
  }

}
