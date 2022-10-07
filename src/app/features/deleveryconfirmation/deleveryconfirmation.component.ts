import { Component, OnInit } from '@angular/core';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-deleveryconfirmation',
  templateUrl: './deleveryconfirmation.component.html',
  styleUrls: ['./deleveryconfirmation.component.scss']
})
export class DeleveryconfirmationComponent implements OnInit {
  userColumn: any[];
  tabIndex:number=0;
  tabledata: any;
  tabledataAll:any;
  tableOptions:any=[];
  constructor(private globalService: GlobalService ,  private router: Router) { 
   
    this.getColumns()
  }

  
  ngOnInit(): void {
  }
 
  getColumns() {
    this.userColumn = [
      // {
      //   label: 'Employee ID',
      //   columnKeyLabel: 'empid',
      //   columnKeyId: 'value',
      //   filterType: 'input',
      //   filterKey: 'name',        
      // },
      {
        label: 'Order ID',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
      },
      {
        label: 'Requested By',
        columnKeyLabel: 'company_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
      },
      {
        label: 'Company',
        columnKeyLabel: 'contactno',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
      },
      {
        label: 'Type',
        columnKeyLabel: 'email',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'Total Amount',
        columnKeyLabel: 'level',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'Status',
        columnKeyLabel: 'rolename',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'Requested Date',
        columnKeyLabel: 'hod_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'Employee ID',
        columnKeyLabel: 'bu_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'Username',
        columnKeyLabel: 'cfo_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
     
    ]
  }

  getTableData(event){

  }

  raiseRequest( event){

  }
}
