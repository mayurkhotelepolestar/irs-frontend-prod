import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  NgZone,
  OnInit,
  QueryList,
  ViewChild,
  ViewChildren,
} from "@angular/core";
import * as ExcelJS from 'exceljs';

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
import { saveAs } from "file-saver";
import { AngularEditorConfig } from "@kolkov/angular-editor";
import { AuthService } from 'src/app/core/services/auth/auth.service';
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
  displayDialog = false;
  displayReallocate = false ;
  item: any = {};
  initialAllocatedTo: any;
  ApproverReasonOfRequest: any;
  comment = "";
  tempComment = "";
  PoFile: File;
  selectedFile: File;
  pdfFilePath: string;
  pdfFileName: string;
  invoiceFilePath: string;
  invoiceFileName: string;
  isMultipleSelect: boolean = true;
  tabIndex: number = 0;
  collapsed = false;
  items: MenuItem[];
  tabledata: any;
  formArr: any[];
  displayedDifferences: { [key: string]: any } = {};
  allocationColumn: any[];
  deallocationColumn: any[];
  assetMasterColumn: any[];
  editMasterColumn: any[];
  employeeOptions: any[] = [];
  reallocateOptions: any[] = [];
  retiredColumn: any[];
  appHistoryColumn: any[];
  tableData: any;
  apihitting: boolean;
  apihitting2: boolean = false;
  apihitting3: boolean = false;
  @ViewChild("form") form: any;
  @ViewChild("form1") form1: any;
  @ViewChild("form2") form2: any;
  @ViewChildren(".ui-dialog-content") dialogContents: QueryList<ElementRef>;
  @ViewChild('dropdownForm') dropdownForm;
  

  formArrAllocation: any = [];
  display: boolean;
  editdisplay : boolean ;
  assetAllocation: boolean;
  deallocation: boolean;
  deAllocation: boolean;
  retired: boolean;
  tabledataAll: any;
  asset_id: any;
  formArr1: any = [];
  formArr2: any = [];
  formFieldDropdownArray : any = []
  id: any;
  tableOptions: any = [];
  formArr3: any = [];
  formArr4: any = [];
  formArr5: any = [];
  formArr6: any = [];
  
  formArr8: any = [];
  formArr9: any = [];
  formArr10: any = [];
  reallocationList : any = [];
  assetDetails: any = [];
  companyOptions: any = [];
  allocationDetails: any;
  ApprovalData = [];
  headerData = [];
  deallocationData: any;
  assetMaster: any;
  editMaster : any ;
  bulkAllocated : any ;
  retiredData: any;
  allocationForm: boolean;
  approvalsHistory: boolean;
  allocationBtn: boolean;
  deAllocationBtn: boolean;
  showBtn: boolean;
  serialData: any;
  deSerialNumber: any;
  assetSerialNumber: any;
  tableOperations = [{ icon: 'fa fa-check-circle', label: 'ReAllocate Asset' ,showSelection: true}  ]

  @ViewChild("content") content: ElementRef;
  eventData: any;
  result: any = {};
  constructor(
    public authService: AuthService,
    private globalService: GlobalService,
    private router: Router,
    private toaster: ToasterService,
    private sweetAlert: SweetAlertService,
    private masterService: MasterService,
    private excel: ExcelService,
    public dialog: MatDialog,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone,
    private elementRef: ElementRef,
    
  ) {
    this.initializeForm();
    this.getColumns();
    if (this.tabIndex == 0) {
      this.getTableData3(event);
    }

    if (this.tabIndex == 2) {
      this.showBtn = false;
    }
  }
  private saveAsExcelFile(buffer: any, fileName: string): void {
    const data: Blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const downloadLink = document.createElement('a');
    downloadLink.href = window.URL.createObjectURL(data);
    downloadLink.download = fileName;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  }
  ngAfterViewInit() {
    this.elementRef.nativeElement.focus();
    const dialogContent = document.querySelector(".ui-dialog-content");
    console.log("scrollTop");
    if (dialogContent) {
      dialogContent.scrollTop = 0;
    }
  }
  ngOnInit(): void {
    console.log("viewInit");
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
  objectWithOriginalAndEdited: any = {
  ...this.result
   
  };
  extractDifferences(): void {
    console.log(this.result , 'this.result' , this.objectWithOriginalAndEdited)
    const differences = this.getDifferences();
    console.log('Differences:', differences);
    this.displayedDifferences = differences; 
  
  }
  
  getDifferences(): { [key: string]: any } {
  
    
    const excludedKeys = ['type', 'approved', 'company','company_name', 'order_id'];
    const differences: { [key: string]: any } = {};
  
    for (const key in this.result) {
      if (key.startsWith('edit_')) {
        const originalKey = key.slice(5);
        if (!excludedKeys.includes(originalKey) && this.result[originalKey] !== this.result[key]) {
          differences[originalKey] = this.result[originalKey];
        }
      }
    }
  
    return differences;
  }
  keyMappings: { [key: string]: string } = {
    purchase_type: 'Purchase Type',
    working_status : 'Working Status',
    ram : 'RAM',
    hard_disk : 'Hard Disk',
    configs : 'Configs',
    purchase_date : 'Purchase Date',
    eol_date : 'EOL Date',
    residue_value : 'Residue Value',
    asset_category : 'Asset Category',
    insured_from : 'Insured From',
    insured_to : 'Insured To',
    supplier_name : 'Supplier Name',
    warranty_type : 'Warranty Type',
    warranty_expiry_date : 'Expiry date',
    allocation_type : 'Allocation Type',
    outsourced_resource : 'Outsourced Resource' ,
    asset_location : 'Asset Location' ,
    main_location : 'Main Location',
    sub_location : 'Sub Location',
    
    // Add more mappings as needed
  };
  getKeys(obj: { [key: string]: any }): { key: string; value: any }[] {
    const keys = Object.keys(obj);
    return keys.map(key => ({
      key: this.keyMappings[key] || key,
      value: obj[key]
    }));
  }
  
  getMasterDropdown(master) {
    return new Promise((resolve, reject) => {
      this.masterService
        .getMaster(master)
        .then((res: any) => {
          resolve(res);
          console.log(res, "ressssssssssssss");
        })
        .catch((err) => {
          reject();
        });
    });
  }
  getColumns() {
    this.allocationColumn = [
      {
        label: "Serial / Licence No.",
        columnKeyLabel: "serial_number",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Installation Report",
        columnKeyLabel: "pofilename",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
        isClickable: true,
      },
      {
        label: "Invoice",
        columnKeyLabel: "invoicefilename",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
        isClickable: true,
      },

      {
        label: "Allocated to",
        columnKeyLabel: "allocated_to",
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
        label: "Type",
        columnKeyLabel: "type",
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
        label: "Model No./Version",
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
        label: "Asset Category",
        columnKeyLabel: "asset_category",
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
        label: "Serial / Licence No.",
        columnKeyLabel: "serial_number",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Installation Report",
        columnKeyLabel: "pofilename",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
        isClickable: true,
      },
      {
        label: "Invoice",
        columnKeyLabel: "invoicefilename",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
        isClickable: true,
      },

      {
        label: "Allocated To",
        columnKeyLabel: "allocated_to",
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
        label: "Purchase Date",
        columnKeyLabel: "purchase_date",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Model No./Version",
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
        label: "Serial / Licence No.",
        columnKeyLabel: "serial_number",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
        isClickable: true,
      },

      {
        label: " Asset Type",
        columnKeyLabel: "type",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Allocated To",
        columnKeyLabel: "allocated_to",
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
        label: "Model No./Version",
        columnKeyLabel: "model_number",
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
        label: "Audit Asset",
        columnKeyLabel: "is_audited",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Audited Date",
        columnKeyLabel: "audit_date",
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
        label: "RAM",
        columnKeyLabel: "ram",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Hard Disk",
        columnKeyLabel: "hard_disk",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Processor/Printer",
        columnKeyLabel: "processor_printer",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Asset Category",
        columnKeyLabel: "asset_category",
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
        label: "Host Name",
        columnKeyLabel: "host_name",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Mac Address",
        columnKeyLabel: "mac_address",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Supplier Name",
        columnKeyLabel: "supplier_name",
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
        label: " Warranty Exp Date",
        columnKeyLabel: "warranty_expiry_date",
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
      {
        label: "Installation Report",
        columnKeyLabel: "pofilename",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "pofilename",
        isClickable: true,
      },
      {
        label: "Invoice",
        columnKeyLabel: "invoicefilename",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "invoicefilename",
        isClickable: true,
      },
    ];
    this.editMasterColumn = [
      // {
      //   label: 'Employee ID',
      //   columnKeyLabel: 'empid',
      //   columnKeyId: 'value',
      //   filterType: 'input',
      //   filterKey: 'name',
      // },
      {
        label: "Asset Name",
        columnKeyLabel: "edit_name",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Serial / Licence No.",
        columnKeyLabel: "serial_number",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
        isClickable: true,
      },

      {
        label: " Asset Type",
        columnKeyLabel: "type",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Allocated To",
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
        label: "Model No./Version",
        columnKeyLabel: "model_number",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },

      {
        label: "Key Configuration",
        columnKeyLabel: "edit_configs",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Date of Purchase",
        columnKeyLabel: "edit_purchase_date",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Working Status",
        columnKeyLabel: "edit_working_status",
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
        columnKeyLabel: "edit_residue_value",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Purchase Type",
        columnKeyLabel: "edit_purchase_type",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },

      {
        label: "RAM",
        columnKeyLabel: "edit_ram",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Hard Disk",
        columnKeyLabel: "edit_hard_disk",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Processor/Printer",
        columnKeyLabel: "edit_processor_printer",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Asset Category",
        columnKeyLabel: "edit_asset_category",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Insured From",
        columnKeyLabel: "edit_insured_from",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Insured To",
        columnKeyLabel: "edit_insured_to",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Supplier Name",
        columnKeyLabel: "edit_supplier_name",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Warranty Type",
        columnKeyLabel: "edit_warranty_type",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "AMC Vendor",
        columnKeyLabel: "edit_amc_vendor",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: " Warranty Exp Date",
        columnKeyLabel: "edit_warranty_expiry_date",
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
        columnKeyLabel: "edit_company_name",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Allocation Type",
        columnKeyLabel: "edit_allocation_type",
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
        columnKeyLabel: "edit_outsourced_resource",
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
        columnKeyLabel: "edit_asset_location",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Main Location",
        columnKeyLabel: "edit_main_location",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Sub Location",
        columnKeyLabel: "edit_sub_location",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Installation Report",
        columnKeyLabel: "pofilename",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "pofilename",
        isClickable: true,
      },
      {
        label: "Invoice",
        columnKeyLabel: "invoicefilename",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "invoicefilename",
        isClickable: true,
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
        label: "Model No./Version",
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
        label: "Asset Category",
        columnKeyLabel: "asset_category",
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
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Serial / Licence No.",
        placeholder: "Serial Number",
        control_name: "serial_number",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
    
      {
        label: "Asset Type",
        placeholder: "Asset Type",
        control_name: "type",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },

      {
        label: "Manufacturer",
        placeholder: "Manufacturer",
        control_name: "manufacturer",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Model No./Version",
        placeholder: "Model Number",
        control_name: "model_number",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Processor",
        placeholder: "Processer",
        control_name: "processor_printer",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "RAM",
        placeholder: "Ram",
        control_name: "ram",
        inputType: "unEditable",

        field_width: "col-md-3",
      },
      {
        label: "Hard Disk",
        placeholder: "Ram",
        control_name: "hard_disk",
        inputType: "unEditable",

        field_width: "col-md-3",
      },
      {
        label: "Key Configuration",
        placeholder: "Key Configuration",
        control_name: "configs",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },

      {
        label: "Date of Purchase",
        placeholder: "Purchase date",
        control_name: "purchase_date",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },

      {
        label: "Working Status",
        placeholder: "Level",
        control_name: "working_status",
        inputType: "unEditable",
        options: [
          { label: "Working", value: "Working" },
          { label: "Not Working", value: "Not Working" },
        ],
        validations: [Validators.required],
        field_width: "col-md-3",
      },

      {
        label: "End of Life Date",
        placeholder: "End of life date",
        control_name: "eol_date",
        inputType: "unEditable",

        field_width: "col-md-3",
      },

      {
        label: "Residue Value",
        placeholder: "Level",
        control_name: "residue_value",
        inputType: "unEditable",

        field_width: "col-md-3",
      },

      {
        label: "Purchase Type",
        placeholder: "Level",
        control_name: "purchase_type",
        inputType: "unEditable",
        options: [
          { label: "Owned", value: "Owned" },
          { label: "Lease", value: "Leased" },
          { label: "Rental", value: "Rental" },
          { label: "Subscription", value: "Subscription" },
        ],
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Asset Category",
        placeholder: "Level",
        control_name: "asset_category",
        inputType: "unEditable",

        field_width: "col-md-3",
      },
      {
        label: "Insured From",
        placeholder: "Role",
        control_name: "insured_from",
        inputType: "unEditable",

        field_width: "col-md-3",
      },
      {
        label: "Insured to",
        placeholder: "Level",
        control_name: "insured_to",
        inputType: "unEditable",

        field_width: "col-md-3",
      },
      {
        label: "Host Name",
        placeholder: "Host Name",
        control_name: "host_name",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Mac Address",
        placeholder: "Mac Address",
        control_name: "mac_address",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "OS Details",
        placeholder: "OS Details",
        control_name: "os_details",
        inputType: "unEditable",
        
        field_width: "col-md-3",
      },
    ]),
    (this.formFieldDropdownArray = [    
   
 
      {
        label: 'Allocated To',
        placeholder: 'Allocated To',
        control_name: 'allocated_to',
        inputType: 'single-select',
        options: [],
        validations: [],
        field_width: 'col-md-2'
      },
    
        
     
    ]) ,
    (this.formArr8 = [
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
        control_name: "edit_name",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Serial / Licence No.",
        placeholder: "Serial / Licence No.",
        control_name: "serial_number",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
    
      {
        label: "Asset Type",
        placeholder: "Asset Type",
        control_name: "type",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },

      {
        label: "Manufacturer",
        placeholder: "Manufacturer",
        control_name: "manufacturer",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Model No./Version",
        placeholder: "Model Number",
        control_name: "model_number",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Processor",
        placeholder: "Processer",
        control_name: "processor_printer",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "RAM",
        placeholder: "Ram",
        control_name: "edit_ram",
        inputType: "unEditable",

        field_width: "col-md-3",
      },
      {
        label: "Hard Disk",
        placeholder: "Ram",
        control_name: "edit_hard_disk",
        inputType: "unEditable",

        field_width: "col-md-3",
      },
      {
        label: "Key Configuration",
        placeholder: "Key Configuration",
        control_name: "edit_configs",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },

      {
        label: "Date of Purchase",
        placeholder: "Purchase date",
        control_name: "edit_purchase_date",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },

      {
        label: "Working Status",
        placeholder: "Level",
        control_name: "edit_working_status",
        inputType: "unEditable",
        options: [
          { label: "Working", value: "Working" },
          { label: "Not Working", value: "Not Working" },
        ],
        validations: [Validators.required],
        field_width: "col-md-3",
      },

      {
        label: "End of Life Date",
        placeholder: "End of life date",
        control_name: "edit_eol_date",
        inputType: "unEditable",

        field_width: "col-md-3",
      },

      {
        label: "Residue Value",
        placeholder: "Level",
        control_name: "edit_residue_value",
        inputType: "unEditable",

        field_width: "col-md-3",
      },

      {
        label: "Purchase Type",
        placeholder: "Level",
        control_name: "edit_purchase_type",
        inputType: "unEditable",
        options: [
          { label: "Owned", value: "Owned" },
          { label: "Lease", value: "Leased" },
          { label: "Rental", value: "Rental" },
          { label: "Subscription", value: "Subscription" },
        ],
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Asset Category",
        placeholder: "Role",
        control_name: "edit_asset_category",
        inputType: "unEditable",

        field_width: "col-md-3",
      },
     
      {
        label: "Insured From",
        placeholder: "Role",
        control_name: "edit_insured_from",
        inputType: "unEditable",

        field_width: "col-md-3",
      },
      {
        label: "Insured to",
        placeholder: "Level",
        control_name: "edit_insured_to",
        inputType: "unEditable",

        field_width: "col-md-3",
      },
      {
        label: "Host Name",
        placeholder: "Host Name",
        control_name: "host_name",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Mac Address",
        placeholder: "Mac Address",
        control_name: "mac_address",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "OS Details",
        placeholder: "OS Details",
        control_name: "os_details",
        inputType: "unEditable",
        
        field_width: "col-md-3",
      },
    ]),
      (this.formArr2 = [
        {
          label: "Supplier Name",
          placeholder: "Name",
          control_name: "supplier_name",
          inputType: "unEditable",

          validations: [Validators.required, Validators.maxLength(100)],
          field_width: "col-md-3",
        },
        {
          label: "Waranty Type",
          placeholder: "Name",
          control_name: "warranty_type",
          inputType: "unEditable",

          options: [
            { label: "AMC", value: "Amc" },
            { label: "Manufacture", value: "Manufacturer" },
          ],
          validations: [Validators.required, Validators.maxLength(100)],
          field_width: "col-md-3",
        },
        {
          label: "AMC vendor",
          placeholder: "Name",
          control_name: "amc_vendor",
          inputType: "unEditable",
          hideField: false,
          // validations: [Validators.required, Validators.maxLength(100)],
          field_width: "col-md-3",
        },
        {
          label: "Warranty Expiry date",
          placeholder: "Name",
          control_name: "warranty_expiry_date",
          inputType: "unEditable",

          // validations: [Validators.required, Validators.maxLength(100)],
          field_width: "col-md-3",
        },

        {
          label: "Order ID",
          placeholder: "Name",
          control_name: "order_id",
          inputType: "unEditable",

          // validations: [Validators.required, Validators.maxLength(100)],
          field_width: "col-md-3",
        },
      ]),
      (this.formArr9 = [
        {
          label: "Supplier Name",
          placeholder: "Name",
          control_name: "edit_supplier_name",
          inputType: "unEditable",

          validations: [Validators.required, Validators.maxLength(100)],
          field_width: "col-md-3",
        },
        {
          label: "Waranty Type",
          placeholder: "Name",
          control_name: "edit_warranty_type",
          inputType: "unEditable",

          options: [
            { label: "AMC", value: "Amc" },
            { label: "Manufacture", value: "Manufacturer" },
          ],
          validations: [Validators.required, Validators.maxLength(100)],
          field_width: "col-md-3",
        },
        {
          label: "AMC vendor",
          placeholder: "Name",
          control_name: "edit_amc_vendor",
          inputType: "unEditable",
          hideField: false,
          // validations: [Validators.required, Validators.maxLength(100)],
          field_width: "col-md-3",
        },
        {
          label: "Warranty Expiry date",
          placeholder: "Name",
          control_name: "edit_warranty_expiry_date",
          inputType: "unEditable",

          // validations: [Validators.required, Validators.maxLength(100)],
          field_width: "col-md-3",
        },

        {
          label: "Order ID",
          placeholder: "Name",
          control_name: "order_id",
          inputType: "unEditable",

          // validations: [Validators.required, Validators.maxLength(100)],
          field_width: "col-md-3",
        },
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
          label: "Allocated to",
          placeholder: "Email",
          control_name: "allocated_to",
          inputType: "unEditable",

          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Employee Id",
          placeholder: "Employee ID",
          control_name: "employee_id",
          inputType: "unEditable",

          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "User email Id",
          placeholder: "Email",
          control_name: "employee_email",
          inputType: "unEditable",

          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Company",
          placeholder: "Company",
          control_name: "company_name",
          inputType: "unEditable",

          validations: [Validators.required],
          field_width: "col-md-3",
        },

        {
          label: "Deparment",
          placeholder: "Level",
          control_name: "department",
          inputType: "unEditable",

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
          inputType: "unEditable",
          options: [
            { label: "Self", value: "Self" },
            { label: "Outsourced", value: "Outsourced" },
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
          inputType: "unEditable",

          field_width: "col-md-3",
        },

        {
          label: "Allocated Since",
          placeholder: "Role",
          control_name: "allocated_since",
          inputType: "unEditable",
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Allocated till",
          placeholder: "Level",
          control_name: "allocated_till",
          inputType: "unEditable",

          field_width: "col-md-3",
        },
        {
          label: "Asset Location",
          placeholder: "Level",
          control_name: "asset_location",
          inputType: "unEditable",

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
          inputType: "unEditable",

          field_width: "col-md-3",
        },

        {
          label: "Sub Location",
          placeholder: "Level",
          control_name: "sub_location",
          inputType: "unEditable",

          field_width: "col-md-3",
        },
      ]);
      (this.formArr10 = [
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
          label: "Allocated to",
          placeholder: "Email",
          control_name: "allocated_to",
          inputType: "unEditable",

          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Employee Id",
          placeholder: "Employee ID",
          control_name: "employee_id",
          inputType: "unEditable",

          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "User email Id",
          placeholder: "Email",
          control_name: "employee_email",
          inputType: "unEditable",

          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Company",
          placeholder: "Company",
          control_name: "edit_company_name",
          inputType: "unEditable",

          validations: [Validators.required],
          field_width: "col-md-3",
        },

        {
          label: "Deparment",
          placeholder: "Level",
          control_name: "department",
          inputType: "unEditable",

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
          control_name: "edit_allocation_type",
          inputType: "unEditable",
          options: [
            { label: "Self", value: "Self" },
            { label: "Outsourced", value: "Outsourced" },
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
          control_name: "edit_outsourced_resource",
          inputType: "unEditable",

          field_width: "col-md-3",
        },

        {
          label: "Allocated Since",
          placeholder: "Role",
          control_name: "edit_allocated_since",
          inputType: "unEditable",
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Allocated till",
          placeholder: "Level",
          control_name: "allocated_till",
          inputType: "unEditable",

          field_width: "col-md-3",
        },
        {
          label: "Asset Location",
          placeholder: "Level",
          control_name: "edit_asset_location",
          inputType: "unEditable",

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
          control_name: "edit_main_location",
          inputType: "unEditable",

          field_width: "col-md-3",
        },

        {
          label: "Sub Location",
          placeholder: "Level",
          control_name: "edit_sub_location",
          inputType: "unEditable",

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
        label: "Asset Name",
        placeholder: "Asset Name",
        control_name: "name",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Serial / Licence No.",
        placeholder: "Serial Number",
        control_name: "serial_number",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      
      {
        label: "Asset Type",
        placeholder: "Asset Type",
        control_name: "type",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },

      {
        label: "Manufacturer",
        placeholder: "Manufacturer",
        control_name: "manufacturer",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Model No./Version",
        placeholder: "Model Number",
        control_name: "model_number",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Processor",
        placeholder: "Processer",
        control_name: "processor_printer",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Ram",
        placeholder: "Ram",
        control_name: "ram",
        inputType: "unEditable",

        field_width: "col-md-3",
      },
      {
        label: "Hard Disk",
        placeholder: "Ram",
        control_name: "hard_disk",
        inputType: "unEditable",

        field_width: "col-md-3",
      },
      {
        label: "Key Confuguration",
        placeholder: "Key Configuration",
        control_name: "configs",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },

      {
        label: "Date of Purchase",
        placeholder: "Purchase date",
        control_name: "purchase_date",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },

      {
        label: "Working Status",
        placeholder: "Level",
        control_name: "working_status",
        inputType: "unEditable",
        options: [
          { label: "Working", value: "Working" },
          { label: "Not Working", value: "Not Working" },
        ],
        validations: [Validators.required],
        field_width: "col-md-3",
      },

      {
        label: "End of Life Date",
        placeholder: "End of life date",
        control_name: "eol_date",
        inputType: "unEditable",

        field_width: "col-md-3",
      },

      {
        label: "Residue Value",
        placeholder: "Level",
        control_name: "residue_value",
        inputType: "unEditable",

        field_width: "col-md-3",
      },

      {
        label: "Purchase Type",
        placeholder: "Level",
        control_name: "purchase_type",
        inputType: "unEditable",
        options: [
          { label: "Owned", value: "Owned" },
          { label: "Lease", value: "Leased" },
          { label: "Rental", value: "Rental" },
          { label: "Subscription", value: "Subscription" },
        ],
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Asset Category",
        placeholder: "Level",
        control_name: "asset_category",
        inputType: "unEditable",

        field_width: "col-md-3",
      },
      {
        label: "Insured From",
        placeholder: "Role",
        control_name: "insured_from",
        inputType: "unEditable",

        field_width: "col-md-3",
      },
      {
        label: "Insured to",
        placeholder: "Level",
        control_name: "insured_to",
        inputType: "unEditable",

        field_width: "col-md-3",
      },
      {
        label: "Host Name",
        placeholder: "Host Name",
        control_name: "host_name",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Mac Address",
        placeholder: "Mac Address",
        control_name: "mac_address",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "OS Details",
        placeholder: "OS Details",
        control_name: "os_details",
        inputType: "unEditable",
        
        field_width: "col-md-3",
      },
    ]),
      (this.formArr5 = [
        {
          label: "Supplier Name",
          placeholder: "Name",
          control_name: "supplier_name",
          inputType: "unEditable",

          validations: [Validators.required, Validators.maxLength(100)],
          field_width: "col-md-3",
        },
        {
          label: "Waranty Type",
          placeholder: "Name",
          control_name: "warranty_type",
          inputType: "unEditable",

          options: [
            { label: "AMC", value: "Amc" },
            { label: "Manufacture", value: "Manufacture" },
          ],
          validations: [Validators.required, Validators.maxLength(100)],
          field_width: "col-md-3",
        },
        {
          label: "AMC vendor",
          placeholder: "Name",
          control_name: "amc_vendor",
          inputType: "unEditable",
          hideField: false,
          // validations: [Validators.required, Validators.maxLength(100)],
          field_width: "col-md-3",
        },
        {
          label: "Warranty Expiry date",
          placeholder: "Name",
          control_name: "warranty_expiry_date",
          inputType: "unEditable",

          // validations: [Validators.required, Validators.maxLength(100)],
          field_width: "col-md-3",
        },

        {
          label: "Order ID",
          placeholder: "Name",
          control_name: "order_id",
          inputType: "unEditable",

          // validations: [Validators.required, Validators.maxLength(100)],
          field_width: "col-md-3",
        },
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
          label: "Allocated to",
          placeholder: "Email",
          control_name: "allocated_to",
          inputType: "unEditable",

          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Employee Id",
          placeholder: "Employee ID",
          control_name: "employee_id",
          inputType: "unEditable",

          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "User email Id",
          placeholder: "Email",
          control_name: "employee_email",
          inputType: "unEditable",

          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Company",
          placeholder: "Company",
          control_name: "company_name",
          inputType: "unEditable",

          validations: [Validators.required],
          field_width: "col-md-3",
        },

        {
          label: "Deparment",
          placeholder: "Level",
          control_name: "department",
          inputType: "unEditable",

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
          inputType: "unEditable",
          options: [
            { label: "Self", value: "Self" },
            { label: "Outsourced", value: "Outsourced" },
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
          inputType: "unEditable",
          hideField: false,
          field_width: "col-md-3",
        },

        {
          label: "Allocated Since",
          placeholder: "Role",
          control_name: "allocated_since",
          inputType: "unEditable",
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Allocated till",
          placeholder: "Level",
          control_name: "allocated_till",
          inputType: "unEditable",

          field_width: "col-md-3",
        },
        {
          label: "Asset Location",
          placeholder: "Level",
          control_name: "asset_location",
          inputType: "unEditable",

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
          inputType: "unEditable",

          field_width: "col-md-3",
        },

        {
          label: "Sub Location",
          placeholder: "Level",
          control_name: "sub_location",
          inputType: "unEditable",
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
          { label: "Self", value: "Self" },
          { label: "Outsourced", value: "Outsourced" },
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
      this.globalService
        .getRequestWithParams("asset", { type: "approve_allocation" })
        .subscribe(
          (response: any) => {
        
            if (response && response.sc == 1 && response.result) {
              _.each(response.result, (item) => {
                item["typename"] = item.type == 1 ? "Standard" : "Non-Standard";
                item.header_id = item.id;
                item.created_at =
                  item.created_at &&
                  moment(item.created_at).format("DD-MM-YYYY hh:mm");
                  item.purchase_date =
                  item.purchase_date &&
                  moment(item.purchase_date).format("DD-MM-YYYY hh:mm");
                  item.insured_from =
                  item.insured_from &&
                  moment(item.insured_from).format("DD-MM-YYYY hh:mm");
                  item.insured_to =
                  item.insured_to &&
                  moment(item.insured_to).format("DD-MM-YYYY hh:mm");
                  item.warranty_expiry_date =
                  item.warranty_expiry_date &&
                  moment(item.warranty_expiry_date).format("DD-MM-YYYY hh:mm");
                  item.eol_date =
                  item.eol_date &&
                  moment(item.eol_date).format("DD-MM- hh:mm");
                // item.raised_date =item.raised_date && moment(item.raised_date).format("DD-MM- hh:mm");
                // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM- hh:mm HH:mm:ss");
                // item.total_amount=item.total_amount && this.indCur.transform(item.total_amount);
                if (item.show_remark == 1 && item.isreallocate === null) {
                  item.isColorBlocked = 1;
                } else if (item.show_remark == 1 && item.isreallocate == 0) {
                  item.isColorBlocked = 1;
                } else if (item.isreallocate ==  1) {
                  item.isColorYellow = 1
                }
                 else {
                  item.isColorBlocked = 0;
                }
                
                
                
                
                item.actionOptions = [
                  {
                    icon: "fa fa-plus-circle",
                    label: "Approve Allocation",
                    color: "rgb(121, 172, 228)",
                  },
                ];

                // if (response.result.remark != null) {
                //   item.actionOptions = [
                //     {
                //       icon: "fa fa-plus-circle",
                //       label: "Remark",
                //       color: "rgb(121, 172, 228)",
                //     },
                //     ];

                // }
                // this.getMasterDropdown('company').then(data => {
                //   data = _.filter(data, item => {
                //     return item.status == 1
                //   });
                //   this.companyOptions = data;
                //   console.log(this.companyOptions , 'company')
                //   let indexCompany = _.findIndex(this.formArr3, { control_name: 'company' });
                //   this.formArr3[indexCompany]['options'] = data
                // })
              });

              this.allocationDetails = response.result;
              this.serialData = response.result[0].serial_number;
            }
          },
          (error: any) => {
            reject();
          }
        );
    });
  }

  getTableData1(event) {
    this.globalService
      .getRequestWithParams("asset", { type: "approve_deallocation" })
      .subscribe(
        (response: any) => {
        
          if (
            response &&
            response.sc == 1 &&
            response.result
            // response.result.length
          ) {
            _.each(response.result, (item) => {
              item["typename"] = item.type == 1 ? "Standard" : "Non-Standard";
              item.header_id = item.id;
              item.created_at =
                item.created_at && moment(item.created_at).format("DD-MM-YYYY hh:mm");
                item.purchase_date =
                item.purchase_date && moment(item.purchase_date).format("DD-MM-YYYY hh:mm");
              // item.raised_date =item.raised_date && moment(item.raised_date).format("DD-MM- hh:mm");
              // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM- hh:mm HH:mm:ss");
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
            console.log(this.deallocationData, "serailnsjd");
          }
        },
        (error: any) => {}
      );
  }

  onClickingCell(event) {
    const allocationSerial = event.rowData.serial_number;
    console.log(event.rowData, "eventRowdata", allocationSerial);
    if (
      event &&
      event.column &&
      event.column.columnKeyLabel == "serial_number"
    ) {
      this.approvalsHistory = true;

      this.globalService
        .getRequestWithParams(
          "asset/" + allocationSerial + "/allocation-history"
        )
        .subscribe((response: any) => {
       
          _.each(response.result, (item) => {
            item.allocated_since =
              item.allocated_since &&
              moment(item.allocated_since).format("DD-MM-YYYY hh:mm");
            item.allocated_till =
              item.allocated_till &&
              moment(item.allocated_till).format("DD-MM-YYYY hh:mm");
            item.allocation_approved_at =
              item.allocation_approved_at &&
              moment(item.allocation_approved_at).format("DD-MM-YYYY hh:mm");
          });
          this.ApprovalData = response.result;
        });

      // this.router.navigate([`/procurement/approve-request/${id}/${type}/${status}/${userid}`]);
    } else if (
      event &&
      event.column &&
      event.column.columnKeyLabel == "invoicefilename"
    ) {
      this.globalService.downloadFile(event.rowData.invoicefilename);
    } else if (
      event &&
      event.column &&
      event.column.columnKeyLabel == "pofilename"
    ) {
      this.globalService.downloadFile(event.rowData.pofilename);
    }
  }

  getTableData3(event) {
    
    this.tableOptions = [
   {  icon: "fa fa-download",  label: "Export Asset Data", showSelection: false },   { icon: 'fa fa-check-circle', label: 'Trigger for Audit' ,showSelection: true},
     
    ]; 
    return new Promise((resolve, reject) => {
      this.globalService
        .getRequestWithParams("asset", { type: "asset_master" })
        .subscribe(
          (response: any) => {
            console.log(response, "mayur");
            if (
              response &&
              response.sc == 1 &&
              response.result &&
              response.result.length
            ) {
              console.log(response.result.asset_id, "art");
              _.each(response.result, (item) => {
              // Assuming 'item' is a property of your component or service
if (item.is_audited === 1) {
  item.is_audited = 'Yes';
} else if (item.is_audited === 0) {
  item.is_audited = 'No';
} else {
  item.is_audited = 'Not audited';
}

                item["working_status"] = item.working_status;
                item["purchase_type"] = item.purchase_type;

                item["warranty_type"] = item.warranty_type;
                item["allocation_type"] = item.allocation_type;
                item.header_id = item.id;
                item.created_at = this.asset_id = item.asset_id;
                item.allocation_approved_at =
                item.allocation_approved_at &&
                moment(item.allocation_approved_at).format("DD-MM-YYYY hh:mm");
                item.created_at =
                item.created_at &&
                moment(item.created_at).format("DD-MM-YYYY hh:mm");
                item.purchase_date =
                item.purchase_date &&
                moment(item.purchase_date).format("DD-MM-YYYY hh:mm");
                item.insured_from =
                item.insured_from &&
                moment(item.insured_from).format("DD-MM-YYYY hh:mm");
                item.insured_to =
                item.insured_to &&
                moment(item.insured_to).format("DD-MM-YYYY hh:mm");
                item.warranty_expiry_date =
                item.warranty_expiry_date &&
                moment(item.warranty_expiry_date).format("DD-MM-YYYY hh:mm");
                item.eol_date =
                item.eol_date &&
                moment(item.eol_date).format("DD-MM-YYYY hh:mm");
                // item.raised_date =item.raised_date && moment(item.raised_date).format("DD-MM- hh:mm");
                // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM- hh:mm HH:mm:ss");
                // item.total_amount=item.total_amount && this.indCur.transform(item.total_amount);
                item.approvar_level_id == 7 ||
                item.approvar_level_id == 8 ||
                item.approvar_level_id == 9
                  ? (item.isColorYellow = 1)
                  : (item.isColorBlocked = 0);
                item.actionOptions = [
                  {
                    icon: "fa fa-check-circle",
                    label: "View Asset",
                    color: "#94d3ac",
                  },
                ];
                
              });
              this.assetSerialNumber = response.result[0].serial_number;
              console.log(this.assetSerialNumber, "serailnsjd");
              this.assetMaster = response.result;
            }
          },
          (error: any) => {
            reject();
          }
        );
    });
  }
  
  getAllocatedData(event) {
    
    // this.tableOptions = [
    //   {
    //     icon: "fa fa-download",
    //     label: "Export Asset Data",
    //     showSelection: false,
    //   },
    // ]; 
    return new Promise((resolve, reject) => {
      
      this.globalService
        .getRequestWithParams("asset", { type: "asset_master" })
        .subscribe(
          (response: any) => {
       
            if (
              response &&
              response.sc == 1 &&
              response.result &&
              response.result.length
            ) {
              console.log(response.result.asset_id, "art");
              _.each(response.result, (item) => {
                item["working_status"] = item.working_status;
                item["purchase_type"] = item.purchase_type;

                item["warranty_type"] = item.warranty_type;
                item["allocation_type"] = item.allocation_type;
                item.header_id = item.id;
                item.created_at = this.asset_id = item.asset_id;
                item.created_at =
                item.created_at &&
                moment(item.created_at).format("DD-MM-YYYY hh:mm");
                item.allocation_approved_at =
                item.allocation_approved_at &&
                moment(item.allocation_approved_at).format("DD-MM-YYYY hh:mm");
                item.purchase_date =
                item.purchase_date &&
                moment(item.purchase_date).format("DD-MM-YYYY hh:mm");
                item.insured_from =
                item.insured_from &&
                moment(item.insured_from).format("DD-MM-YYYY hh:mm");
                item.insured_to =
                item.insured_to &&
                moment(item.insured_to).format("DD-MM-YYYY hh:mm");
                item.warranty_expiry_date =
                item.warranty_expiry_date &&
                moment(item.warranty_expiry_date).format("DD-MM-YYYY hh:mm");
                item.eol_date =
                item.eol_date &&
                moment(item.eol_date).format("DD-MM-YYYY hh:mm");
                // item.raised_date =item.raised_date && moment(item.raised_date).format("DD-MM- hh:mm");
                // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM- hh:mm HH:mm:ss");
                // item.total_amount=item.total_amount && this.indCur.transform(item.total_amount);
                // item.approvar_level_id == 7 ||
                // item.approvar_level_id == 8 ||
                // item.approvar_level_id == 9
                //   ? (item.isColorYellow = 1)
                //   : (item.isColorBlocked = 0);
                item.actionOptions = [
                  {
                    icon: "fa fa-check-circle",
                    label: "View Asset",
                    color: "#94d3ac",
                  },
            
                
                

                 
                ];
                
              });
              this.assetSerialNumber = response.result[0].serial_number;
              console.log(this.assetSerialNumber, "serailnsjd");
                 this.bulkAllocated = response.result.filter(item => item.allocated_till ==  null && item.allocation_approved_at != null);
            }
          },
          (error: any) => {
            reject();
          }
        );
    });
  }
  // This function is called when a checkbox is selected or deselected
onSelectionChange(selectedItem) {
  // Handle the selected item here, e.g., add it to the reallocationList
  if (selectedItem.isChecked) {
    this.reallocationList.push(selectedItem);
  } else {
    // Remove the item from the reallocationList if unchecked
    const index = this.reallocationList.indexOf(selectedItem);
    if (index !== -1) {
      this.reallocationList.splice(index, 1);
    }
  }
}

  getTableData4(event) {

    return new Promise((resolve, reject) => {
      this.globalService
        .getRequestWithParams("asset", { type: "approve_edit_asset" })
        .subscribe(
          (response: any) => {
          
            if (
              response &&
              response.sc == 1 &&
              response.result &&
              response.result.length
            ) {
              console.log(response.result, "art");
              _.each(response.result, (item) => {
                item["working_status"] = item.working_status;
                item["purchase_type"] = item.purchase_type;

                item["warranty_type"] = item.warranty_type;
                item["allocation_type"] = item.allocation_type;
                item.header_id = item.id;
                item.created_at = this.asset_id = item.asset_id;
                item.purchase_date =
                item.purchase_date &&
                moment(item.purchase_date).format("DD-MM-YYYY hh:mm");
                item.created_at =
                item.created_at &&
                moment(item.created_at).format("DD-MM-YYYY hh:mm");
                item.allocation_approved_at =
                item.allocation_approved_at &&
                moment(item.allocation_approved_at).format("DD-MM-YYYY hh:mm");
              
                item.insured_from =
                item.insured_from &&
                moment(item.insured_from).format("DD-MM-YYYY hh:mm");
                item.insured_to =
                item.insured_to &&
                moment(item.insured_to).format("DD-MM-YYYY hh:mm");
                item.warranty_expiry_date =
                item.warranty_expiry_date &&
                moment(item.warranty_expiry_date).format("DD-MM-YYYY hh:mm");
                item.eol_date =
                item.eol_date &&
                moment(item.eol_date).format("DD-MM-YYYY hh:mm");
                
                // item.raised_date =item.raised_date && moment(item.raised_date).format("DD-MM- hh:mm");
                // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM- hh:mm HH:mm:ss");
                // item.total_amount=item.total_amount && this.indCur.transform(item.total_amount);
                item.approvar_level_id == 7 ||
                item.approvar_level_id == 8 ||
                item.approvar_level_id == 9
                  ? (item.isColorYellow = 1)
                  : (item.isColorBlocked = 0);
                item.actionOptions = [
                  {
                    icon: "fa fa-check-circle",
                    label: "Approve Edited Asset",
                    color: "#94d3ac",
                  },
                ];
              
              });
              this.getMasterDropdown('company').then(data => {
                data = _.filter(data, item => {
                  return item.status == 1
                });
                this.companyOptions = data;
                 console.log(this.companyOptions , 'companyOptions')
            
            const matchingCompany = this.companyOptions.find(item => item.id === response.result[0].edit_company);
             const companyName = matchingCompany.name 
             this.editMaster[0].edit_company_name = companyName
            
              })
              
              this.assetSerialNumber = response.result[0].serial_number;
              console.log(this.assetSerialNumber, "serailnsjd");
              this.editMaster = response.result;
            }
          },
          (error: any) => {
            reject();
          }
        );
    });
  }
  populateReallocateOptions() {
    this.getMasterDropdown('employee').then(async (data: any[]) => {
      data = _.filter(data, (item) => {
        return item.status == 1;
      });
  
      this.reallocateOptions = data.map((item) => ({
        label: `${item.name} (${item.email})`,
        value: item.name,
      }));

      const myObject = this.employeeOptions.find(item =>{
      

     });
      console.log(this.reallocateOptions, 'employee' , this.employeeOptions);
    });
  }
  onOperationClick(event) {


if (event && event.action == "Export Asset Data") {
  this.globalService
    .getRequestWithParams("asset", { type: "asset_master" })
    .subscribe((response: any) => {
      this.apihitting2 = false;
      if (
        response &&
        response.sc == 1 &&
        response.result &&
        response.result.length
      ) {
        const keysToSelect = [
          "serial_number",
          "type",
          "name",
          "allocated_to",
          "manufacturer",
          "model_number",
          "configs",
           "os_details",
           "host_name" ,
           "mac_address",
          "purchase_date",
          "working_status",
          "eol_date",
          "residue_value",
          "purchase_type",
          "ram",
          "hard_disk",
          "processor_printer",
          "asset_category",
          "insured_from",
          "insured_to",
          "supplier_name",
          "warranty_type",
          "amc_vendor",
          "warranty_expiry_date",
          "order_id",
          "allocated_to",
          "employee_id",
          "employee_email",
          "company_name",
          "allocation_type",
          "department",
          "outsourced_resource",
          "allocation_approved_at",
          "asset_location",
          "main_location",
          "sub_location",
        ];

        const columnMapping = {
          serial_number: 'Serial Number',
          type: 'Asset Type',
          name: 'Asset Name',
          allocated_to: 'Allocated To',
          manufacturer: 'Manufacturer',
          model_number: 'Model Number',
          configs: 'Key Configuration',
          os_details : 'OS Details' ,
          host_name : 'Host Name',
          mac_address : 'Mac Address',
          purchase_date: 'Purchase Date',
          working_status: 'Working Status',
          eol_date: 'EOL Date',
          residue_value: 'Residue Value',
          purchase_type: 'Purchase Type',
          ram: 'RAM',
          hard_disk: 'Hard Disk',
          processor_printer: 'Processor/Printer',
          asset_category : 'Asset Category' ,
          insured_from: 'Insured From',
          insured_to: 'Insured To',
          supplier_name: 'Supplier Name',
          warranty_type: 'Warranty Type',
          amc_vendor: 'AMC Vendor',
          warranty_expiry_date: 'Warranty Expiry Date',
          order_id: 'Order ID',
          employee_id: 'Employee ID',
          employee_email: 'Employee Email',
          company_name: 'Company',
          allocation_type: 'Allocation Type',
          department: 'Department',
          outsourced_resource: 'Outsourced',
          allocation_approved_at: 'Allocation',
          asset_location: 'Asset Location',
          main_location: 'Main Location',
          sub_location: 'Sub Location',
        };

        // Create a new array of objects with only the desired keys
        const filteredArray = response.result.map((obj) => {
          const mappedObj: any = {};
          keysToSelect.forEach((key) => {
            const columnHeader = columnMapping[key]; // Get the corresponding column header
            mappedObj[columnHeader] = obj[key];
          });
          return mappedObj;
        });

        // Create a new workbook and worksheet
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('data');

        // Add header row to worksheet
        const headerRow = worksheet.addRow(keysToSelect.map(key => columnMapping[key]));

        // Apply styles to the header row cells, specifically for "Serial Number" column
        headerRow.eachCell((cell) => {
          if (cell.value === 'Serial Number' || cell.value === 'Manufacturer' || cell.value === 'Asset Type' || cell.value === 'Asset Name' || cell.value === 'Model Number' || cell.value === 'Processor' || cell.value === 'Key Configuration' || cell.value === 'Purchased Date' || cell.value === 'OS Details' || cell.value === 'Working Status' || cell.value === 'Purchase Type' || cell.value === 'OS Details' || cell.value === 'Asset Category' || cell.value === 'Host Name' || cell.value === 'Mac Address' || cell.value === 'Supplier Name' || cell.value === 'Warranty Type' || cell.value === 'Allocated To' || cell.value === 'Allocation ' || cell.value === 'Employee Email' || cell.value === 'Company' || cell.value === 'Department'|| cell.value === 'Allocation Type'|| cell.value === 'Allocated Since' || cell.value === 'Asset Location') {
            cell.fill = {
              type: 'pattern',
              pattern: 'solid',
              fgColor: { argb: 'FFFF00' }, // Yellow background color
            };
          }
        });

        // Add data rows to worksheet
        filteredArray.forEach((row) => {
          const dataRow = worksheet.addRow(keysToSelect.map(key => row[columnMapping[key]]));
        });

        // Save the workbook
        const excelBuffer: any = workbook.xlsx.writeBuffer().then((buffer) => {
          this.saveAsExcelFile(buffer, "File");
        });
        
      } else {
        this.toaster.showToaster("error", "No records found");
        this.apihitting3 = false;
      }
    }, (error: any) => {
      // Handle error
    });
}

// Your saveAsExcelFile method
//  saveAsExcelFile(buffer: any, fileName: string): void {
//   const data: Blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
//   const downloadLink = document.createElement('a');
//   downloadLink.href = window.URL.createObjectURL(data);
//   downloadLink.download = fileName;
//   document.body.appendChild(downloadLink);
//   downloadLink.click();
//   document.body.removeChild(downloadLink);
// }

    else  if (event && event.action == "ReAllocate Asset") {
      console.log(event , 'reaalocated event')
     this.reallocationList = event.selectedData ; 
   
     this.getMasterDropdown('employee').then(  async (data: any[]) => {
      data = _.filter(data, item => {
        return item.status == 1;
      });
      data.sort((a, b) => a.name.localeCompare(b.name));
     this.employeeOptions= data
      this.reallocateOptions = data.map(item => ({
        label: `${item.name} (${item.email})`,
        value: item.name,
       
      }));
      const selectedEmployee = this.employeeOptions.find(employee => employee.name === this.reallocationList[0].allocated_to)

      
    });
    
    this.displayReallocate = true;
     }
    else if ( event && event.action == "Trigger for Audit"){
      console.log(event, "eventlike");
      let selected=[];
      for(var j=0;j<event.selectedData.length;j++){

        selected.push(event.selectedData[j] )
  
      }
      let  obj = {
        auditData : selected
      }
      this.sweetAlert
      .confirm(`Are you sure you want to Send this request?`)
      .then((value) => {
        // subcategory_id: this.data[0].subcategory_id , header_id: this.data[0].id ,
        this.globalService
          .postRequest("asset/auditAssetMail", obj)
          .subscribe((response: any) => {
            if (response && response.sc == 1) {
              this.apihitting = false;
              this.toaster.showToaster(
                "success",
                "Audit Asset triggered sucessfully"
              );
              
              window.location.reload(); 
            }
          });
      })
      .catch((value) => {});
  }
    }
  

  getTableData2(event) {
    return new Promise((resolve, reject) => {
      this.globalService
        .getRequestWithParams("asset", { type: "retired" })
        .subscribe(
          (response: any) => {
         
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
                  item.created_at &&
                  moment(item.created_at).format("DD-MM-YYYY hh:mm");
                // item.raised_date =item.raised_date && moment(item.raised_date).format("DD-MM- hh:mm");
                // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM- hh:mm HH:mm:ss");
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
    (this.display = false), (this.deAllocation = false), (this.retired = false);
    this.assetAllocation = false;
    this.deallocation = false;
    this.ApprovalData = []; 
    this.editdisplay = false ;
    this.displayReallocate = false ;
      this.reallocationList = [];
            this.reallocateOptions = [];
            this.getAllocatedData(event);
  }

  onComentClick() {
    this.display = false;
    this.displayDialog = true;
  }

  showValueChanges(event) {
    console.log("showChanges");
    setTimeout(() => {
      const dialogContent = document.querySelector(".ui-dialog-content");
      if (dialogContent) {
        dialogContent.scrollTop = 0;
      }
    });
  }
  // downloadPdf() {
  // this.globalService.downloadFile();
  
  // this.globalService.getRequestWithParams("asset/" + this.serialData).subscribe(
  //   (response: any ,) => {
  //     this.globalService.downloadFile(this.eventData.pofilename);
  //   },
  //   (error) => {
  //     console.log('Error fetching PDF data:', error);
  //   }
  // );

  // }

  triggerDownload(filePath: string, fileName: string) {
    console.log(filePath, "filePath");
    const link = document.createElement("a");
    link.href = filePath;
    link.download = fileName;
    link.target = "_blank";
    link.click();
  }
  // downloadInvoice() {
  //   this.globalService.getRequestWithParams("asset/" + this.serialData).subscribe(
  //     (response: any ,) => {
  //       this.invoiceFilePath = response.result.invoicefilepath;
  //       this.invoiceFileName = response.result.invoicefilename;
  //       this.invoiceDownload(this.invoiceFilePath, this.invoiceFileName);
  //     },
  //     (error) => {
  //       console.log('Error fetching PDF data:', error);
  //     }
  //   );
  // }
  // invoiceDownload(filePath: string, fileName: string) {
  //   const link = document.createElement('a');
  //   link.href = filePath;
  //   link.download = fileName;
  //   link.target = '_blank';
  //   link.click();
  // }
  addAllocate(event) {
    console.log(event.rowData, "eventrow");
    if (this.form && this.form.newForm) {
      this.assetDetails = this.form.newForm && this.form.newForm.value;
      const asset1 = this.form.newForm.value;
      const asset2 = this.form1.newForm.value;
      const asset3 = this.form2.newForm.value;

      let obj = {
        ...asset1,
        ...asset2,
        ...asset3,
      };
       obj['isreallocate'] = 0;
      this.apihitting = true;
      this.sweetAlert
        .confirm(`Are you sure you want to approve allocation request?`)
        .then((value) => {
          // subcategory_id: this.data[0].subcategory_id , header_id: this.data[0].id ,
          this.globalService
            .putRequest("asset/" + this.serialData + "/approve-allocation", obj)
            .subscribe((response: any) => {
              if (response && response.sc == 1) {
                this.apihitting = false;
                this.toaster.showToaster(
                  "success",
                  "Approve asset successfully"
                );
                this.display = false;
                this.getTableData(event);
                //  this.router.navigate([`/po/`]);
                // window.location.reload();

                // resolve();
              }
            });
        })
        .catch((value) => {});
    }
  }
  editAllocate(event) {
    console.log(event.rowData, "eventrow");
    if (this.form && this.form.newForm) {
     console.log(this.result , 'resultdata')
     let obj = {};
      obj['serial_number'] = this.result.serial_number;
      obj['name'] = this.result.edit_name;
      obj['type'] = this.result.type;
      obj['manufacturer'] = this.result.manufacturer;
      obj['model_number'] = this.result.model_number;
      obj['processor_printer'] = this.result.processor_printer;
      obj['ram'] = this.result.edit_ram;
      obj['hard_disk'] = this.result.edit_hard_disk;
      obj['configs'] = this.result.edit_configs;
      obj['purchase_date'] = this.result.edit_purchase_date;
      obj['working_status'] = this.result.edit_working_status;
      obj['eol_date'] = this.result.edit_eol_date;
      obj['residue_value'] = this.result.edit_residue_value;
      obj['purchase_type'] = this.result.edit_purchase_type;
      obj['asset_category'] = this.result.edit_asset_category;
     
      obj['insured_from'] = this.result.edit_insured_from;
      obj['insured_to'] = this.result.edit_insured_to;
      obj['host_name'] = this.result.edit_host_name ;
      obj['mac_address'] = this.result.edit_mac_address;
      obj['supplier_name'] = this.result.edit_supplier_name;
      obj['warranty_type'] = this.result.edit_warranty_type;
      obj['amc_vendor'] = this.result.edit_amc_vendor;
      obj['warranty_expiry_date'] = this.result.edit_warranty_expiry_date;
      obj['order_id'] = this.result.order_id;
      obj['allocated_to'] = this.result.allocated_to;
      obj['employee_id'] = this.result.employee_id;
      obj['employee_email'] = this.result.employee_email;
      obj['company_name'] = this.result.edit_company_name;
      obj['company'] = this.result.edit_company;
      obj['department'] = this.result.department;
      obj['allocation_type'] = this.result.edit_allocation_type;
      obj['outsourced_resource'] = this.result.edit_outsourced_resource;
      obj['allocated_since'] = this.result.edit_allocated_since;
      obj['allocated_till'] = this.result.allocated_till;
      obj['asset_location'] = this.result.edit_asset_location;
      obj['main_location'] = this.result.edit_main_location;
      obj['sub_location'] = this.result.edit_sub_location;
      obj['pofilename'] = this.result.pofilename;
      obj['pofilepath'] = this.result.pofilepath;
      obj['invoicefilepath'] = this.result.invoicefilepath;
      obj['invoicefilename'] = this.result.invoicefilename;
      obj['edit_approved'] = 0;
      const formData = new FormData()
      formData.set('obj' , JSON.stringify(obj) )
      this.apihitting = true;
      this.sweetAlert
        .confirm(`Are you sure you want to approve allocation request?`)
        .then((value) => {
          // subcategory_id: this.data[0].subcategory_id , header_id: this.data[0].id ,
          this.globalService
          .postRequest("asset/update/" + this.serialData , formData)
            .subscribe((response: any) => {
              if (response && response.sc == 1) {
                this.apihitting = false;
                this.toaster.showToaster(
                  "success",
                  "Approve asset successfully"
                );
                this.editdisplay = false;
                this.getTableData4(event);
                //  this.router.navigate([`/po/`]);
                // window.location.reload();

                // resolve();
              }
            });
        })
        .catch((value) => {});
    }
  }
  deAllocate(event) {
    if (this.form && this.form.newForm) {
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
            .putRequest(
              "asset/" + this.serialData + "/approve-deallocation",
              obj
            )
            .subscribe((response: any) => {
              if (response && response.sc == 1) {
                this.apihitting = false;
                this.toaster.showToaster(
                  "success",
                  " DeAllocate asset successfully"
                );
                this.deAllocation = false;
                this.getTableData1(event);
                // this.router.navigate([`/assets/`]);
                //  window.location.reload();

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
          .putRequest("asset/" + this.assetSerialNumber + "/deallocate", obj)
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
    console.log(obj, "objectcheck");

    this.apihitting = true;
    this.sweetAlert
      .confirm(`Are you sure you want to Send this request?`)
      .then((value) => {
        // subcategory_id: this.data[0].subcategory_id , header_id: this.data[0].id ,
        this.globalService
          .postRequest("asset/" + this.assetSerialNumber + "/allocate", obj)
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
 
saveReallocate() {
 this.apihitting = true;
  this.sweetAlert
    .confirm(`Are you sure you want to Send this request?`)
    .then((value) => {
      this.reallocationList.forEach(item => {
        const selectedEmployee = this.employeeOptions.find(employee => employee.name === item.allocated_to);
      
        if (selectedEmployee) {
          item.department = selectedEmployee.department;
          item.company = selectedEmployee.company;
          item.id = selectedEmployee.id;
          item.employee_email = selectedEmployee.email
          
        }
        item.isreallocate = 1;
      });

     
     
        console.log(this.reallocationList , 'reallocationList')
      const formData = new FormData();
      formData.set('obj' , JSON.stringify(this.reallocationList))
      formData.set('pofile' , this.PoFile )
        formData.set('invoicefile' , this.selectedFile)
        console.log(this.PoFile , 'checkFile' , this.selectedFile);
        
      // subcategory_id: this.data[0].subcategory_id , header_id: this.data[0].id ,
      this.globalService
        .postRequest("asset/reallocate", formData)
        .subscribe((response: any) => {
          if (response && response.sc == 1) {
            this.apihitting = false;
            this.toaster.showToaster(
              "success",
              "Allocate asset successfully"
            );
            this.displayReallocate = false ;
            this.reallocationList = [];
            this.reallocateOptions = [];
           window.location.reload();
            this.getAllocatedData(event);
            //  this.router.navigate([`/po/`]);
      
            // resolve();
          }
        } ,  (error: any) => {
            
          this.displayReallocate = false ;
          this.reallocationList = [];
          this.reallocateOptions = [];
          window.location.reload();
             this.getAllocatedData(event)
        });
    })
    
    .catch((value) => {
      
    });
}
onPofileSelected(event: any) {
  // this.isClickFile= true;
  // this.isDeleteInvoiceClicked = false;
  this.PoFile = event.target.files[0] ;
  console.log(this.PoFile, 'selected1File' , this.result)
  //  this.isDeleteIconClicked = false ;
  this.result.pofilename = this.PoFile.name;
  
  // this.allocatedFile.pofilename = this.PoFile.name;

  // console.log(this.PoFile, 'selectedFile' , this.allocatedFile)
 }
 async onFileSelected (event : any) {
  // this.isDeleteInvoiceClicked = false;
  this.selectedFile = event.target.files[0] ;
  this.result.invoicefilename = this.selectedFile.name;
  // this.allocatedFile.invoicefilename = this.selectedFile.name
  console.log(this.selectedFile , 'selectFile')
  // await this.addAsset(event);
 }

  onActionClick(event) {
    console.log("event iss", event.rowData);
    this.eventData = event.rowData;
    this.id = event.rowData.id;
    this.serialData = event.rowData.serial_number;
    if (event && event.action && event.action.label == "Approve Allocation") {
      this.display = true;
      this.globalService
        .getRequestWithParams("asset/" + this.serialData)
        .subscribe((response: any) => {
          response.result.created_at = this.asset_id = response.result.asset_id;
          response.result.purchase_date =
          response.result.purchase_date &&
          moment(response.result.purchase_date).format("DD-MM-YYYY hh:mm");
          response.result.created_at =
          response.result.created_at &&
          moment(response.result.created_at).format("DD-MM-YYYY hh:mm");
          response.result.allocation_approved_at =
          response.result.allocation_approved_at &&
          moment(response.result.allocation_approved_at).format("DD-MM-YYYY hh:mm");
        
          response.result.insured_from =
          response.result.insured_from &&
          moment(response.result.insured_from).format("DD-MM-YYYY hh:mm");
          response.result.insured_to =
          response.result.insured_to &&
          moment(response.result.insured_to).format("DD-MM-YYYY hh:mm");
          response.result.warranty_expiry_date =
          response.result.warranty_expiry_date &&
          moment(response.result.warranty_expiry_date).format("DD-MM-YYYY hh:mm");
          response.result.eol_date =
          response.result.eol_date &&
          moment(response.result.eol_date).format("DD-MM-YYYY hh:mm");
          response.result.allocated_since =
          response.result.allocated_since &&
          moment(response.result.allocated_since).format("DD-MM-YYYY hh:mm");
          this.result = response.result;
          console.log(response.result, "responseData");
          if (response.result.warranty_type == "Manufacturer") {
            console.log("vendorio");
            this.formArr2[
              _.findIndex(this.formArr2, {
                control_name: "amc_vendor",
              })
            ].hideField = true;
          }
          if (response.result.allocation_type == "Self") {
            console.log("vendorio");
            this.formArr3[
              _.findIndex(this.formArr3, {
                control_name: "outsourced_resource",
              })
            ].hideField = true;
          }

          setTimeout(() => {
            this.form.newForm.patchValue(response.result);
            this.form1.newForm.patchValue(response.result);
            this.form2.newForm.patchValue(response.result);
            // this.form1.newForm.controls["warranty_type"].subscribe(
            //   (val) => {
            //     console.log( val, 'value1234')

            //   if ( val == 'Manufacture' ) {
            //   this.formArr2[
            //     _.findIndex(this.formArr2, {
            //       control_name: "amc_vendor",
            //     })
            //   ].hideField = true;
            //  } else {
            //   this.formArr2[
            //     _.findIndex(this.formArr2, {
            //       control_name: "amc_vendor",
            //     })
            //   ].hideField = false;
            //  }

            //   }
            // )
            this.form2.newForm.controls[
              "allocation_type"
            ].valueChanges.subscribe((val) => {
              console.log(val, "value1234");
              if (val == "Self") {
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
            });
          }, 20);
        });
    }
    if (event && event.action && event.action.label == "Approve Edited Asset") {
      this.editdisplay = true;
      
      this.globalService
        .getRequestWithParams("asset/" + this.serialData)
        .subscribe((response: any) => {
          
          this.getMasterDropdown('company').then(data => {
            data = _.filter(data, item => {
              return item.status == 1
            });
            this.companyOptions = data;
            
        
        const matchingCompany = this.companyOptions.find(item => item.id === this.result.company);
           console.log(this.result , 'matchedCompany' , matchingCompany.name)
          if(matchingCompany){
           if (this.result.edit_company_name !== matchingCompany.name  && this.result.edit_company_name != null) {
          this.displayedDifferences.Company = matchingCompany.name;
        }} 
      
        console.log(this.companyOptions, 'companyOptions', this.result);
            console.log(this.companyOptions , 'companyOptions' , this.result)
        
          })
          response.result.purchase_date =
          response.result.purchase_date &&
          moment(response.result.purchase_date).format("DD-MM-YYYY hh:mm");
          response.result.created_at =
          response.result.created_at &&
          moment(response.result.created_at).format("DD-MM-YYYY hh:mm");
          response.result.allocation_approved_at =
          response.result.allocation_approved_at &&
          moment(response.result.allocation_approved_at).format("DD-MM-YYYY hh:mm");
        
          response.result.insured_from =
          response.result.insured_from &&
          moment(response.result.insured_from).format("DD-MM-YYYY hh:mm");
          response.result.insured_to =
          response.result.insured_to &&
          moment(response.result.insured_to).format("DD-MM-YYYY hh:mm");
          response.result.warranty_expiry_date =
          response.result.warranty_expiry_date &&
          moment(response.result.warranty_expiry_date).format("DD-MM-YYYY hh:mm");
          response.result.eol_date =
          response.result.eol_date &&
          moment(response.result.eol_date).format("DD-MM-YYYY hh:mm");
          response.result.allocated_since =
          response.result.allocated_since &&
          moment(response.result.allocated_since).format("DD-MM-YYYY hh:mm");
          response.result.allocated_till =
          response.result.allocated_till &&
          moment(response.result.allocated_till).format("DD-MM-YYYY hh:mm");
          response.result.edit_company_name = event.rowData.edit_company_name;
          this.result = response.result;
          this.displayedDifferences = this.getDifferences(); 
          console.log(response.result, "responseData");
          if (response.result.warranty_type == "Manufacturer") {
            console.log("vendorio");
            this.formArr2[
              _.findIndex(this.formArr2, {
                control_name: "amc_vendor",
              })
            ].hideField = true;
          }
          if (response.result.allocation_type == "Self") {
            console.log("vendorio");
            this.formArr3[
              _.findIndex(this.formArr3, {
                control_name: "outsourced_resource",
              })
            ].hideField = true;
          }
          
          setTimeout(() => {
            this.form.newForm.patchValue(response.result);
            this.form1.newForm.patchValue(response.result);
            this.form2.newForm.patchValue(response.result);
            // this.form1.newForm.controls["warranty_type"].subscribe(
            //   (val) => {
            //     console.log( val, 'value1234')

            //   if ( val == 'Manufacture' ) {
            //   this.formArr2[
            //     _.findIndex(this.formArr2, {
            //       control_name: "amc_vendor",
            //     })
            //   ].hideField = true;
            //  } else {
            //   this.formArr2[
            //     _.findIndex(this.formArr2, {
            //       control_name: "amc_vendor",
            //     })
            //   ].hideField = false;
            //  }

            //   }
            // )
            this.form2.newForm.controls[
              "allocation_type"
            ].valueChanges.subscribe((val) => {
              console.log(val, "value1234");
              if (val == "Self") {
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
            });
          }, 20);
        });
    }
    if (event && event.action && event.action.label == "Remark") {
      this.displayDialog = true;
    }
  //  else if (event &&  event.action && event.action.label == "ReAllocate Asset") {
  //   this.tableOptions = [
  //     {
  //       icon: "fa fa-download",
  //       label: "ReAllocate Asset",
  //       showSelection: false,
  //     },
  //   ]; 
  //   // delete event.rowData.actionOptions;
  //   console.log(event.rowData , 'eventData ReAllocate')
  //  this.reallocationList = [event.rowData] ;
  //  this.getMasterDropdown('employee').then((data: any[]) => {
  //   data = _.filter(data, item => {
  //     return item.status == 1;
  //   });

  //   this.employeeOptions = data.map(item => ({
  //     label: `${item.name} (${item.email})`,
  //     value: item.name,
  //     allocated_to: item.name // Not sure if you need this property, but I've included it
  //   }));
  //   let indexCompany = _.findIndex(this.formFieldDropdownArray, { control_name: 'allocated_to' });
       
  //   this.formFieldDropdownArray[indexCompany]['options'] = this.employeeOptions
  //   console.log(this.employeeOptions, 'employee');
  // });
  //   }
    if (event && event.action && event.action.label == "View Asset") {
      this.assetAllocation = true;

      this.globalService
        .getRequestWithParams("asset/" + this.serialData)
        .subscribe((response: any) => {
          response.result.purchase_date =
          response.result.purchase_date &&
          moment(response.result.purchase_date).format("DD-MM-YYYY hh:mm");
          response.result.created_at =
          response.result.created_at &&
          moment(response.result.created_at).format("DD-MM-YYYY hh:mm");
          response.result.allocation_approved_at =
          response.result.allocation_approved_at &&
          moment(response.result.allocation_approved_at).format("DD-MM-YYYY hh:mm");
        
          response.result.insured_from =
          response.result.insured_from &&
          moment(response.result.insured_from).format("DD-MM-YYYY hh:mm");
          response.result.insured_to =
          response.result.insured_to &&
          moment(response.result.insured_to).format("DD-MM-YYYY hh:mm");
          response.result.warranty_expiry_date =
          response.result.warranty_expiry_date &&
          moment(response.result.warranty_expiry_date).format("DD-MM-YYYY hh:mm");
          response.result.eol_date =
          response.result.eol_date &&
          moment(response.result.eol_date).format("DD-MM-YYYY hh:mm");
          response.result.allocated_since =
          response.result.allocated_since &&
          moment(response.result.allocated_since).format("DD-MM-YYYY hh:mm");
          response.result.allocated_till =
          response.result.allocated_till &&
          moment(response.result.allocated_till).format("DD-MM-YYYY hh:mm");
          this.result = response.result;
          if (response.result.warranty_type == "Manufacturer") {
            console.log("vendorio");
            this.formArr2[
              _.findIndex(this.formArr2, {
                control_name: "amc_vendor",
              })
            ].hideField = true;
          }
          if (response.result.allocation_type == "Self") {
            console.log("vendorio");
            this.formArr3[
              _.findIndex(this.formArr3, {
                control_name: "outsourced_resource",
              })
            ].hideField = true;
          }

          if (
            response.result.employee_email == "ithelpdesk@dlf.in" &&
            response.result.allocation_approved_at != null
          ) {
            this.allocationBtn = true;
          } else if (response.result.allocation_approved_at == null) {
            this.allocationBtn = false;
            this.deallocation = false;
          } else {
            this.deAllocationBtn = true;
          }
          console.log(event.rowData, this.form, "hhhhh");
        
          setTimeout(() => {
            this.form.newForm.patchValue(this.result);
            this.form1.newForm.patchValue(this.result);
            this.form2.newForm.patchValue(this.result);
            this.form1.newForm.controls["warranty_type"].valueChanges.subscribe(
              (val) => {
                console.log(val, "value1234");
                if (val == 2) {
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
            );
            this.form2.newForm.controls[
              "allocation_type"
            ].valueChanges.subscribe((val) => {
              console.log(val, "value1234");
              if (val == 1) {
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
            });
          }, 20);
        });
    } else if (event && event.action && event.action.label == "Deallocate") {
      this.deallocation = true;

      this.globalService
        .getRequestWithParams("asset/" + this.serialData)
        .subscribe((response: any) => {
          this.result = response.result;

         

          setTimeout(() => {
            this.form.newForm.patchValue(response.result);
            this.form1.newForm.patchValue(response.result);
            this.form2.newForm.patchValue(response.result);
          }, 20);
        });
    }
    if (event && event.action && event.action.label == "deAllocate") {
      this.deAllocation = true;

      this.globalService
        .getRequestWithParams("asset/" + this.serialData)
        .subscribe((response: any) => {
          this.result = response.result;
          if (response.result.warranty_type == "Manufacturer") {
            console.log("vendorio");
            this.formArr5[
              _.findIndex(this.formArr5, {
                control_name: "amc_vendor",
              })
            ].hideField = true;
          }
          if (response.result.allocation_type == "Self") {
            console.log("vendorio");
            this.formArr6[
              _.findIndex(this.formArr6, {
                control_name: "outsourced_resource",
              })
            ].hideField = true;
          }
          response.result.created_at = this.asset_id = response.result.asset_id;
          response.result.purchase_date =
          response.result.purchase_date &&
          moment(response.result.purchase_date).format("DD-MM-YYYY hh:mm");
          response.result.created_at =
          response.result.created_at &&
          moment(response.result.created_at).format("DD-MM-YYYY hh:mm");
          response.result.allocation_approved_at =
          response.result.allocation_approved_at &&
          moment(response.result.allocation_approved_at).format("DD-MM-YYYY hh:mm");
        
          response.result.insured_from =
          response.result.insured_from &&
          moment(response.result.insured_from).format("DD-MM-YYYY hh:mm");
          response.result.insured_to =
          response.result.insured_to &&
          moment(response.result.insured_to).format("DD-MM-YYYY hh:mm");
          response.result.warranty_expiry_date =
          response.result.warranty_expiry_date &&
          moment(response.result.warranty_expiry_date).format("DD-MM-YYYY hh:mm");
          response.result.eol_date =
          response.result.eol_date &&
          moment(response.result.eol_date).format("DD-MM-YYYY hh:mm");
          response.result.allocated_since =
          response.result.allocated_since &&
          moment(response.result.allocated_since).format("DD-MM-YYYY hh:mm");
          response.result.allocated_till =
          response.result.allocated_till &&
          moment(response.result.allocated_till).format("DD-MM-YYYY hh:mm");

          setTimeout(() => {
            this.form.newForm.patchValue(response.result);
            this.form1.newForm.patchValue(response.result);
            this.form2.newForm.patchValue(response.result);
          }, 20);
        });
    }

    if (event && event.action && event.action.label == "Approvals") {
      this.approvalsHistory = true;
    } else if (event && event.action && event.action.label == "View") {
      this.retired = true;
      console.log(event.rowData, "roeowowowo");
      this.globalService
        .getRequestWithParams("asset/" + event.rowData.id)
        .subscribe((response: any) => {
     
          if (
            response &&
            response.sc == 1 &&
            response.result &&
            response.result.length
          ) {
            _.each(response.result, (item) => {
              item["working_status"] = item.working_status;
              item["warranty_type"] = item.warranty_type;
              item["purchase_type"] = item.purchase_type;
              item["status"] = item.type == 1 ? "In Stock" : "In Use";
              item["allocation_type"] = item.allocation_type;
            });
          }
          console.log(event.rowData, "roeowowowo", response.result[0]);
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
        });
    }
  }

  raiseRequest(event) {
    if (event && event.action == "Add Asset") {
      this.display = true;
    }
    // this.router.navigate([`/Assets/assets-details`]);
  }

  downloadFile(filename) {
    this.globalService.downloadFile(filename);
  }
  showDialog() {
    this.tempComment = this.comment; // Store the current comment value
    this.displayDialog = true;
  }

  saveComment1() {
    // Perform actions with the comment data, e.g., send it to a server
    console.log(this.comment);
    this.comment = ""; // Clear the comment box
    this.displayDialog = false; // Close the dialog box
  }

  saveComment() {
    console.log("resulttttt", this.result);
    this.apihitting = true;
    this.result['remark'] = this.ApproverReasonOfRequest;
    this.result['show_remark'] = 1;
    const formData = new FormData();
    formData.set('obj' , JSON.stringify(this.result))
    this.globalService
      .postRequest("asset/update/" + this.serialData, formData)
      .subscribe(
        (response: any) => {
          this.apihitting = false;
          if (response && response.sc == 1) {
            this.toaster.showToaster("success", `Remark successfully submit`);
            this.displayDialog = false;
            this.getTableData(event);
            this.ApproverReasonOfRequest= '';
          }
          // resolve();
        },
        (error: any) => {
          this.apihitting = false;
        }
      );
  }
  cancelComment() {
    this.displayDialog = false;
  }
}
