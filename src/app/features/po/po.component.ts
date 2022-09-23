import { Component, OnInit } from '@angular/core';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { ActivatedRoute, Router } from '@angular/router';
import * as _ from 'underscore';
@Component({
  selector: 'app-po',
  templateUrl: './po.component.html',
  styleUrls: ['./po.component.scss']
})
export class PoComponent implements OnInit {
  tabIndex:number=0;
  tabledata: any;
  poLiistdetails:any;
  poListdetails:any;
  tabledataAll:any;
  id: number=0; 
  poList: any=[];
  posaveDetails: any=[];
  display: boolean;
  formArr: any[];
  actionOptions=[{ icon: 'far fa-eye', label: 'View Request',color:'rgb(121, 172, 228)'}];
  constructor(private globalService: GlobalService , private route:ActivatedRoute,private router: Router) {
    this.getColumns();
    this.initializeForm();
    this.route.params.subscribe(
      (params:any)=>{          
           if(params && params['status']){
            
              
             if(this.tabIndex==1){
              this.getTableData(1);
             }                     
                                        
           }  
                      
      });
    this.getTableData(0);

   }

  ngOnInit(): void {
  }


  getColumns() {
    this.poList = [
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
        label: 'Requested date',
        columnKeyLabel: 'created_at',    
 
      },  
     
    ]




    this.posaveDetails = [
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
        label: 'Requested date',
        columnKeyLabel: 'created_at',    
 
      },  
     
    ]
  }

  initializeForm() {
    this.formArr = [
    
      {
        label: 'PO Number',
        placeholder: 'Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
       
        field_width: 'col-md-4'
      },
      {
        label: 'PO Date',
        placeholder: 'Company',
        control_name: 'company',
        inputType: 'datepicker',
        options: [],
       
        field_width: 'col-md-6'
      }
    ]
  }
  
  getPoList() {
   
      this.globalService.getRequest('/po/detail-submitted').subscribe(
        (res: any) => {
          console.log('mayur api', res)
          if(res && res.sc==1 && res.result && res.result.length){ 
            _.each(res.result,item =>{
              item["typename"]=item.type==1?"Standard":"Non-Standard";
           
            });  
          
          this.poListdetails=res.result
          }
        },
        err => {
          
        }
      )
   
  }
  getTableData(event){

    return new Promise((resolve,reject)=>{
      this.globalService.getRequest('/po/order-list').subscribe(
      (response:any)=>{    
        console.log(response,'mayur')
        if(response && response.sc==1 && response.result && response.result.length){ 
          _.each(response.result,item =>{
            item["typename"]=item.type==1?"Standard":"Non-Standard";
            item.header_id=item.id;
            // item.raised_date =item.raised_date && moment(item.raised_date).format("DD-MM-YYYY");
            // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY HH:mm:ss");
            // item.total_amount=item.total_amount && this.indCur.transform(item.total_amount);
            (item.approvar_level_id ==7 || item.approvar_level_id ==8 || item.approvar_level_id ==9) ? item.isColorYellow = 1 : item.isColorBlocked=0;          
          });  
            
          
       
          this.poListdetails=response.result
          
        }
        
      },
      (error:any)=>{
        reject();
      }
    )
   });
  }


  getTableData1(event){

    return new Promise((resolve,reject)=>{
      this.globalService.getRequest('/po/detail-submitted').subscribe(
      (response:any)=>{    
        console.log(response,'mayur')
        if(response && response.sc==1 && response.result && response.result.length){ 
          _.each(response.result,item =>{
            item["typename"]=item.type==1?"Standard":"Non-Standard";
            item.header_id=item.id;
            // item.raised_date =item.raised_date && moment(item.raised_date).format("DD-MM-YYYY");
            // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY HH:mm:ss");
            // item.total_amount=item.total_amount && this.indCur.transform(item.total_amount);
            (item.approvar_level_id ==7 || item.approvar_level_id ==8 || item.approvar_level_id ==9) ? item.isColorYellow = 1 : item.isColorBlocked=0;          
          });  
            
          
       
          this.poListdetails=response.result
        }
        
      },
      (error:any)=>{
        reject();
      }
    )
   });
  }

  onActionClick(event){    
   
        this.router.navigate([`/po/po-details/` ,event.rowData ]); 
        console.log(event.rowData,'rowwwwwwdata')
  }
}
