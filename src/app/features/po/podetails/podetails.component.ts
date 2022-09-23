import { Component, OnInit } from '@angular/core';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { ActivatedRoute, Router } from '@angular/router';
import * as _ from 'underscore';

import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';
@Component({
  selector: 'app-podetails',
  templateUrl: './podetails.component.html',
  styleUrls: ['./podetails.component.scss']
})
export class PodetailsComponent implements OnInit {
  raisedByUserHeader: any = [];
  historyDisplay: boolean;
  approverTableData: any = [];
  podetailscolumn: any=[];
  formArr: any[];
  data :any;
  podetails : any;
  constructor(private globalService: GlobalService ,private sweetAlert :SweetAlertService , private route: ActivatedRoute  ) {
    this.initializeForm()
    this.getUserList()
    this.route.snapshot.paramMap.get('subcategory_id')
    this.route.snapshot.paramMap.get('header_id')
   }
  
  ngOnInit(): void {
  }

  
  viewHistory() {
    this.historyDisplay = true;
  }
  
  getColumns() {
    this.podetailscolumn = [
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

  onOperationClick(event){
  
  }
  
  initializeForm() {
    this.formArr = [
      // {
      //   label: 'Employee ID',
      //   placeholder: 'Employee ID',
      //   control_name: 'empid',
      //   inputType: 'input',
      //   initial_value: null,
      //   validations: [Validators.required, Validators.maxLength(100)],
      //   field_width: 'col-md-3'
      // },
  
      {
        label: 'Po Number',
        placeholder: 'Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
       
        field_width: 'col-md-3'
      },
      {
        label: 'Po Date',
        placeholder: 'Company',
        control_name: 'company',
        inputType: 'datepicker',
        field_width: 'col-md-2'
      },
 
    ]
  }
  onCancelClick(event){

  }
  number: any;
  date:any;
  onsendpodetails(event) {
    
    this.sweetAlert.confirm(`Are you sure you want to Suspend this request?`).then((value) => {
      
      return new Promise((resolve, reject) => {
        console.log(this.data,'bhduwbdbeudb')
        this.globalService.putRequest('po/save-detail', { subcategory_id: this.data.subcategory_id , header_id: this.data.id ,
           number: this.number , date:this.date }).subscribe(
          (response: any) => {
           
            if (response && response.sc == 1) {
           
              // this.router.navigate([`/deactivate-request`]);
            }
            // resolve();
          },
        
        )
      });

    }).catch((value) => {
    

    });
  }

  
  getUserList() {
    return new Promise((resolve, reject) => {
      this.globalService.getRequestWithParams('po/item-detail' , {subcategory_id: this.route.snapshot.paramMap.get('subcategory_id'), header_id: this.route.snapshot.paramMap.get('header_id')},).subscribe(
        (res: any) => {
          console.log('mayur api', res)
          if (res.sc == 1) {
          
           this.data = res.result[0]
          console.log(this.data,'this.data')
          }
        },
        err => {
          reject()
        }
      )
    })
  }
}

