import { Component, OnInit, ViewChild } from "@angular/core";

import { Validators } from "@angular/forms";
import { GlobalService } from "src/app/core/services/global/global.service";
import { ToasterService } from "src/app/core/services/toaster/toaster.service";
import * as _ from "underscore";
import * as moment from "moment";
import { Router } from "@angular/router";
import { SweetAlertService } from "src/app/core/services/sweetalert/sweetalert.service";
import { MasterService } from "src/app/core/services/master/master.service";
import { ExcelService } from "src/app/core/services/excel/excel.service";
import * as XLSX from "xlsx";
import { MenuItem } from "primeng/api";
import { AngularEditorConfig } from "@kolkov/angular-editor";
import {
  MatDialog,
  MatDialogRef,
  MAT_DIALOG_DATA,
} from "@angular/material/dialog";
@Component({
  selector: "app-assets",
  templateUrl: "./assets.component.html",
  styleUrls: ["./assets.component.scss"],
})
export class AssetsComponent implements OnInit {
  tabIndex: number = 0;
  collapsed = false;
  items: MenuItem[];
  tabledata: any;
  formArr: any[];
  allocationColumn: any[];
  deallocationColumn: any[];
  assetMasterColumn: any[];
  retiredColumn: any[];
  appHistoryColumn: any[];
  tableData: any ;
  apihitting: boolean;
  @ViewChild("form") form: any;
  @ViewChild("form1") form1: any;
  @ViewChild("form2") form2: any;
  formArrAllocation: any = [];
  display: boolean;
  assetAllocation: boolean;
  deallocation: boolean;
  deAllocation: boolean;
  retired: boolean;
  tabledataAll: any;
  asset_id : any;
  formArr1: any = [];
  formArr2: any = [];
  id : any;
  formArr3: any = [];
  formArr4: any = [];
  formArr5: any = [];
  formArr6: any = [];
  assetDetails: any = [];
  companyOptions: any = [];
  allocationDetails: any;
  ApprovalData = [];
  headerData = [];
  deallocationData: any;
  assetMaster: any;
  retiredData: any;
  allocationForm: boolean;
  approvalsHistory: boolean;
  showBtn : boolean;

  constructor(
    private globalService: GlobalService,
    private router: Router,
    private toaster: ToasterService,
    private sweetAlert: SweetAlertService,
    private masterService: MasterService,
    private excel: ExcelService,
    public dialog: MatDialog
  ) {
    this.initializeForm();
    this.getColumns();
    if (this.tabIndex == 0) {
      this.getTableData(event);
    }
    if (this.tabIndex ==2 ){
      this.showBtn = false
    }
  }
   
  ngOnInit(): void {
    this.initializeForm();
    this.getColumns();
    this.items = [
      {
        label: "Personal",
      },
      {
        label: "Seat",
        routerLink: "seat",
      },
      {
        label: "Payment",
        routerLink: "payment",
      },
      {
        label: "Confirmation",
        routerLink: "confirmation",
      },
    ];
  }
  getMasterDropdown(master) {
    return new Promise((resolve, reject) => {
      this.masterService.getMaster(master).then(
        (res: any) => {
          resolve(res)
          console.log(res , 'ressssssssssssss')
        }
      ).catch(
        (err) => {
          reject()
        }
      )
    })
  }
  getColumns() {
    this.allocationColumn = [
      // {
      //   label: 'Employee ID',
      //   columnKeyLabel: 'empid',
      //   columnKeyId: 'value',
      //   filterType: 'input',
      //   filterKey: 'name',
      // },
      {
        label: "Asset Name",
        columnKeyLabel: "name",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Type",
        columnKeyLabel: "type",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Order Id",
        columnKeyLabel: "order_id",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Requested By",
        columnKeyLabel: "requested_by",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Allocated to",
        columnKeyLabel: "allocated_to",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Manufacturer",
        columnKeyLabel: "manufacturer",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Model Number",
        columnKeyLabel: "model_number",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Purchase Date",
        columnKeyLabel: "purchase_date",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Insured By",
        columnKeyLabel: "insured_by",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Insured From",
        columnKeyLabel: "insured_from",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Insured To",
        columnKeyLabel: "insured_to",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Warrany exp date",
        columnKeyLabel: "warranty_expiry_date",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "End of Life",
        columnKeyLabel: "eol_date",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
     
    ];
    this.deallocationColumn = [
      // {
      //   label: 'Employee ID',
      //   columnKeyLabel: 'empid',
      //   columnKeyId: 'value',
      //   filterType: 'input',
      //   filterKey: 'name',
      // },
      {
        label: "Asset Name",
        columnKeyLabel: "name",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Type",
        columnKeyLabel: "type",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Order Id",
        columnKeyLabel: "order_id",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Requested By",
        columnKeyLabel: "requested_by",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Manufacturer",
        columnKeyLabel: "manufacturer",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Purchase Date",
        columnKeyLabel: "purchase_date",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Model Number",
        columnKeyLabel: "model_number",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
     
    ];
    this.assetMasterColumn = [
      // {
      //   label: 'Employee ID',
      //   columnKeyLabel: 'empid',
      //   columnKeyId: 'value',
      //   filterType: 'input',
      //   filterKey: 'name',
      // },
      {
        label: "Asset Id",
        columnKeyLabel: "asset_id",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
        isClickable: true 
      },
      {
        label: " Asset Type",
        columnKeyLabel: "type",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
        
      },
      {
        label: "Asset Name",
        columnKeyLabel: "name",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Manufacturer",
        columnKeyLabel: "manufacturer",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Model Number",
        columnKeyLabel: "model_number",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Serial Number",
        columnKeyLabel: "serial_number",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Key Configuration",
        columnKeyLabel: "configs",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Date of Purchase",
        columnKeyLabel: "purchase_date",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Working Status",
        columnKeyLabel: "working_status",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "EOL Date",
        columnKeyLabel: "eol_date",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Residue Value",
        columnKeyLabel: "residue_value",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Purchase Type",
        columnKeyLabel: "purchase_type",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Insured By",
        columnKeyLabel: "insured_by",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Insured From",
        columnKeyLabel: "insured_from",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Insured To",
        columnKeyLabel: "insured_to",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Supplier Name",
        columnKeyLabel: "order_id",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Warranty Type",
        columnKeyLabel: "warranty_type",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "AMC Vendor",
        columnKeyLabel: "amc_vendor",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "AMC Expiry Date",
        columnKeyLabel: "order_id",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Order Id",
        columnKeyLabel: "order_id",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Status",
        columnKeyLabel: "status",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Allocated to",
        columnKeyLabel: "allocated_to",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Employee Id",
        columnKeyLabel: "employee_id",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Employee email",
        columnKeyLabel: "employee_email",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Company",
        columnKeyLabel: "company_name",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Allocation Type",
        columnKeyLabel: "allocation_type",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Department",
        columnKeyLabel: "department",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Outsourced",
        columnKeyLabel: "outsourced_resource",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Allocation",
        columnKeyLabel: "allocation_approved_at",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Asset Location",
        columnKeyLabel: "asset_location",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Main Location",
        columnKeyLabel: "main_location",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Sub Location",
        columnKeyLabel: "sub_location",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
     
    ];
    this.retiredColumn = [
      // {
      //   label: 'Employee ID',
      //   columnKeyLabel: 'empid',
      //   columnKeyId: 'value',
      //   filterType: 'input',
      //   filterKey: 'name',
      // },
      {
        label: "Asset Name",
        columnKeyLabel: "name",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Type",
        columnKeyLabel: "type",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Order Id",
        columnKeyLabel: "order_id",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Manufacturer",
        columnKeyLabel: "manufacturer",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Model Number",
        columnKeyLabel: "model_number",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Purchase Date",
        columnKeyLabel: "purchase_date",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Insured By",
        columnKeyLabel: "insured_by",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Insured From",
        columnKeyLabel: "insured_from",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Insured To",
        columnKeyLabel: "insured_to",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Warrany exp date",
        columnKeyLabel: "warranty_expiry_date",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "End of Life",
        columnKeyLabel: "eol_date",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
     
    ];
    this.appHistoryColumn = [
      // {
      //   label: 'Employee ID',
      //   columnKeyLabel: 'empid',
      //   columnKeyId: 'value',
      //   filterType: 'input',
      //   filterKey: 'name',
      // },
      {
        label: "Asset Name",
        columnKeyLabel: "id",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Type",
        columnKeyLabel: "type",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Order Id",
        columnKeyLabel: "order_id",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Manufacturer",
        columnKeyLabel: "manufacturer",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      }, 
      {
        label: "Manufacturer",
        columnKeyLabel: "manufacturer",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      }, 
    ];
  }
  editorConfig: AngularEditorConfig = {
    spellcheck: true,
    editable: false,
    height: "auto",
    minHeight: "0",
    maxHeight: "auto",
    width: "auto",
    minWidth: "0",
    translate: "yes",
    enableToolbar: false,
    showToolbar: false,
    placeholder: "Enter Po Number",
    defaultParagraphSeparator: "",
    defaultFontName: "",
    defaultFontSize: "",
    
    
    uploadUrl: "v1/image",
    uploadWithCredentials: false,
    sanitize: true,
    toolbarPosition: "top",
    toolbarHiddenButtons: [],
  };
  initializeForm() {
    (this.formArr1 = [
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
        label: "Asset Name",
        placeholder: "Asset Name",
        control_name: "name",
        inputType: "input",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Asset Type",
        placeholder: "Asset Type",
        control_name: "type",
        inputType: "input",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
     
      {
        label: "Manufacturer",
        placeholder: "Manufacturer",
        control_name: "manufacturer",
        inputType: "input",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Model Number",
        placeholder: "Model Number",
        control_name: "model_number",
        inputType: "input",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Serial No",
        placeholder: "Serial Number",
        control_name: "serial_number",
        inputType: "input",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Key Confuguration",
        placeholder: "Key Configuration",
        control_name: "configs",
        inputType: "input",
        validations: [Validators.required],
        field_width: "col-md-3",
      },

      {
        label: "Date of Purchase",
        placeholder: "End of life date",
        control_name: "purchase_date",
        inputType: "datepicker",
        validations: [Validators.required],
        field_width: "col-md-3",
      },

      {
        label: "Working Status",
        placeholder: "Level",
        control_name: "working_status",
        inputType: "single-select",
        options: [
          { label: "Working", value: "1" },
          { label: "Not Working", value: "2" },
        ],
        validations: [Validators.required],
        field_width: "col-md-3",
      },

      {
        label: "End of Life Date",
        placeholder: "End of life date",
        control_name: "eol_date",
        inputType: "datepicker",
        validations: [Validators.required],

        field_width: "col-md-3",
      },

      {
        label: "Residue Value",
        placeholder: "Level",
        control_name: "residue_value",
        inputType: "input",

        validations: [Validators.required],
        field_width: "col-md-3",
      },

      {
        label: "Purchase Type",
        placeholder: "Level",
        control_name: "purchase_type",
        inputType: "single-select",
        options: [
          { label: "Owned", value: "1" },
          { label: "Lease", value: "2" },
          { label: "Rental", value: "3" },
          { label: "Subscription", value: "4" },
        ],
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Insured By",
        placeholder: "Level",
        control_name: "insured_by",
        inputType: "input",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Insured From",
        placeholder: "Role",
        control_name: "insured_from",
        inputType: "datepicker",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Insured to",
        placeholder: "Level",
        control_name: "insured_to",
        inputType: "datepicker",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
    ]),
    (this.formArr2 = [
      {
        label: "Supplier Name",
        placeholder: "Name",
        control_name: "vendor_name",
        inputType: "input",
      
     
        // validations: [Validators.required, Validators.maxLength(100)],
        field_width: "col-md-3",
      },
      {
        label: "Waranty Type",
        placeholder: "Name",
        control_name: "warranty_type",
        inputType: "single-select",

        options: [
          { label: "AMC", value: "1" },
          { label: "Manufacture", value: "2" },
        ],
        // validations: [Validators.required, Validators.maxLength(100)],
        field_width: "col-md-3",
      },
      {
        label: "AMC vendor",
        placeholder: "Name",
        control_name: "amc_vendor",
        inputType: "input",
         hideField : false ,
        // validations: [Validators.required, Validators.maxLength(100)],
        field_width: "col-md-3",
      },
      {
        label: "AMC Expiry date",
        placeholder: "Name",
        control_name: "warranty_expiry_date",
        inputType:"datepicker",
        
        // validations: [Validators.required, Validators.maxLength(100)],
        field_width: "col-md-3",
      },
  
      {
        label: "Order ID",
        placeholder: "Name",
        control_name: "order_id",
        inputType: "input",

        // validations: [Validators.required, Validators.maxLength(100)],
        field_width: "col-md-3",
      }
      
    ]),
    (this.formArr3 = [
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
        label: "Status",
        placeholder: "Name",
        control_name: "status",
        inputType: "single-select",
        options: [
          { label: "In Stock", value: "1" },
          { label: "In Use", value: "2" },
        ],
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: "col-md-3",
      },
      {
        label: "Allocated to",
        placeholder: "Email",
        control_name: "allocated_to",
        inputType: "input",

        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Employee Id",
        placeholder: "Employee ID",
        control_name: "employee_id",
        inputType: "number",

        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "User email Id",
        placeholder: "Email",
        control_name: "employee_email",
        inputType: "input",

        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: 'Company',
        placeholder: 'Company',
        control_name: 'company',
        inputType: 'single-select',
        options: [],
        validations: [Validators.required],
        field_width: 'col-md-3'
      },

      {
        label: "Deparment",
        placeholder: "Level",
        control_name: "department",
        inputType: "input",

        validations: [
          Validators.required,
          Validators.min(1),
          Validators.max(10),
        ],
        field_width: "col-md-3",
      },

      {
        label: "Allocation type",
        placeholder: "Level",
        control_name: "allocation_type",
        inputType: "single-select",
        options: [
          { label: "Self", value: "1" },
          { label: "Outsourced", value: "2" },
        ],
        validations: [
          Validators.required,
          Validators.min(1),
          Validators.max(10),
        ],
        field_width: "col-md-3",
      },

      {
        label: "Outsourced Resourse",
        placeholder: "Level",
        control_name: "outsourced_resource",
        inputType: "input",
    
        field_width: "col-md-3",
      },

      {
        label: "Allocation",
        placeholder: "Level",
        control_name: "date",
        inputType: "datepicker",
        validations: [
          Validators.required,
          Validators.min(1),
          Validators.max(10),
        ],
        field_width: "col-md-3",
      },
      {
        label: "Asset Location",
        placeholder: "Level",
        control_name: "asset_location",
        inputType: "input",

        validations: [
          Validators.required,
          Validators.min(1),
          Validators.max(50),
        ],
        field_width: "col-md-3",
      },

      {
        label: "Main location",
        placeholder: "Level",
        control_name: "main_location",
        inputType: "input",

        validations: [
          Validators.required,
          Validators.min(1),
          Validators.max(50),
        ],
        field_width: "col-md-3",
      },

      {
        label: "Sub Location",
        placeholder: "Level",
        control_name: "sub_location",
        inputType: "input",

        validations: [
          Validators.required,
          Validators.min(1),
          Validators.max(50),
        ],
        field_width: "col-md-3",
      },
    ]);
    (this.formArr4 = [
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
        label: "Asset Type",
        placeholder: "Asset Type",
        control_name: "type",
        inputType: "editor",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Manufacturer",
        placeholder: "Manufacturer",
        control_name: "manufacturer",
        inputType: "editor",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Model Number",
        placeholder: "Model Number",
        control_name: "model_number",
        inputType: "editor",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Serial No",
        placeholder: "Serial Number",
        control_name: "serial_number",
        inputType: "editor",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Key Confuguration",
        placeholder: "Key Configuration",
        control_name: "configs",
        inputType: "editor",
        validations: [Validators.required],
        field_width: "col-md-3",
      },

      {
        label: "Date of Purchase",
        placeholder: "End of life date",
        control_name: "purchase_date",
        inputType: "editor",
        validations: [Validators.required],
        field_width: "col-md-3",
      },

      {
        label: "Working Status",
        placeholder: "Level",
        control_name: "working_status",
        inputType: "editor",
        options: [
          { label: "Working", value: "1" },
          { label: "Not Working", value: "2" },
        ],
        validations: [Validators.required],
        field_width: "col-md-3",
      },

      {
        label: "End of Life Date",
        placeholder: "End of life date",
        control_name: "eol_date",
        inputType: "editor",
        validations: [Validators.required],

        field_width: "col-md-3",
      },

      {
        label: "Residue Value",
        placeholder: "Level",
        control_name: "residue_value",
        inputType: "editor",

        validations: [Validators.required],
        field_width: "col-md-3",
      },

      {
        label: "Purchase Type",
        placeholder: "Level",
        control_name: "purchase_type",
        inputType: "editor",
        options: [
          { label: "Owned", value: "1" },
          { label: "Lease", value: "2" },
          { label: "Rental", value: "3" },
          { label: "Subscription", value: "4" },
        ],
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Insured By",
        placeholder: "Level",
        control_name: "insured_by",
        inputType: "editor",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Insured From",
        placeholder: "Role",
        control_name: "insured_from",
        inputType: "editor",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "PO Date",
        placeholder: "Name",
        control_name: "insured_to",
        inputType: "editor",

        validations: [Validators.required, Validators.maxLength(100)],
        field_width: "col-md-3",
      },
    ]),
    (this.formArr5 = [
      {
        label: "Supplier Name",
        placeholder: "Name",
        control_name: "vendor_name",
        inputType: "editor",
      
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: "col-md-3",
      },
      {
        label: "Waranty Type",
        placeholder: "Name",
        control_name: "warranty_type",
        inputType: "editor",

        options: [
          { label: "AMC", value: "1" },
          { label: "Manufacture", value: "2" },
        ],
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: "col-md-3",
      },
      {
        label: "AMC vendor",
        placeholder: "Name",
        control_name: "amc_vendor",
        inputType: "editor",

        validations: [Validators.required, Validators.maxLength(100)],
        field_width: "col-md-3",
      },
      {
        label: "AMC Expiry date",
        placeholder: "Name",
        control_name: "warranty_expiry_date",
        inputType: "editor",

        validations: [Validators.required, Validators.maxLength(100)],
        field_width: "col-md-3",
      },
      {
        label: "Order ID",
        placeholder: "Name",
        control_name: "order_id",
        inputType: "editor",

        validations: [Validators.required, Validators.maxLength(100)],
        field_width: "col-md-3",
      }
    ]),
    (this.formArr6 = [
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
        label: "Status",
        placeholder: "Name",
        control_name: "status",
        inputType: "editor",
        options: [
          { label: "In Stock", value: "1" },
          { label: "In Use", value: "2" },
        ],
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: "col-md-3",
      },
      {
        label: "Allocated to",
        placeholder: "Email",
        control_name: "allocated_to",
        inputType: "editor",

        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Employee Id",
        placeholder: "Employee ID",
        control_name: "employee_id",
        inputType: "editor",

        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "User email Id",
        placeholder: "Email",
        control_name: "employee_email",
        inputType: "editor",

        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Company name",
        placeholder: "Level",
        control_name: 'company_name',
      inputType: 'editor',
      
      

        validations: [
          Validators.required,
          Validators.min(1),
          Validators.max(10),
        ],
        field_width: "col-md-3",
      },

      {
        label: "Deparment",
        placeholder: "Level",
        control_name: "department",
        inputType: "editor",

        validations: [
          Validators.required,
          Validators.min(1),
          Validators.max(10),
        ],
        field_width: "col-md-3",
      },

      {
        label: "Allocation type",
        placeholder: "Level",
        control_name: "allocation_type",
        inputType: "editor",
        options: [
          { label: "Self", value: "1" },
          { label: "Outsourced", value: "2" },
        ],
        validations: [
          Validators.required,
          Validators.min(1),
          Validators.max(10),
        ],
        field_width: "col-md-3",
      },

      {
        label: "Outsourced Resourse",
        placeholder: "Level",
        control_name: "outsourced_resource",
        inputType: "editor",
        validations: [
          Validators.required,
          Validators.min(1),
          Validators.max(10),
        ],
        field_width: "col-md-3",
      },

      {
        label: "Allocation",
        placeholder: "Level",
        control_name: "date",
        inputType: "editor",
        validations: [
          Validators.required,
          Validators.min(1),
          Validators.max(10),
        ],
        field_width: "col-md-3",
      },
      {
        label: "Asset Location",
        placeholder: "Level",
        control_name: "asset_location",
        inputType: "editor",

        validations: [
          Validators.required,
          Validators.min(1),
          Validators.max(50),
        ],
        field_width: "col-md-3",
      },

      {
        label: "Main location",
        placeholder: "Level",
        control_name: "main_location",
        inputType: "editor",

        validations: [
          Validators.required,
          Validators.min(1),
          Validators.max(50),
        ],
        field_width: "col-md-3",
      },

      {
        label: "Sub Location",
        placeholder: "Level",
        control_name: "sub_location",
        inputType: "editor",

        validations: [
          Validators.required,
          Validators.min(1),
          Validators.max(50),
        ],
        field_width: "col-md-3",
      },
    ]);
      this.formArrAllocation = [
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
          label: "Status",
          placeholder: "Name",
          control_name: "use_status",
          inputType: "single-select",
          options: [
            { label: "In Stock", value: "1" },
            { label: "In Use", value: "2" },
          ],
          validations: [Validators.required, Validators.maxLength(100)],
          field_width: "col-md-3",
        },
        {
          label: "Allocated to",
          placeholder: "Email",
          control_name: "allocated_to",
          inputType: "input",
  
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Employee Id",
          placeholder: "Employee ID",
          control_name: "employee_id",
          inputType: "number",
  
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "User email Id",
          placeholder: "Email",
          control_name: "employee_email",
          inputType: "input",
  
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Company name",
          placeholder: "Level",
          control_name: "company_name",
          inputType: "input",
  
          validations: [
            Validators.required,
            Validators.min(1),
            Validators.max(10),
          ],
          field_width: "col-md-3",
        },
  
        {
          label: "Deparment",
          placeholder: "Level",
          control_name: "deparment",
          inputType: "input",
  
          validations: [
            Validators.required,
            Validators.min(1),
            Validators.max(10),
          ],
          field_width: "col-md-3",
        },
  
        {
          label: "Allocation type",
          placeholder: "Level",
          control_name: "allocation_type",
          inputType: "single-select",
          options: [
            { label: "Self", value: "1" },
            { label: "Outsourced", value: "2" },
          ],
          validations: [
            Validators.required,
            Validators.min(1),
            Validators.max(10),
          ],
          field_width: "col-md-3",
        },
  
        {
          label: "Outsourced Resourse",
          placeholder: "Level",
          control_name: "outsourced_resource",
          inputType: "input",
          validations: [
            Validators.required,
            Validators.min(1),
            Validators.max(10),
          ],
          field_width: "col-md-3",
        },
  
        {
          label: "Allocation",
          placeholder: "Level",
          control_name: "date",
          inputType: "datepicker",
          validations: [
            Validators.required,
            Validators.min(1),
            Validators.max(10),
          ],
          field_width: "col-md-3",
        },
        {
          label: "Asset Location",
          placeholder: "Level",
          control_name: "asset_location",
          inputType: "input",
  
          validations: [
            Validators.required,
            Validators.min(1),
            Validators.max(50),
          ],
          field_width: "col-md-3",
        },
  
        {
          label: "Main location",
          placeholder: "Level",
          control_name: "main_location",
          inputType: "input",
  
          validations: [
            Validators.required,
            Validators.min(1),
            Validators.max(50),
          ],
          field_width: "col-md-3",
        },
  
        {
          label: "Sub Location",
          placeholder: "Level",
          control_name: "sub_location",
          inputType: "input",
  
          validations: [
            Validators.required,
            Validators.min(1),
            Validators.max(50),
          ],
          field_width: "col-md-3",
        },
      ];
  }
  getTableData(event) {
    return new Promise((resolve, reject) => {
      this.globalService.getRequestWithParams("/asset" , { type : 'approve_allocation'}).subscribe(
        (response: any) => {
          console.log(response, "mayur");
          if (
            response &&
            response.sc == 1 &&
            response.result &&
            response.result.length
          ) {
            _.each(response.result, (item) => {
              item["typename"] = item.type == 1 ? "Standard" : "Non-Standard";
              item.header_id = item.id;
              item.created_at =
                item.created_at && moment(item.created_at).format("DD-MM-YYYY");
              // item.raised_date =item.raised_date && moment(item.raised_date).format("DD-MM-YYYY");
              // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY HH:mm:ss");
              // item.total_amount=item.total_amount && this.indCur.transform(item.total_amount);
              item.approvar_level_id == 7 ||
              item.approvar_level_id == 8 ||
              item.approvar_level_id == 9
                ? (item.isColorYellow = 1)
                : (item.isColorBlocked = 0);
              item.actionOptions = [
                {
                  icon: "fa fa-plus-circle",
                  label: "Approve Allocation",
                  color: "rgb(121, 172, 228)",
                },
               
              ];
              this.getMasterDropdown('company').then(data => {
                data = _.filter(data, item => {
                  return item.status == 1
                });
                this.companyOptions = data;
                console.log(this.companyOptions , 'company')
                let indexCompany = _.findIndex(this.formArr3, { control_name: 'company' });
                this.formArr3[indexCompany]['options'] = data
              })
            });

            this.allocationDetails = response.result;
          }
        },
        (error: any) => {
          reject();
        }
      );
    });
  }
  getTableData1(event) {
    return new Promise((resolve, reject) => {
      this.globalService.getRequestWithParams("asset" , { type : 'approve_deallocation'}).subscribe(
        (response: any) => {
          console.log(response, "mayur");
          if (
            response &&
            response.sc == 1 &&
            response.result &&
            response.result.length
          ) {
            _.each(response.result, (item) => {
              item["typename"] = item.type == 1 ? "Standard" : "Non-Standard";
              item.header_id = item.id;
              item.created_at =
                item.created_at && moment(item.created_at).format("DD-MM-YYYY");
              // item.raised_date =item.raised_date && moment(item.raised_date).format("DD-MM-YYYY");
              // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY HH:mm:ss");
              // item.total_amount=item.total_amount && this.indCur.transform(item.total_amount);
              item.approvar_level_id == 7 ||
              item.approvar_level_id == 8 ||
              item.approvar_level_id == 9
                ? (item.isColorYellow = 1)
                : (item.isColorBlocked = 0);
              item.actionOptions = [
                {
                  icon: "fa fa-plus-circle",
                  label: "deAllocate",
                  color: "rgb(121, 172, 228)",
                },
               
              ];
            });

            this.deallocationData = response.result;
          }
        },
        (error: any) => {
          reject();
        }
      );
    });
  }

  onClickingCell(event){
    if(event && event.column && event.column.columnKeyLabel == 'asset_id'){
     
      
      this.approvalsHistory = true;
      
      this.globalService.getRequestWithParams("asset/" + this.asset_id + "/allocation-history").subscribe(
        (response: any) => {
          console.log(response, "mayur");
          

            this.ApprovalData = response.result.asset_allocations;
         
        
        },
    
      );
      this.globalService.getRequestWithParams("asset/" + this.asset_id + "/allocation-history").subscribe(
        (response: any) => {
          console.log(response, "mayur");
          

            this.headerData = response.result;
         
        
        },
    
      );
      // this.router.navigate([`/procurement/approve-request/${id}/${type}/${status}/${userid}`]);
    }
  
  }
  
  getTableData3(event) {
    return new Promise((resolve, reject) => {
      this.globalService.getRequestWithParams("asset" , { type : 'asset_master'}).subscribe(
        (response: any) => {
          console.log(response, "mayur");
          if (
            response &&
            response.sc == 1 &&
            response.result &&
            response.result.length
          ) {
            
            console.log(response.result.asset_id , 'art')
            _.each(response.result, (item) => {
              item["typename"] = item.type == 1 ? "Standard" : "Non-Standard";
              item["working_status"] = item.working_status == 1 ? "Working" : "Not Working";
              item["purchase_type"]=item.type==1?"Owned": item.type == 2? "Lease" : item.type == 3? "Rental" : "Subscription";
              item["status"]=item.type==1?"In Stock":"In Use";
              item["warranty_type"]=item.type==1?"AMC":"Manufacturer";
              item["allocation_type"]=item.type==1?"Self":"Outsourced";
              item.header_id = item.id;
              item.created_at =
              this.asset_id = item.asset_id;
              console.log(item.asset_id , 'assetIDMayur')
                item.created_at && moment(item.created_at).format("DD-MM-YYYY");
              // item.raised_date =item.raised_date && moment(item.raised_date).format("DD-MM-YYYY");
              // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY HH:mm:ss");
              // item.total_amount=item.total_amount && this.indCur.transform(item.total_amount);
              item.approvar_level_id == 7 ||
              item.approvar_level_id == 8 ||
              item.approvar_level_id == 9
                ? (item.isColorYellow = 1)
                : (item.isColorBlocked = 0);
              item.actionOptions = [
                {
                  icon: "fa fa-check-circle",
                  label: "Allocate",
                  color: "#94d3ac",
                },
                {
                  icon: "fa fa-times-circle",
                  label: "Deallocate",
                  color: "#e89da2",
                },
               
              ];
            });

            this.assetMaster = response.result;
          }
        },
        (error: any) => {
          reject();
        }
      );
    });
  }
  getTableData2(event) {
    return new Promise((resolve, reject) => {
      this.globalService.getRequestWithParams("asset" , { type : 'retired'}).subscribe(
        (response: any) => {
          console.log(response, "mayur");
          if (
            response &&
            response.sc == 1 &&
            response.result &&
            response.result.length
          ) {
            _.each(response.result, (item) => {
              item["typename"] = item.type == 1 ? "Standard" : "Non-Standard";
              item.header_id = item.id;
              item.created_at =
                item.created_at && moment(item.created_at).format("DD-MM-YYYY");
              // item.raised_date =item.raised_date && moment(item.raised_date).format("DD-MM-YYYY");
              // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY HH:mm:ss");
              // item.total_amount=item.total_amount && this.indCur.transform(item.total_amount);
              item.approvar_level_id == 7 ||
              item.approvar_level_id == 8 ||
              item.approvar_level_id == 9
                ? (item.isColorYellow = 1)
                : (item.isColorBlocked = 0);
              item.actionOptions = [
                {
                  icon: "far fa-eye",
                  label: "View",
                  color: "rgb(121, 172, 228)",
                },
              
              ];
            });

            this.retiredData = response.result;
          }
        },
        (error: any) => {
          reject();
        }
      );
    });
  }

  
  allocateAsset(e) {
    this.assetDetails = this.form.newForm && this.form.newForm.value;

    this.apihitting = true;
    this.sweetAlert
      .confirm(`Are you sure you want to Send this request?`)
      .then((value) => {
        // subcategory_id: this.data[0].subcategory_id , header_id: this.data[0].id ,
        this.globalService
          .postRequest("asset", this.assetDetails)
          .subscribe((response: any) => {
            if (response && response.sc == 1) {
              this.apihitting = false;
              this.toaster.showToaster(
                "success",
                "Allocate asset successfully"
              );
              //  this.router.navigate([`/po/`]);

              // resolve();
            }
          });
      })
      .catch((value) => {});
  }
  onCancelClick(event) {
    this.display = false,
    this.deAllocation = false,
    this.retired = false

  }

  showValueChanges(event) {}
  addasset(event) {}
  addAllocate(event) {
    console.log(event.rowData , 'eventrow')
    if (this.form && this.form.newForm ) {
      this.assetDetails = this.form.newForm && this.form.newForm.value;
      const asset1 = this.form.newForm.value;
      const asset2 = this.form1.newForm.value;
      const asset3 = this.form2.newForm.value;

      let obj = {
        ...asset1,
        ...asset2,
        ...asset3,
      };
      
      this.apihitting = true;
      this.sweetAlert
        .confirm(`Are you sure you want to Send this request?`)
        .then((value) => {
          // subcategory_id: this.data[0].subcategory_id , header_id: this.data[0].id ,
          this.globalService
            .putRequest("asset/" + this.id + '/approve-allocation' , obj )
            .subscribe((response: any) => {
              if (response && response.sc == 1) {
                this.apihitting = false;
                this.toaster.showToaster(
                  "success",
                  "Allocate asset successfully"
                );
                //  this.router.navigate([`/po/`]);
                window.location.reload();

                // resolve();
              }
            });
        })
        .catch((value) => {});
    }
  }
  deAllocate(e) {
    if (this.form && this.form.newForm ) {
      this.assetDetails = this.form.newForm && this.form.newForm.value;
      const asset1 = this.form.newForm.value;
      const asset2 = this.form1.newForm.value;
      const asset3 = this.form2.newForm.value;

      let obj = {
        ...asset1,
        ...asset2,
        ...asset3,
      };
      this.apihitting = true;
      this.sweetAlert
        .confirm(`Are you sure you want to Send this request?`)
        .then((value) => {
          // subcategory_id: this.data[0].subcategory_id , header_id: this.data[0].id ,
          this.globalService
            .putRequest("asset/" + this.id + '/approve-deallocation' , obj)
            .subscribe((response: any) => {
              if (response && response.sc == 1) {
                this.apihitting = false;
                this.toaster.showToaster(
                  "success",
                  " DeAllocate asset successfully"
                );
                //  this.router.navigate([`/po/`]);
                 window.location.reload();

                // resolve();
              }
            });
        })
        .catch((value) => {});
    }
  }
  Deallocate(e) {

    // this.assetDetails = this.form.newForm && this.form.newForm.value;
    const asset1 = this.form.newForm.value;
    const asset2 = this.form1.newForm.value;
    const asset3 = this.form2.newForm.value;

    let obj = {
      ...asset1,
      ...asset2,
      ...asset3,
    };
    this.apihitting = true;
    this.sweetAlert
      .confirm(`Are you sure you want to Send this request?`)
      .then((value) => {
        // subcategory_id: this.data[0].subcategory_id , header_id: this.data[0].id ,
        this.globalService
          .putRequest("asset/" + this.id + '/deallocate' , obj)
          .subscribe((response: any) => {
            if (response && response.sc == 1) {
              this.apihitting = false;
              this.toaster.showToaster(
                "success",
                " DeAllocate asset successfully"
              );
              //  this.router.navigate([`/po/`]);
               window.location.reload();

              // resolve();
            }
          });
      })
      .catch((value) => {});
  
}

allocateAssetMaster(e) {
  this.assetDetails = this.form.newForm && this.form.newForm.value;
  const asset1 = this.form.newForm.value;
  const asset2 = this.form1.newForm.value;
  const asset3 = this.form2.newForm.value;

  let obj = {
    ...asset1,
    ...asset2,
    ...asset3,
  };
    console.log(obj , 'objectcheck')
    
  this.apihitting = true;
  this.sweetAlert
    .confirm(`Are you sure you want to Send this request?`)
    .then((value) => {
      // subcategory_id: this.data[0].subcategory_id , header_id: this.data[0].id ,
      this.globalService
        .postRequest("asset/" + this.id + '/allocate', obj)
        .subscribe((response: any) => {
          if (response && response.sc == 1) {
            this.apihitting = false;
            this.toaster.showToaster(
              "success",
              "Allocate asset successfully"
            );
            //  this.router.navigate([`/po/`]);
            window.location.reload();
            // resolve();
          }
        });
    })
    .catch((value) => {});
}
  onActionClick(event) {
    console.log("event iss", event.rowData);
         this.id = event.rowData.id
    if (event && event.action && event.action.label == "Approve Allocation") {
      this.display = true;

        this.globalService.getRequestWithParams("asset/" + event.rowData.id ).subscribe(
          (response: any ,) => {
            console.log(response, "mayur");
            if(response && response.sc==1 && response.result && response.result.length){ 
              _.each(response.result,item =>{
                // item["working_status"]=item.type==1?"Working":"Non Working";
                // item["warranty_type"]=item.type==1?"AMC":"Manufacture";
                // item["purchase_type"]=item.type==1?"Owned": item.type == 2? "Lease" : item.type == 3? "Rental" : "Subscription";
                // item["status"]=item.type==1?"In Stock":"In Use";
                // item["allocation_type"]=item.type==1?"Self":"Outsourced";
               });  
            
            
            }
            console.log(event.rowData, "roeowowowo");
            response.result[0] = _.omit(response.result[0]);
            for (var key in response.result[0]) {
              response.result[0][key] =
              response.result[0][key] && response.result[0][key].toString();
            }
            console.log(event.rowData, this.form, "hhhhh");
      
            setTimeout(() => {
              this.form.newForm.patchValue(response.result[0]);
              this.form1.newForm.patchValue(response.result[0]);
              this.form2.newForm.patchValue(response.result[0]);
              this.form1.newForm.controls["warranty_type"].valueChanges.subscribe(
                (val) => {
                  console.log( val, 'value1234')
              if ( val == 2 ) {
                this.formArr2[
                  _.findIndex(this.formArr2, {
                    control_name: "amc_vendor",
                  })
                ].hideField = true;
               } else {
                this.formArr2[
                  _.findIndex(this.formArr2, {
                    control_name: "amc_vendor",
                  })
                ].hideField = false;
               }
               
                }
              )
              this.form2.newForm.controls["allocation_type"].valueChanges.subscribe(
                (val) => {
                  console.log( val, 'value1234')
              if ( val == 1 ) {
                this.formArr3[
                  _.findIndex(this.formArr3, {
                    control_name: "outsourced_resource",
                  })
                ].hideField = true;
               } else {
                this.formArr3[
                  _.findIndex(this.formArr3, {
                    control_name: "outsourced_resource",
                  })
                ].hideField = false;
               }
               
                }
              )
            }, 20);
  
        },
         
        );
      
    }
    if (event && event.action && event.action.label == "Allocate") {
      this.assetAllocation = true;

        this.globalService.getRequestWithParams("asset/" + event.rowData.id ).subscribe(
          (response: any ,) => {
            console.log(response, "mayur");
            if(response && response.sc==1 && response.result && response.result.length){ 
              _.each(response.result,item =>{
                // item["working_status"]=item.type==1?"Working":"Non Working";
                // item["warranty_type"]=item.type==1?"AMC":"Manufacture";
                // item["purchase_type"]=item.type==1?"Owned": item.type == 2? "Lease" : item.type == 3? "Rental" : "Subscription";
                // item["status"]=item.type==1?"In Stock":"In Use";
                // item["allocation_type"]=item.type==1?"Self":"Outsourced";
               });  
            
            
            }
            console.log(event.rowData, "roeowowowo");
            response.result[0] = _.omit(response.result[0]);
            for (var key in response.result[0]) {
              response.result[0][key] =
              response.result[0][key] && response.result[0][key].toString();
            }
            console.log(event.rowData, this.form, "hhhhh");
      
            setTimeout(() => {
              this.form.newForm.patchValue(response.result[0]);
              this.form1.newForm.patchValue(response.result[0]);
              this.form2.newForm.patchValue(response.result[0]);
              this.form1.newForm.controls["warranty_type"].valueChanges.subscribe(
                (val) => {
                  console.log( val, 'value1234')
              if ( val == 2 ) {
                this.formArr2[
                  _.findIndex(this.formArr2, {
                    control_name: "amc_vendor",
                  })
                ].hideField = true;
               } else {
                this.formArr2[
                  _.findIndex(this.formArr2, {
                    control_name: "amc_vendor",
                  })
                ].hideField = false;
               }
               
                }
              )
              this.form2.newForm.controls["allocation_type"].valueChanges.subscribe(
                (val) => {
                  console.log( val, 'value1234')
              if ( val == 1 ) {
                this.formArr3[
                  _.findIndex(this.formArr3, {
                    control_name: "outsourced_resource",
                  })
                ].hideField = true;
               } else {
                this.formArr3[
                  _.findIndex(this.formArr3, {
                    control_name: "outsourced_resource",
                  })
                ].hideField = false;
               }
               
                }
              )
            }, 20);
  
        },
         
        );
      
    }
    else if (event && event.action && event.action.label == "Deallocate") {
      this.deallocation = true;
     
      this.globalService.getRequestWithParams("asset/" + event.rowData.id ).subscribe(
        (response: any) => {
          _.each(response.result,item =>{
            item["working_status"]=item.type==1?"Working":"Non Working";
            item["warranty_type"]=item.type==1?"AMC":"Manufacture";
            item["purchase_type"]=item.type==1?"Owned": item.type == 2? "Lease" : item.type == 3? "Rental" : "Subscription";
            item["status"]=item.type==1?"In Stock":"In Use";
            item["allocation_type"]=item.type==1?"Self":"Outsourced";
           }); 
          console.log(event.rowData, "roeowowowo");
          response.result[0] = _.omit(response.result[0]);
          for (var key in response.result[0]) {
            response.result[0][key] =
            response.result[0][key] && response.result[0][key].toString();
          }
          console.log(event.rowData, this.form, "hhhhh");
          console.log(response, "mayur1234567" , response.result[0]);
    
          setTimeout(() => {
            this.form.newForm.patchValue(response.result[0]);
            this.form1.newForm.patchValue(response.result[0]);
            this.form2.newForm.patchValue(response.result[0]);
          }, 20);

           
  
        },
       
      );
    }
    if (event && event.action && event.action.label == "deAllocate") {
      this.deAllocation = true;

      this.globalService
        .getRequestWithParams("asset/" + this.id + '/approve-deallocation').subscribe(
          (response: any) => {
            console.log(response, "mayur");
            if(response && response.sc==1 && response.result && response.result.length){ 
              _.each(response.result,item =>{
                item["working_status"]=item.type==1?"Working":"Non Working";
                item["warranty_type"]=item.type==1?"AMC":"Manufacture";
                item["purchase_type"]=item.type==1?"Owned": item.type == 2? "Lease" : item.type == 3? "Rental" : "Subscription";
                item["status"]=item.type==1?"In Stock":"In Use";
                item["allocation_type"]=item.type==1?"Self":"Outsourced";
               });  
            
            
            }
            console.log(event.rowData, "roeowowowo" , response
            .result[0]);
            response.result[0] = _.omit(response.result[0]);
            for (var key in response.result[0]) {
              response.result[0][key] =
              response.result[0][key] && response.result[0][key].toString();
            }
            console.log(event.rowData, this.form, "hhhhh");
      
            setTimeout(() => {
              this.form.newForm.patchValue(response.result[0]);
              this.form1.newForm.patchValue(response.result[0]);
              this.form2.newForm.patchValue(response.result[0]);
            }, 20);
  
             
    
          },
         
        );
      
    }

    if (event && event.action && event.action.label == "Approvals") {
      this.approvalsHistory = true;

   
      
    }
    else if (event && event.action && event.action.label == "View") {
      this.retired = true;
      console.log(event.rowData, "roeowowowo");
      this.globalService.getRequestWithParams("asset/" + event.rowData.id ).subscribe(
        (response: any) => {
          console.log(response, "mayur");
          if(response && response.sc==1 && response.result && response.result.length){ 
            _.each(response.result,item =>{
              item["working_status"]=item.type==1?"Working":"Non Working";
              item["warranty_type"]=item.type==1?"AMC":"Manufacture";
              item["purchase_type"]=item.type==1?"Owned": item.type == 2? "Lease" : item.type == 3? "Rental" : "Subscription"
              item["status"]=item.type==1?"In Stock":"In Use";
              item["allocation_type"]=item.type==1?"Self":"Outsourced";
             });  
           }
          console.log(event.rowData, "roeowowowo" , response
          .result[0]);
          response.result[0] = _.omit(response.result[0]);
          for (var key in response.result[0]) {
            response.result[0][key] =
            response.result[0][key] && response.result[0][key].toString();
          }
          console.log(event.rowData, this.form, "hhhhh");
    
          setTimeout(() => {
            this.form.newForm.patchValue(response.result[0]);
            this.form1.newForm.patchValue(response.result[0]);
            this.form2.newForm.patchValue(response.result[0]);
          }, 2);
        } ) }
  }
  raiseRequest(event) {
    if (event && event.action == "Add Asset") {
      this.display = true;
    }
    // this.router.navigate([`/Assets/assets-details`]);
  }
}
