import { Component, OnInit } from '@angular/core';
import { Validators } from '@angular/forms';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { MenuItem } from "primeng/api";
  
@Component({
  selector: 'app-assetdetails',
  templateUrl: './assetdetails.component.html',
  styleUrls: ['./assetdetails.component.scss']
})
export class AssetdetailsComponent implements OnInit {
  formArr1: any = []
  geeks: MenuItem[];
  gfg: number = 1;
  items: MenuItem[];
    
    activeIndex: number = 1;
  constructor(private globalService: GlobalService) {
    this.initializeForm()
   }

  ngOnInit(): void {
    this.initializeForm()
    this.items = [{
      label: 'Personal',
      command: (event: any) => {
          this.activeIndex = 0;
          
      }
  },
  {
      label: 'Seat',
      command: (event: any) => {
          this.activeIndex = 1;
         this.formArr1=true;
      }
  },
  {
      label: 'Payment',
      command: (event: any) => {
          this.activeIndex = 2;
        
      }
  },
  {
      label: 'Confirmation',
      command: (event: any) => {
          this.activeIndex = 3;
          
      }
  }
];
  }
  initializeForm(){
    this.formArr1 = [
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
        label: ' Supplier Name',
        placeholder: 'Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-6'
      },
      {
        label: 'Warranty type',
        placeholder: 'Company',
        control_name: 'company',
        inputType: 'single-select',
        options: [],
        validations: [Validators.required],
        field_width: 'col-md-3'
      },
      {
        label: 'AMC Vendor',
        placeholder: 'Contact No.',
        control_name: 'contactno',
        inputType: 'number',
        initial_value: null,
        validations: [Validators.required, Validators.pattern(this.globalService.phonePattern)],
        field_width: 'col-md-3'
      },
      {
        label: 'Warranty Expiry Date',
        placeholder: 'Email',
        control_name: 'email',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.pattern(this.globalService.emailPattern)],
        field_width: 'col-md-3'
      },
      {
        label: 'Residue Value ',
        placeholder: 'Level',
        control_name: 'level',
        inputType: 'input',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'Employee Id ',
        placeholder: 'Level',
        control_name: 'level',
        inputType: 'input',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'Department',
        placeholder: 'Level',
        control_name: 'level',
        inputType: 'input',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'Order ID',
        placeholder: 'Level',
        control_name: 'level',
        inputType: 'input',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'Main Location',
        placeholder: 'Level',
        control_name: 'level',
        inputType: 'input',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'Order ID',
        placeholder: 'Level',
        control_name: 'level',
        inputType: 'input',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'Insured from',
        placeholder: 'Level',
        control_name: 'level',
        inputType: 'input',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'Order ID',
        placeholder: 'Level',
        control_name: 'level',
        inputType: 'input',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      
      {
        label: 'Employee Id',
        placeholder: 'Level',
        control_name: 'level',
        inputType: 'input',
       
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      {
        label: 'PO Number',
        placeholder: 'Role',
        control_name: 'role',
        inputType: 'input',
        initial_value: '1',
        options: [{ label: 'User', value: '2' }, { label: 'Admin', value: '1' }],
        validations: [Validators.required],
        field_width: 'col-md-3'
      },
      {
        label: 'PO Date',
        placeholder: 'HOD',
        control_name: 'hod_id',
        inputType: 'input',
        
        validations: [Validators.required],
        field_width: 'col-md-3'
      },
     

      
    
    ]
  }
}
