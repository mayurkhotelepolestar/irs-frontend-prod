import { Component, OnInit , ViewChild} from '@angular/core';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { Router } from '@angular/router';
import * as _ from 'underscore';
import * as moment from 'moment';
import { AuthService } from "src/app/core/services/auth/auth.service";
import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import { OtherItemsModule } from '../other-items/other-items.module';
@Component({
  selector: 'app-deleveryconfirmation',
  templateUrl: './deleveryconfirmation.component.html',
  styleUrls: ['./deleveryconfirmation.component.scss']
})
export class DeleveryconfirmationComponent implements OnInit {
  deliveryColumn: any[];
  deliveryColumn1: any[];
  tabIndex:number=0;
  formArray: any[];
  deliverydetails:any;
  displayPo: boolean;
  tableOptions:any=[];
  apihitting: boolean = false;
  tabledata: any;
  @ViewChild('form') form: any;
  rowData: any;
  
  role: any;
  constructor(private globalService: GlobalService ,public authInfo: AuthService,  private router: Router ,  private sweetAlert:SweetAlertService ,private toaster: ToasterService ) { 
   
    this.getColumns()
    if(this.tabIndex==0){
      this.getTableData(event);
     }      
  }

  
  ngOnInit(): void {
  }
 
  getColumns() {
    this.deliveryColumn = [
      // {
      //   label: 'Employee ID',
      //   columnKeyLabel: 'empid',
      //   columnKeyId: 'value',
      //   filterType: 'input',
      //   filterKey: 'name',        
      // },
      {
        label: 'Order ID',
        columnKeyLabel: 'orderid',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
      },
      {
        label: 'Requested By',
        columnKeyLabel: 'requested_by',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
      },
      {
        label: 'Company',
        columnKeyLabel: 'company',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
      },
      {
        label: 'Type',
        columnKeyLabel: 'type',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'Total Amount',
        columnKeyLabel: 'total_amount',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'Requested Date',
        columnKeyLabel: 'created_at',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'Status',
        columnKeyLabel: 'delivery_status',
        isButton : true,
        columnKeyId:'delivery_status',
        filterType: 'multi-select', 
        filterKey: 'searchdelivery_status',
        dropdownArr: [{ value: "Pending", label: 'Pending' }, { value: "Partial Delivered", label: 'Partial Delivered' },  {value: "Delivered", label: 'Delivered' }]

      },
   
      
     
    ]
    this.deliveryColumn1 = [
      {
        label: 'Order ID',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
      },
      {
        label: 'Requested By',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
      },
      {
        label: 'Company',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
      },
      {
        label: 'Type',
        columnKeyLabel: 'type',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
      },
      {
        label: 'Total Amount',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
      },
      {
        label: 'Status',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
      },
      {
        label: 'Requested Date',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
      },
    ]
  }

 

  getTableData(status){
    let obj  =  status;
    this.role =
    this.authInfo.userInfo.value && this.authInfo.userInfo.value.role;
    console.log(this.role, 'useridnew')
    return new Promise((resolve,reject)=>{
      this.globalService.getRequestdelivery('vendor/order-list', obj).subscribe(
      (response:any)=>{    
        console.log(response,'mayur')
        if(response && response.sc==1 && response.result && response.result.length){ 
          _.each(response.result,item =>{
            
            item["type"]=item.type==1?"Standard":"Non-Standard";
            item.header_id=item.id;
            item.created_at =item.created_at && moment(item.created_at).format("DD-MM-YYYY");
            // item.raised_date =item.raised_date && moment(item.raised_date).format("DD-MM-YYYY");
            // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY HH:mm:ss");
            // item["delivery_status"]=item.delivery_status==0?"Pending" : item.delivery_status==1 ? "Partial Delivered" : item.delivery_status==2 ? "Delivered" : "";
            if (item.delivery_status==1  )  {
              item.delivery_status="Partial Delivered"
              item.isStatusPartial=1
              console.log('partial' , item.delivery_status)
            }
            else if (item.delivery_status==2) {
              item.delivery_status="Delivered"
              item.isStatusActive=1
            }
            else if (item.delivery_status==0) {
              item.delivery_status="Pending"
              item.isStatusDeactive=1
            }
            if ( this.role != 1 && (item.delivery_status == "Partial Delivered" || item.delivery_status == "Pending" ) ){
            item.actionOptions=  item.delivery_status=="Pending" ?  [{ icon: 'fas fa-edit', label: 'Delivery',color:'rgb(121, 172, 228)'}]  : item.delivery_status== "Partial Delivered" ? [{ icon: 'fas fa-edit', label: 'Partial Delivery',color:'rgb(121, 172, 228)'}] : ""
            } else {
              item.actionOptions = [{ icon: 'far fa-eye', label: 'View',color:'rgb(121, 172, 228)'}]
            }
    
          });  
            
          
       
          this.deliverydetails=response.result
          
        }
        
      },
      (error:any)=>{
        reject();
      }
    )
   });
  }


 
  onActionClick(event){    
    console.log("event iss",event);
    
    if (event && event.action && event.action.label == 'Delivery') {
      
      
        let id = window.btoa(event.rowData.header_id);
        let type=window.btoa(event.rowData.type);
        let userid=window.btoa(event.rowData.raised_by);
        this.router.navigate([`/delivery-confirmation/delivery-request/${id}/${type}/${userid}`]);      
           
    }

    else if(event && event.action && event.action.label == 'View'){
        let id = window.btoa(event.rowData.id);
        let type=window.btoa(event.rowData.type);
        let userid=window.btoa(event.rowData.raised_by);
        this.router.navigate([`/delivery-confirmation/delivery-view/${id}/${type}/${userid}`]);  
      }  
      else if(event && event.action && event.action.label == 'Partial Delivery'){
        let id = window.btoa(event.rowData.id);
        let type=window.btoa(event.rowData.type);
        let userid=window.btoa(event.rowData.raised_by);
        this.router.navigate([`/delivery-confirmation/partial-view/${id}/${type}/${userid}`]);  
      }  
    
  }
  
}
