import { Component, OnInit } from '@angular/core';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';
import * as _ from 'underscore';
import { Router } from '@angular/router';

@Component({
  selector: 'app-procurement',
  templateUrl: './procurement.component.html',
  styleUrls: ['./procurement.component.scss']
})
export class ProcurementComponent implements OnInit {
  procurementTypeArr:any=[];
  id: number=0; 
  tabledata: any;
  tableOptions = [{icon: 'fas fa-plus-circle', label: 'Raise Procurement Request', showSelection: false}];

  constructor(private globalService: GlobalService,
    private router: Router,
    private toasterService: ToasterService,
    private sweetAlert:SweetAlertService) {
      this.getTable();
      // this.getTableData();
      this.getdata();
     }

  ngOnInit() {
  }

  getdata(){
    this.tabledata=[{"sno":1,"name":"New Device1","type":"P2","status":"Pending","raisedby":"Yashneet","totalamount":1000,"createdAt":"2020-04-24 21:04:48","updatedAt":"2020-04-24 21:04:48"},{"sno":2,"name":"New Consumables","type":"P2","status":"Pending","raisedby":"Yashneet","totalamount":2000,"createdAt":"2020-04-24 20:54:41","updatedAt":"2020-04-24 20:54:41"},{"sno":3,"name":"New Cartrsnoge1","type":"P1","status":"Pending","raisedby":"Yashneet","totalamount":2000,"createdAt":"2020-04-24 20:54:29","updatedAt":"2020-04-24 20:54:29"},{"sno":4,"name":"New Recruit","type":"P2","status":"Pending","raisedby":"Yashneet","totalamount":2000,"createdAt":"2020-04-24 20:51:00","updatedAt":"2020-04-24 20:51:00"},{"sno":5,"name":"New Infra","type":"P2","status":"Pending","raisedby":"Yashneet","totalamount":2000,"createdAt":"2020-04-24 20:50:42","updatedAt":"2020-04-24 20:50:42"}];
  }

  getTableData(){
    return new Promise((resolve,reject)=>{
      this.globalService.getRequest('').subscribe(
      (response:any)=>{    
        if(response && response.state==1){   
          _.each(response.data,item =>{
            
        });                          
          this.tabledata=response.data;
        }
        resolve(this.tabledata);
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
  
  getTable() {
    this.procurementTypeArr =
      [
        {
          label: 'S.No.',
          columnKeyLabel: 'sno',
        },
        {
          label: 'Type',
          columnKeyLabel: 'type', 
          filterType: 'input',
          filterKey: 'searchtype'        
        },   
        {
          label: 'Raised By',
          columnKeyLabel: 'raisedby', 
          filterType: 'input',
          filterKey: 'searchraisedby'        
        },         
        {
          label: 'Total Amount',
          columnKeyLabel: 'totalamount', 
          filterType: 'input',
          filterKey: 'searchtotalamount'        
        },            
        {
          label: 'Status',
          columnKeyLabel: 'status', 
          filterType: 'input',
          filterKey: 'searchstatus'        
        },  
      ];
    }
    
}
