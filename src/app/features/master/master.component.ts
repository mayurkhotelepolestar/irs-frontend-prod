import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { Validators } from '@angular/forms';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import { MasterService } from 'src/app/core/services/master/master.service';
import * as _ from 'underscore'
import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';
import { ExcelService } from 'src/app/core/services/excel/excel.service';

@Component({
  selector: 'app-master',
  templateUrl: './master.component.html',
  styleUrls: ['./master.component.scss']
})
export class MasterComponent implements OnInit, OnDestroy {
  columns: any = [];
  // tableOptions = [{ icon: 'fas fa-plus-circle', label: 'Add', showSelection: false }]
  tableOptions:any=[];
  data: any;
  tabIndex: number = 0;
  display: boolean;
  formArray: any = []
  categoryFormArr: any[];
  apihitting = false;
  @ViewChild('form') form;
  master: any;
  edit: boolean;
  subcategoryColumn: any[];
  subcategoryFormArr: any;
  locationColumn: any[];
  stationaryColumn: any[];
  employeeColumn:any[];
  employeeFormArr:any[];
  infraColumn: any[];
  vendorColumn: { label: string; columnKeyLabel: string; columnKeyId: string; filterType: string; filterKey: string; }[];
  companyColumn:any[];
  headMasterColumn:any[];
  vendorFormArr: any;
  rowData: any;
  projectColumn: any[];
  projectFromArr: any[];
  locationFromArr: any[];
  stationaryFromArr:any[];
  infraFromArr:any[];
  headMasterFormArr:any[];
  userOptions:any=[];
  userList: any = []; // Add userList property
  emailSubscription: any; // Add email subscription
  employeeList: any = []; // Add employeeList property for compatibility
  companyOptions: any = [];
  displayMapper:boolean=false;
  propertyAttachments:any=[];  
  allowedFormats: any[] = ['xls','xlsx'];
  fileDetails:string="Browse/click on plus button for attachment";
  vendorOptions:any=[];
  subcategoryOptions:any=[];
  companyFormArr:any[];
  apihitting2:boolean=false;

  constructor(private globalservice: GlobalService, private toaster: ToasterService, private masterService: MasterService,private sweetAlert :SweetAlertService,private excel:ExcelService) {
    this.getColumn();
    this.assignFormArray('category')
    this.getMasterDropdown('company').then(data => {
      this.companyOptions = data;
    }).catch(err => {
      console.error('Error loading company options:', err);
    });
  }

  ngOnInit(): void {

  }

  ngOnDestroy(): void {
    // Unsubscribe from email subscription when component is destroyed
    if (this.emailSubscription) {
      this.emailSubscription.unsubscribe();
    }
  }

  getColumn() {
    this.columns = [
      {
        label: 'Category Name',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      },
      {
        label: 'Initial Approver',
        columnKeyLabel: 'initial_approvername',
        columnKeyId: 'initial_approvername',
        filterType: 'input',
        filterKey: 'initial_approvername'
      },
      {
        label: 'Delivery Remarks',
        columnKeyLabel: 'remark',
        columnKeyId: 'remark',
        filterType: 'input',
        filterKey: 'remark'
      },
      // {
      //   label: 'Type',
      //   columnKeyLabel: 'typeText',
      //   columnKeyId: 'value',
      //   filterType: 'input',
      //   filterKey: 'name'
      // },
      {
        label: 'Status',
        columnKeyLabel: 'statusTxt',
        columnKeyId: 'statusTxt',
        filterType: 'input',
        filterKey: 'statusTxt'
      },
    ]
    this.subcategoryColumn = [
      {
        label: 'Sub-Category',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        // rowicon:true
      },
      {
        label: 'Category',
        columnKeyLabel: 'category_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      },
      {
        label: 'Type',
        columnKeyLabel: 'typeText',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      },
      {
        label: 'Approval Level',
        columnKeyLabel: 'approval_level',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      },
      {
        label: 'Price(in Rs.)',
        columnKeyLabel: 'price',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      },
      // {
      //   label: 'Configuration',
      //   columnKeyLabel: 'configuration',
      //   columnKeyId: 'value',
      //   filterType: 'input',
      //   filterKey: 'name'
      // },
      
      {
        label: 'Min Access Level',
        columnKeyLabel: 'max_level',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      },
      {
        label: 'Vendor 1',
        columnKeyLabel: 'vendor1name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'vendor1name'
      },
      {
        label: 'Vendor 2',
        columnKeyLabel: 'vendor2name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'vendor2name'
      },
      {
        label: 'Vendor 3',
        columnKeyLabel: 'vendor3name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'vendor3name'
      },
      {
        label: 'Status',
        columnKeyLabel: 'statusTxt',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      },
      {
        label: 'PO Required',
        columnKeyLabel: 'po_required',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      },
      {
        label: 'Dependent Asset',
        columnKeyLabel: 'dependent_asset',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      },
      {
        label: 'Asset Tracking',
        columnKeyLabel: 'asset_tracking_required',
        columnKeyId: 'value',

        filterType: 'input',
        filterKey: 'name'
      },
    ],
      this.vendorColumn = [
        {
          label: 'Name',
          columnKeyLabel: 'name',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        },
        {
          label: 'Vendor Code',
          columnKeyLabel: 'code',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        },
        {
          label: 'GSTN No.',
          columnKeyLabel: 'ramco_code',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        },        
        {
          label: 'Email',
          columnKeyLabel: 'email',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        },
        {
          label: 'Contact No',
          columnKeyLabel: 'contact_no',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        },
        {
          label: 'Address',
          columnKeyLabel: 'address',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        },
        {
          label: 'Status',
          columnKeyLabel: 'statusTxt',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        },
      ]
       this.headMasterColumn=[
        
        {
          label: 'Name',
          columnKeyLabel: 'name',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        }, 
        {
          label: 'Email',
          columnKeyLabel: 'email',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        }, 
      
        {
          label: 'Type',
          columnKeyLabel: 'type',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        }, 
        {
          label: 'Remarks',
          columnKeyLabel: 'remark',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        }, 
       ]
      this.companyColumn=[
        {
          label: 'Name',
          columnKeyLabel: 'name',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        }, 
       ]       

      this.projectColumn=[
        {
          label: 'Project Name (OU Name # FB ID)',
          columnKeyLabel: 'name',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        },
        {
          label: 'Project Code',
          columnKeyLabel: 'code',
          columnKeyId: 'value',
          filterType: 'input',
          filterKey: 'name'
        },
      ]
     this.locationColumn=[
      {
        label: 'Name',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      }, 
     ]

     this.stationaryColumn=[
      {
        label: 'Name',
        columnKeyLabel: 'name',
        columnKeyId: 'name',
        filterType: 'input',
        filterKey: 'name'
      }, 
      {
        label: 'Value',
        columnKeyLabel: 'price',        
      },
     ]
     this.infraColumn=[
      {
        label: 'Name',
        columnKeyLabel: 'name',
        columnKeyId: 'name',
        filterType: 'input',
        filterKey: 'name'
      }, 
      {
        label: 'Value',
        columnKeyLabel: 'price',        
      },
      {
        label: 'Infra Category',
        columnKeyLabel: 'infra_category',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'infra'
      },
      {
        label: 'Vendor 1',
        columnKeyLabel: 'vendor1name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'vendor1name'
      },
      {
        label: 'Vendor 2',
        columnKeyLabel: 'vendor2name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'vendor2name'
      },
      {
        label: 'Vendor 3',
        columnKeyLabel: 'vendor3name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'vendor3name'
      },
      {
        label: 'PO Required',
        columnKeyLabel: 'po_required',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      },
      {
        label: 'Dependent Asset',
        columnKeyLabel: 'dependent_asset',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      },
      {
        label: 'Asset Tracking',
        columnKeyLabel: 'asset_tracking_required',
        columnKeyId: 'value',

        filterType: 'input',
        filterKey: 'name'
      },
     ]
     this.employeeColumn=[
      {
        label: 'Name',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      }, 
      {
        label: 'Email',
        columnKeyLabel: 'email',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      }, 
      {
        label: 'Company',
        columnKeyLabel: 'company',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      }, 
      {
        label: 'Department',
        columnKeyLabel: 'department',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name'
      }, 
     ]

  }

  assignFormArray(type) {
    if(this.tabIndex==1){
      this.tableOptions=[{ icon: 'fas fa-plus-circle', label: 'Add', showSelection: false },{ icon: 'fa fa-upload', label: 'Upload Mapping', showSelection: false }];
      // this.tableOptions=[{ icon: 'fas fa-plus-circle', label: 'Add', showSelection: false }];
    }
    else{
      this.tableOptions=[{ icon: 'fas fa-plus-circle', label: 'Add', showSelection: false }];
    }
    if(type=="category" && !this.userOptions.length){
      this.getDropdownData("userlist");
    }
    if(this.tabIndex==1 || this.tabIndex==6){
      this.getDropdownData("vendor");      
    }
    this.master = type
    this.categoryFormArr = [
      {
        label: 'Category Name',
        placeholder: 'Category Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-6'
      },
      {
        label: 'Initial Approver',
        placeholder: 'Initial Approver',
        control_name: 'initial_approver',
        inputType: 'single-select',
        options: this.userOptions,
        validations: [],
        field_width: 'col-md-6'
      },
      {
        label: 'Delivery Remark',
        placeholder: 'Delivery Remark',
        control_name: 'remark',
        inputType: 'textarea',
        initial_value: null,
        validations: [Validators.maxLength(200)],
        field_width: 'col-md-12'
      },
      // {
      //   label: 'Type',
      //   placeholder: 'Type',
      //   control_name: 'type',
      //   inputType: 'single-select',
      //   options: [{ label: 'Standard', value: '1' }, { label: 'Non-Standard', value: '2' }],
      //   validations: [Validators.required, Validators.maxLength(100)],
      //   field_width: 'col-md-6'
      // },
    ]

    this.subcategoryFormArr = [
      {
        label: 'Sub-Category Name',
        placeholder: 'Sub-Category Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-6'
      },
      {
        label: 'Type',
        placeholder: 'Type',
        control_name: 'type',
        inputType: 'single-select',
        options: [{ label: 'Standard', value: '1' }, { label: 'Non-Standard', value: '2' }],
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-6'
      },
      {
        label: 'Category Name',
        placeholder: 'Category Name',
        control_name: 'category_id',
        inputType: 'single-select',
        options: [],
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-6'
      },
      {
        label: 'Price(in Rs.)',
        placeholder: 'Price(in Rs.)',
        control_name: 'price',
        inputType: 'number',
        initial_value: null,
        validations: [],
        field_width: 'col-md-6',
        hideField: true
      },
      {
        label: 'Approval Level',
        placeholder: 'Approval Level',
        control_name: 'level',
        inputType: 'single-select',
        options: [{label: '1-HOD', value: 1}, {label: '2-BU Head', value: 2}],
        validations: [],
        field_width: 'col-md-6',
      },
      // {
      //   label: 'Configuration',
      //   placeholder: 'Configuration',
      //   control_name: 'configuration',
      //   inputType: 'textarea',
      //   initial_value: null,
      //   validations: [Validators.required, Validators.maxLength(200)],
      //   field_width: 'col-md-6'
      // },      
      {
        label: 'Min Access Level',
        placeholder: 'Min Access Level',
        control_name: 'max_level',
        inputType: 'single-select',
        options: [{label: 1, value: 1}, {label: 2, value: 2}, {label: 3, value: 3}, {label: 4, value: 4}, {label: 5, value: 5}, {label: 6, value: 6}, {label: 7, value: 7}, {label: 8, value: 8}, {label: 9, value: 9}],
        validations: [],
        field_width: 'col-md-6',
      },
      {
        label: 'Vendor 1',
        placeholder: 'Vendor 1',
        control_name: 'vendor1',
        inputType: 'single-select',
        options: [],
        validations: [Validators.required],
        field_width: 'col-md-6'
      },
      {
        label: 'Vendor 2',
        placeholder: 'Vendor 2',
        control_name: 'vendor2',
        inputType: 'single-select',
        options: [],
        validations: [],
        field_width: 'col-md-6'
      },
      {
        label: 'Vendor 3',
        placeholder: 'Vendor 3',
        control_name: 'vendor3',
        inputType: 'single-select',
        options: [],
        validations: [],
        field_width: 'col-md-6'
      },
      {
        label: 'PO required',
        placeholder: 'Po required',
        control_name: 'po_required',
        inputType: 'single-select',
        options: [{ label: 'Yes', value: 1 }, { label: 'No', value: 2 }],
        validations: [Validators.required],
        field_width: 'col-md-6'
      },
      {
        label: 'Dependent Asset',
        placeholder: 'Dependent Asset',
        control_name: 'dependent_asset',
        inputType: 'single-select',
        options: [{ label: 'Yes', value: 1 }, { label: 'No', value: 2}],
        validations: [Validators.required],
        field_width: 'col-md-6'
      },
      {
        label: 'Asset Tracking',
        placeholder: 'Asset Traking',
        control_name: 'asset_tracking_required',
        inputType: 'single-select',
        options: [{ label: 'Yes', value: 1 }, { label: 'No', value: 2 }],
        validations: [Validators.required],
        field_width: 'col-md-6'
      },
      {
        label: 'Configuration',
        placeholder: 'Configuration',
        control_name: 'configuration',
        inputType: 'editor',
        initial_value: null,
        validations: [],
        field_width: 'col-md-12',
        editable:true
      },
    ]

    this.vendorFormArr = [
      {
        label: 'Vendor Name',
        placeholder: 'Vendor Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-6'
      },
      {
        label: 'Vendor Code',
        placeholder: 'Vendor Code',
        control_name: 'code',
        inputType: 'input', 
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-6'
      },
      {
        label: 'GSTN No.',
        placeholder: 'GSTN No.',
        control_name: 'ramco_code',
        inputType: 'input', 
        initial_value: null,
        validations: [Validators.maxLength(100)],
        field_width: 'col-md-6'
      },      
      {
        label: 'Email',
        placeholder: 'Email',
        control_name: 'email',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.pattern(this.globalservice.emailPattern)],
        field_width: 'col-md-6'
      },
      {
        label: 'Contact No',
        placeholder: 'Contact No',
        control_name: 'contact_no',
        inputType: 'number',
        initial_value: null,
        validations: [Validators.required, Validators.pattern(this.globalservice.phonePattern)],
        field_width: 'col-md-6'
      },
      {
        label: 'Address',
        placeholder: 'Address',
        control_name: 'address',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(200)],
        field_width: 'col-md-6'
      },

    ]

    this.projectFromArr=[
        {
          label: 'Project Name (OU Name # FB ID)',
          placeholder: 'Project Name(OU Name # FB ID)',
          control_name: 'name',
          inputType: 'input',
          initial_value: null,
          validations: [Validators.required, Validators.maxLength(100)],
          field_width: 'col-md-6'
        },
        {
          label: 'Project Code',
          placeholder: 'Project Code',
          control_name: 'code',
          inputType: 'input',
          initial_value: null,
          validations: [Validators.maxLength(100)],
          field_width: 'col-md-6'
        },
    ]

    this.locationFromArr=[
      {
        label: 'Name',
        placeholder: 'Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-12'
      },
    ]

    this.stationaryFromArr=[
      {
        label: 'Name',
        placeholder: 'Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-6'
      },
      {
        label: 'Value',
        placeholder: 'Price',
        control_name: 'price',
        inputType: 'number',
        initial_value: null,
        validations: [],
        field_width: 'col-md-6',
      },
    ]

    this.infraFromArr=[
      {
        label: 'Name',
        placeholder: 'Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-6'
      },
      {
        label: 'Value',
        placeholder: 'Price',
        control_name: 'price',
        inputType: 'number',
        initial_value: null,
        validations: [],
        field_width: 'col-md-6',
      },
      {
        label: 'Infra Category',
        placeholder: 'Infra Category',
        control_name: 'infra_category',
        inputType: 'single-select',
        options: [
          { label: "Device", value: "Device" },
        { label: "License", value: "License" },
        { label: "New Recruit", value: "New Recruit" },
        { label: "Infra", value: "Infra" },
        { label: "Cartridges", value: "Cartridges" },
        { label: "Stationary", value: "Stationary" },
        { label: "Special Approval", value: "Special Approval" },
        { label: "Consumable items", value: "Consumable items" },
        ],
        validations: [Validators.required],
        field_width: 'col-md-6'
      },
      {
        label: 'Vendor 1',
        placeholder: 'Vendor 1',
        control_name: 'vendor1',
        inputType: 'single-select',
        options: [],
        validations: [Validators.required],
        field_width: 'col-md-6'
      },
      {
        label: 'Vendor 2',
        placeholder: 'Vendor 2',
        control_name: 'vendor2',
        inputType: 'single-select',
        options: [],
        validations: [],
        field_width: 'col-md-6'
      },
      {
        label: 'Vendor 3',
        placeholder: 'Vendor 3',
        control_name: 'vendor3',
        inputType: 'single-select',
        options: [],
        validations: [],
        field_width: 'col-md-6'
      },
      {
        label: 'PO required',
        placeholder: 'Po required',
        control_name: 'po_required',
        inputType: 'single-select',
        options: [{ label: 'Yes', value: 1 }, { label: 'No', value: 2 }],
        validations: [Validators.required],
        field_width: 'col-md-6'
      },
      {
        label: 'Dependent Asset',
        placeholder: 'Dependent Asset',
        control_name: 'dependent_asset',
        inputType: 'single-select',
        options: [{ label: 'Yes', value: 1 }, { label: 'No', value: 2}],
        validations: [Validators.required],
        field_width: 'col-md-6'
      },
      {
        label: 'Asset Tracking',
        placeholder: 'Asset Traking',
        control_name: 'asset_tracking_required',
        inputType: 'single-select',
        options: [{ label: 'Yes', value: 1 }, { label: 'No', value: 2 }],
        validations: [Validators.required],
        field_width: 'col-md-6'
      },
    ]

    this.headMasterFormArr=[ 

      {
        label: 'Email',
        placeholder: 'Select User',
        control_name: 'email',
        inputType: 'single-select',
        options: this.userOptions || [],
        initial_value: null,
        validations: [Validators.required],
        field_width: 'col-md-6'
      },
      {
        label: 'Name',
        placeholder: 'Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-6'
      },
      {
        label: 'Type',
        placeholder: 'Po required',
        control_name: 'type',
        inputType: 'single-select',
        options: [{ label: 'BU Head', value: 1 }, { label: 'Finance Controller', value: 2 } , {label: 'CFO', value: 3} , {label: 'GCFO', value: 4}],
        validations: [Validators.required],
        field_width: 'col-md-6'
      },  
   
   
      {
        label: 'Remarks',
        placeholder: 'Name',
        control_name: 'remark',
        inputType: 'input',
        initial_value: null,
        field_width: 'col-md-6'
      },

    ]
    this.companyFormArr=[
      {
        label: 'Name',
        placeholder: 'Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-12'
      },
    ]
    this.employeeFormArr=[
      {
        label: 'Name',
        placeholder: 'Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-6'
      },
      {
        label: 'Email',
        placeholder: 'Email',
        control_name: 'email',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.pattern(this.globalservice.emailPattern)],
        field_width: 'col-md-6'
      },
      {
        label: 'Department',
        placeholder: 'Department',
        control_name: 'department',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-6'
      },
      {
        label: 'Company',
        placeholder: 'Select Company',
        control_name: 'company',
        inputType: 'single-select',
        options: this.companyOptions || [],
       
        field_width: 'col-md-6'
      },
      {
        label: 'Employee ID',
        placeholder: 'Employee ID',
        control_name: 'id',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(50)],
        field_width: 'col-md-6'
      },
    ]
    switch (this.tabIndex) {
      case 0: {
        this.formArray = this.categoryFormArr;
        this.getMasterData(type)
        break;
      }

      case 1: {
        this.formArray = this.subcategoryFormArr;
        this.getMasterData(type);
        break;
      }
      case 2: {
        this.formArray = this.vendorFormArr
        this.getMasterData(type);
        break;
      }
      case 3:{
        this.formArray = this.projectFromArr;
        this.getMasterData(type);
        break;
      }
      case 4:{
        this.formArray = this.locationFromArr;
        this.getMasterData(type);
        break;
      }
      case 5:{
        this.formArray = this.stationaryFromArr;
        this.getMasterData(type);
        break;
      }
      case 6:{
        this.formArray = this.infraFromArr;
        this.getMasterData(type);
        break;
      }
      case 7: {
        this.formArray = this.companyFormArr;
        this.getMasterData(type);
        break;
      }
      case 8: {
        this.formArray = this.headMasterFormArr;
        this.getMasterData(type);
        // Load users for headMaster form
        this.getUserList().then(() => {
          // Set up email change functionality after form is displayed
          setTimeout(() => {
            this.onEmailChange();
          }, 100);
        }).catch(err => {
          console.error('Error loading users:', err);
        });
        break;
      }
      case 9: {
        // Employee tab - form for edit functionality
        this.formArray = this.employeeFormArr;
        this.getMasterData(type);
        break;
      }
    }
  }

  onOperationClick(event) {
    this.edit = false;
    if (event && event.action == 'Add') {
      this.display = true;
      
      // Set up email change functionality for headMaster tab
      if (this.tabIndex === 8) {
        this.getUserList().then(() => {
          setTimeout(() => {
            this.onEmailChange();
          }, 100);
        }).catch(err => {
          console.error('Error loading users:', err);
        });
      }
    }
    else if (event && event.action == 'Upload Mapping') {
      this.displayMapper = true
    }
  }

  onCancelClick(event) {
    this.display = false;
    this.form ? this.form.isFormInvalid = false : '';
    this.form.newForm.reset();
    
    // Unsubscribe from email subscription
    if (this.emailSubscription) {
      this.emailSubscription.unsubscribe();
    }
    
    switch(this.tabIndex){
      case 1:{
    let indexPrice = _.findIndex(this.subcategoryFormArr, { control_name: 'price' });
    let indexCategory = _.findIndex(this.subcategoryFormArr, { control_name: 'category_id' });
    if (indexPrice > -1) {
      this.subcategoryFormArr[indexPrice]['hideField'] = true;
      this.form.newForm.controls['price'].updateValueAndValidity();
    }
   
    this.subcategoryFormArr[indexCategory]['options'] = [];
    break;
  }
  }
  }

  addMaster(event) {
    if (this.form && this.form.newForm && this.form.newForm.valid) {
      let obj = this.form.newForm && this.form.newForm.value;
      obj['masterType'] = this.master
      this.apihitting = true;
      this.form.isFormInvalid = false;
      this.globalservice.postRequest('master/create', obj).subscribe(
        (res: any) => {
          if (res && res.sc == 1) {
            this.toaster.showToaster('success', 'Master Added Successfully')
            this.display = false
            this.apihitting = false;
            
            // Unsubscribe from email subscription
            if (this.emailSubscription) {
              this.emailSubscription.unsubscribe();
            }
            
            this.getMasterData(this.master)
          }
        },
        (err: any) => {
          this.apihitting = false
        }
      )
    }
    else {
      this.form.isFormInvalid = true;
    }
  }

  editMaster(event) {
    if (this.form && this.form.newForm && this.form.newForm.valid) {
      let obj = this.form.newForm && this.form.newForm.value;
      obj['masterType'] = this.master;
      obj['id'] = this.rowData && this.rowData.id
      if (this.tabIndex == 9 && obj.company) {
        // Company field contains the selected company ID
        obj.company = obj.company.toString();
      }
      this.apihitting = true;
      this.form.isFormInvalid = false;
      this.globalservice.putRequest('master/update', obj).subscribe(
        (res: any) => {
          if (res && res.sc == 1) {
            this.toaster.showToaster('success', 'Master Updated Successfully')
            this.display = false
            this.apihitting = false;
            
            // Unsubscribe from email subscription
            if (this.emailSubscription) {
              this.emailSubscription.unsubscribe();
            }
            
            this.getMasterData(this.master)
          }
        },
        (err: any) => {
          this.apihitting = false
        }
      )
    }
    else {
      this.form.isFormInvalid = true;
    }
  }

  onActionClick(event) {
  
    if (event && event.action && event.action.label == 'Edit') {
      this.edit = true;
      this.display = true;
      this.rowData = event.rowData
 
      if (this.tabIndex == 9) {
        // Employee edit - handle company name to ID mapping for form patching
        if (event.rowData.company && this.companyOptions && this.companyOptions.length > 0) {
          const matchingCompany = _.findWhere(this.companyOptions, { name: event.rowData.company });
          if (matchingCompany) {
            event.rowData.company = matchingCompany.id.toString();
          }
        }
      } else {
        // Other master types
        event.rowData.type = event.rowData.type && event.rowData.type.toString();
        event.rowData.initial_approver  = event.rowData && event.rowData.initial_approver && event.rowData.initial_approver.toString();
        event.rowData.category_id = event.rowData.category_id && event.rowData.category_id.toString();
        event.rowData.vendor1 = event.rowData.vendor1 && event.rowData.vendor1.toString();
        event.rowData.vendor2 = event.rowData.vendor2 && event.rowData.vendor2.toString();
        event.rowData.vendor3 = event.rowData.vendor3 && event.rowData.vendor3.toString();
        event.rowData.po_required = event.rowData.po_required == 'Yes' ? 1 : 2;
        event.rowData.asset_tracking_required = event.rowData.asset_tracking_required   == 'Yes' ? 1 : 2;
        event.rowData.dependent_asset = event.rowData.dependent_asset == 'Yes' ? 1 : 2;
      }
      setTimeout(() => {
        
        this.form.newForm.patchValue(event.rowData)
      }, 0);

    }

    else if(event && event.action && (event.action.label=='Activate' ||  event.action.label=='Deactivate') ){
      this.changeStatus(event.rowData,event.action.label)
    }

  }

  changeStatus(row, type) {
    let obj = {
      masterType: this.master,
      id: row && row.id && row.id.toString(),
      status: type=='Activate'?'1':'2'
    }
      this.sweetAlert.confirm('Are you sure you want to '+ type + ' this master?').then(
        val=>{
          this.globalservice.postRequest('master/update-status', obj).subscribe(
            (res: any) => {
              if (res && res.sc == 1) {
                this.toaster.showToaster("success",this.master+" master " + type + "d " + " Successfully");
                this.getMasterData(this.master)
        }
      }
      )
  })
}


  getMasterData(master) {
    this.masterService.getMaster(master).then(
      (res: any) => {
        this.data = JSON.parse(JSON.stringify(res));
        _.each(this.data, item => {
          item.actionOptions= item.status==1? [{ icon: 'fa fa-times-circle', label: 'Deactivate',color:'#e89da2'}, { icon: 'fas fa-edit', label: 'Edit' ,color:'#72b5b7'}] : [{ icon: 'fa fa-check-circle', label: 'Activate',color:'#94d3ac' }];
          
          if(master=='sub_category'){
            item.approval_level=item.level==1?'1-HOD':item.level==2?'2-BU Head':'';
            item.po_required = item.po_required == 1 ? 'Yes' : 'No'
            item.dependent_asset = item.dependent_asset == 1 ? 'Yes' : 'No'
            item.asset_tracking_required = item.asset_tracking_required == 1 ? 'Yes' : 'No'
          } 
          if (master=='infra'){
            item.po_required = item.po_required == 1 ? 'Yes' : 'No'
            item.dependent_asset = item.dependent_asset == 1 ? 'Yes' : 'No'
            item.asset_tracking_required = item.asset_tracking_required == 1 ? 'Yes' : 'No'
          }
          if (master=='headmaster'){
            item.type = item.type == 1 ? 'BU Head' : item.type == 2 ? 'Finance Controller' : item.type == 3 ? 'CFO' : 'GCFO'
          }
          if (master=='employee'){
            // Map company ID to company name for display
            if (item.company && this.companyOptions && this.companyOptions.length > 0) {
              const matchingCompany = _.findWhere(this.companyOptions, { id: parseInt(item.company) });
              if (matchingCompany) {
                item.company = matchingCompany.name;
              }
            }
          }
          if (item.type)
          item.typeText = item.type == 1 ? 'Standard' : 'Non-Standard'
           item.status==1?item.isColorBlocked = 0:item.isColorBlocked=1;
          
        })        
      }
    )
      .catch(err => err)
  }

  showValueChanges(event) {
  
    
    switch(this.tabIndex){
      case 1:{
     
        
    this.form.newForm.controls['type'].valueChanges.subscribe(
      (val: any) => {
        if(val){
        let indexPrice = _.findIndex(this.subcategoryFormArr, { control_name: 'price' });
        let indexCategory = _.findIndex(this.subcategoryFormArr, { control_name: 'category_id' });
   
        
        if (val == '1') {
          if (indexPrice > -1) {
            this.subcategoryFormArr[indexPrice]['hideField'] = false;
            this.form.newForm.controls['price'].updateValueAndValidity();
          }
      
        }

        else {
          if (indexPrice > -1) {
            this.subcategoryFormArr[indexPrice]['hideField'] = true;
            this.form.newForm.controls['price'].updateValueAndValidity();
          }

        }
        this.getMasterDropdown('category').then(data=>{
          this.subcategoryFormArr[indexCategory]['options'] = data
        })
        .catch(err=>err)
      }
      })
      break;
    
    }

  }
  }

  getMasterDropdown(master){
    return new Promise((resolve,reject)=>{
      this.masterService.getMaster(master).then(
        (res:any)=>{
          resolve(res)
        }
      ).catch(
        (err)=>{
          reject()
        }
      )
    })
  }

  getDropdownData(masterType,type?){    
    let obj={};
    if(masterType=="sub_category"){
      obj= {'masterType':masterType,'category':type};
    }
    else{
      obj={"masterType":masterType};
    }
    return new Promise((resolve, reject) => {
      this.globalservice.getRequest('procurement/getDropdownData', obj).subscribe(
        (response: any) => {
   
          if (response && response.sc == 1) {

            _.each(response.result, item => {
              item.value = item.id && item.id.toString();
              item.label = masterType=="sub_category"?item.name+" ("+(item.type==2?"Non Standard":"Standard")+")":item.name;
            });
            let options = JSON.parse(JSON.stringify(response.result));
            if(masterType=="userlist"){
              this.categoryFormArr[_.findIndex(this.categoryFormArr, { control_name: 'initial_approver' })].options = options;
              this.userOptions=[...options];
            }
            else if(masterType=="vendor" && this.tabIndex==1){
              this.subcategoryFormArr[_.findIndex(this.subcategoryFormArr, { control_name: 'vendor1' })].options = options;
              this.subcategoryFormArr[_.findIndex(this.subcategoryFormArr, { control_name: 'vendor2' })].options = options;
              this.subcategoryFormArr[_.findIndex(this.subcategoryFormArr, { control_name: 'vendor3' })].options = options;
              this.vendorOptions=[...options];
           
            }
            else if(masterType=="vendor" && this.tabIndex==6){
              this.infraFromArr[_.findIndex(this.infraFromArr, { control_name: 'vendor1' })].options = options;
              this.infraFromArr[_.findIndex(this.infraFromArr, { control_name: 'vendor2' })].options = options;
              this.infraFromArr[_.findIndex(this.infraFromArr, { control_name: 'vendor3' })].options = options;
              
              this.vendorOptions=[...options];
            }            
            

            // if(masterType=="masterdata" && type=="location"){
            //   
            //   this.locationOptions=[...options];
            // }
            // else{
          
              
            //   this.formFieldDropdownArray[_.findIndex(this.formFieldDropdownArray, { control_name: masterType })].options = options;
            // }
          }
          // resolve();
        },
        (error: any) => {
          reject();
        }
      )
    });
  }

  getUserList() {
    return new Promise((resolve, reject) => {
      this.globalservice.getRequest('master/get-users').subscribe(
        (res: any) => {
          if (res && res.sc == 1) {
            this.userList = res.result;
            _.each(this.userList, item => {
              item.label = item.name + " " + '(' + item.email + ')';
              item.value = item.email;
            });
            
            // Update userOptions for headMaster form
            this.userOptions = _.filter(this.userList, item => item.status == 1);
            
            // Update headMasterFormArr email options
            if (this.headMasterFormArr) {
              const emailFieldIndex = _.findIndex(this.headMasterFormArr, { control_name: 'email' });
              if (emailFieldIndex !== -1) {
                this.headMasterFormArr[emailFieldIndex]['options'] = this.userOptions;
              }
            }
            
            resolve(this.userList);
          }
        },
        (err) => {
          reject(err);
        }
      );
    });
  }

  onEmailChange() {
    // Unsubscribe from previous subscription if exists
    if (this.emailSubscription) {
      this.emailSubscription.unsubscribe();
    }
    
    // Subscribe to email field changes
    if (this.form && this.form.newForm && this.form.newForm.controls["email"]) {
      this.emailSubscription = this.form.newForm.controls["email"].valueChanges.subscribe((selectedEmail: string) => {
        if (selectedEmail && selectedEmail.trim()) {
          const selectedUser = _.findWhere(this.userList, { email: selectedEmail.trim() });
          if (selectedUser) {
            // Auto-patch name field
            this.form.newForm.controls["name"].patchValue(selectedUser.name);
          } else {
            // Clear name field if no user found
            this.form.newForm.controls["name"].patchValue('');
          }
        }
      });
    }
  }


  downloadTemplate() {
    this.apihitting2=true;
    return new Promise((resolve, reject) => {
      this.globalservice.getRequest('master/get-subcategory-excel', {}).subscribe(
        (response: any) => {
          this.apihitting2=false;
          if (response && response.sc == 1 && response.result && response.result.length) {
            // let obj = Object.assign({},...response.result.map(key => ({[key]: ""})));
            // let jsonData = JSON.parse(JSON.stringify(obj));
            // ("obj iss",obj);
            // ("jsonData iss",jsonData);
            // let arr=[jsonData]

            
            this.excel.exportAsExcelFile(response.result, "File");
          }
          else {
            this.toaster.showToaster('error',"No data available for selected mall");
            return;
          }
          // resolve();
        },
        (error: any) => {
          reject();
        }
      )
    });
    // let jsonData=[{"category":"stationary","sub-category":"pen","vendor":"Sunshine IT Infra","preferred":"yes"}]
    // this.excel.exportAsExcelFile(jsonData, "File");
  }
  

onSelectFile(event){
    if(this.propertyAttachments && !this.propertyAttachments.length){
    if (event.target.files && event.target.files[0]) {
      _.each(event.target.files, eventList => {
        if (this.allowedFormats.indexOf(eventList.name.split('.')[eventList.name.split('.').length - 1].toLowerCase()) > -1) {
          if (eventList.size > 10485760) {
            return this.toaster.showToaster('error','file size is too large, allowed maximum size is 10 MB.');
          }
          else {
         
            this.propertyAttachments.push(eventList);
            
            this.fileDetails=this.propertyAttachments.length.toString()+" file(s) selected";
          }
        }
        else {
          this.toaster.showToaster('error',`Invalid file format.The allowed file formats are ${this.allowedFormats.toString()}`);
          eventList.target.files[0] = null;
        }
      });
    }
  }
  }
  
  remove(i){   
    if(this.propertyAttachments && this.propertyAttachments.length){
      this.propertyAttachments.splice(i,1); 
      this.propertyAttachments.length?this.fileDetails=this.propertyAttachments.length.toString()+" file(s) selected":this.fileDetails="Click to upload or Drag your files here for attachments.";   
    }
  }

onFormSubmit(){
    if(!this.propertyAttachments.length){
      return this.toaster.showToaster('error','Please upload atleast 1 file');
    }
      let formData = new FormData();
       
      _.each(this.propertyAttachments, item => {
        formData.append('file', item);
      });
      
      this.sweetAlert.confirm(`Are you sure you want to upload this file?`).then((value) => {
        this.apihitting = true;
        this.globalservice.fileSelected(formData, 'master/subcategory-excel-upload').then((res:any) => { 
          this.apihitting = false;
          if(res && res.sc==1){
            if(res.result && res.result && !res.result.length){
              this.toaster.showToaster('success','File uploaded successfully');
              this.propertyAttachments=[];
              this.displayMapper=false;
              this.assignFormArray('sub_category');
            }
            else if(res.result && res.result && res.result.length){
              let jsonData=res.result && res.result;              
              this.excel.exportAsExcelFile(jsonData, "Error");
              this.propertyAttachments=[];
              this.toaster.displayToaster('error','Please upload file with correct data, check error file for more info',true);
            }
          }
          else{
            this.toaster.showToaster('error','Please upload file with correct data');
                  this.propertyAttachments=[];
          }
        }).catch((err) => {
          this.apihitting = false;
          this.toaster.showToaster('error','Please upload file with correct data');
                  this.propertyAttachments=[];

        });

      }).catch((value) => {
        this.apihitting = false;
      });
  }

  onUploaderCancelClick(event){
    this.propertyAttachments=[];
    this.displayMapper=false;
  }

}



