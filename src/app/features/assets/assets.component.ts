

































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
  selected: any[] = [];
  initialAllocatedTo: any;
  ApproverReasonOfRequest: any;
  comment = "";
  tempComment = "";
  PoFile: File;
  selectedFile: File;
  pdfFilePath: string;
  theftForm: any[];
  sodForm: any[];
  escrapForm: any[];
  theftFormEdit: any[];
  sodFormEdit: any[];
  escrapFormEdit: any[];
  pdfFileName: string;
  invoiceFilePath: string;
  invoiceFileName: string;
  isMultipleSelect: boolean = true;
  isBulkSelect: boolean = true;
  tabIndex: number = 0;
  collapsed = false;
  items: MenuItem[];
  tabledata: any;
  formArr: any[];
  displayedDifferences: { [key: string]: any } = {};
  allocationColumn: any[];
  deallocationColumn: any[];
  assetMasterColumn: any[];
  assetStatusColumn: any[];
  editMasterColumn: any[];
  employeeOptions: any[] = [];
  reallocateOptions: any[] = [];
  retiredColumn: any[];
  outsourcedForm: any = [];
  appHistoryColumn: any[];
  tableData: any;
  apihitting: boolean;
  apihitting2: boolean = false;
  apihitting3: boolean = false;
  showOutsourcedForm: boolean = false;
  showTheftForm: boolean = false;
  showSoldForm: boolean = false;
  showEscrapForm: boolean = false;
  @ViewChild("form") form: any;
  @ViewChild("form1") form1: any;
  @ViewChild("form2") form2: any;
  @ViewChild("form3") form3: any;
  @ViewChild("form20") form20: any;
  @ViewChild("form21") form21: any;
  @ViewChild("form22") form22: any;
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
  role: any;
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
  assetFilterMaster: any;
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
    public authInfo: AuthService,
    
  ) {
    this.initializeForm();
    this.getColumns();
    if (this.tabIndex == 0) {
      this.getTableData3(event);
    }
    if (this.tabIndex == 5 ) {
       this.getTableData5(event)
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

    if (dialogContent) {
      dialogContent.scrollTop = 0;
    }
  }
  ngOnInit(): void {
    this.role =
    this.authInfo.userInfo.value.id && this.authInfo.userInfo.value.id ;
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
  
    const differences = this.getDifferences();
   
    this.displayedDifferences = differences; 
  
  }
  
  getDifferences(): { [key: string]: any } {
  
    
    const excludedKeys = ['type', 'approved', 'company','company_name', 'order_id', 'processor_printer'];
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
    processor_printer : 'Processor/Printer',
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
        label: "Audit Response",
        columnKeyLabel: "audit_response",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Audit Date",
        columnKeyLabel: "audit_date",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Email Triggered",
        columnKeyLabel: "email_triggered",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Email Trigger Date",
        columnKeyLabel: "trigger_date",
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
        label: "Outsourced Email",
        columnKeyLabel: "outsourced_email",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Outsourced Mob.",
        columnKeyLabel: "outsourced_mobile",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Outsourced Agency",
        columnKeyLabel: "outsourced_agency",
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
    this.assetStatusColumn = [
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
        label: "Asset Status",
        columnKeyLabel: "asset_status",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Scrap Date",
        columnKeyLabel: "scrap_date",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Scrap value",
        columnKeyLabel: "scrap_value",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Scrap Invoice",
        columnKeyLabel: "scrap_invoice_no",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Theft Date",
        columnKeyLabel: "theft_date",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Fir no",
        columnKeyLabel: "fir_number",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
   
      {
        label: "Sales Date",
        columnKeyLabel: "sales_date",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Sales Invoice",
        columnKeyLabel: "sales_invoice_no",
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
        label: "Audit Response",
        columnKeyLabel: "audit_response",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Audit Date",
        columnKeyLabel: "audit_date",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Email Triggered",
        columnKeyLabel: "email_triggered",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Email Trigger Date",
        columnKeyLabel: "trigger_date",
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
        label: "Outsourced Email",
        columnKeyLabel: "outsourced_email",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Outsourced Mob.",
        columnKeyLabel: "outsourced_mobile",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Outsourced Agency",
        columnKeyLabel: "outsourced_agency",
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
        control_name: "edit_host_name",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Mac Address",
        placeholder: "Mac Address",
        control_name: "edit_mac_address",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "OS Details",
        placeholder: "OS Details",
        control_name: "edit_os_details",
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
        {
          label: "Asset Status",
          placeholder: "Level",
          control_name: "asset_status",
          inputType: "single-select",
          options: [
            
            { label: "Theft", value: "Theft" },
            { label: "Sold to Employee", value: "Sold to Employee" },
            { label: "E-Scrap", value: "E-Scrap" },
          ],
         
          field_width: "col-md-3",
        },
      ]),
      (this.outsourcedForm = [
        {
          label: "Outsourced Resourse",
          placeholder: "Level",
          control_name: "outsourced_resource",
          inputType: "input",

          field_width: "col-md-3",
        },
        {
          label: "Outsourced Email",
          placeholder: "Level",
          control_name: "outsourced_email",
          inputType: "input",

          field_width: "col-md-3",
        },
        {
          label: "Outsourced Mob.no",
          placeholder: "Level",
          control_name: "outsourced_mobile",
          inputType: "input",

          field_width: "col-md-3",
        },
        {
          label: "Outsourced Agency",
          placeholder: "Level",
          control_name: "outsourced_agency",
          inputType: "input",

          field_width: "col-md-3",
        },
      ]
      ),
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
      (this.theftForm =    [
        {
          label: "Date of Theft",
          placeholder: "Select Date",
          control_name: "theft_date",
          inputType: "unEditable",
         
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "FIR No.",
          placeholder: "FIR Number",
          control_name: "fir_number",
          inputType: "unEditable",
         
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Remarks",
          placeholder: "Enter Remarks",
          control_name: "theft_remarks",
          inputType: "unEditable",
       
          validations: [Validators.required],
          field_width: "col-md-3",
        },
       ]) ,
       (this.sodForm = [ // Conditional fields for Sold to Employee
        {
          label: "Sales Date",
          placeholder: "Select Date",
          control_name: "sales_date",
          inputType: "unEditable",
        
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Value",
          placeholder: "Enter Value",
          control_name: "sales_value",
          inputType: "unEditable",
          
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Invoice No.",
          placeholder: "Invoice Number",
          control_name: "sales_invoice_no",
          inputType: "unEditable",
        
          validations: [Validators.required],
          field_width: "col-md-3",
        },
      ] ),
        (this.escrapForm = [ // Conditional fields for E-Scrap
        {
          label: "Scrap Date",
          placeholder: "Select Date",
          control_name: "scrap_date",
          inputType: "unEditable",
        
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Value",
          placeholder: "Enter Value",
          control_name: "scrap_value",
          inputType: "unEditable",
         
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Invoice No.",
          placeholder: "Invoice Number",
          control_name: "scrap_invoice_no",
          inputType: "unEditable",
        
          validations: [Validators.required],
          field_width: "col-md-3",
        },
       ] ) ,
       (this.theftFormEdit =    [
        {
          label: "Date of Theft",
          placeholder: "Select Date",
          control_name: "theft_date",
          inputType: "datepicker",
         
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "FIR No.",
          placeholder: "FIR Number",
          control_name: "fir_number",
          inputType: "input",
         
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Remarks",
          placeholder: "Enter Remarks",
          control_name: "theft_remarks",
          inputType: "textarea",
       
          validations: [Validators.required],
          field_width: "col-md-3",
        },
       ]) ,
       (this.sodFormEdit = [ // Conditional fields for Sold to Employee
        {
          label: "Sales Date",
          placeholder: "Select Date",
          control_name: "sales_date",
          inputType: "datepicker",
        
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Value",
          placeholder: "Enter Value",
          control_name: "sales_value",
          inputType: "number",
          
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Invoice No.",
          placeholder: "Invoice Number",
          control_name: "sales_invoice_no",
          inputType: "input",
        
          validations: [Validators.required],
          field_width: "col-md-3",
        },
      ] ),
        (this.escrapFormEdit = [ // Conditional fields for E-Scrap
        {
          label: "Scrap Date",
          placeholder: "Select Date",
          control_name: "scrap_date",
          inputType: "datepicker",
        
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Value",
          placeholder: "Enter Value",
          control_name: "scrap_value",
          inputType: "number",
         
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Invoice No.",
          placeholder: "Invoice Number",
          control_name: "scrap_invoice_no",
          inputType: "input",
        
          validations: [Validators.required],
          field_width: "col-md-3",
        },
       ] ) ,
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

      // {
      //   label: "Outsourced Resourse",
      //   placeholder: "Level",
      //   control_name: "outsourced_resource",
      //   inputType: "input",
      //   validations: [
      //     Validators.required,
      //     Validators.min(1),
      //     Validators.max(10),
      //   ],
      //   field_width: "col-md-3",
      // },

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
                  moment(item.created_at).format("YYYY-MM-DD hh:mm");
                  item.purchase_date =
                  item.purchase_date &&
                  moment(item.purchase_date).format("YYYY-MM-DD hh:mm");
                  item.insured_from =
                  item.insured_from &&
                  moment(item.insured_from).format("YYYY-MM-DD hh:mm");
                  item.insured_to =
                  item.insured_to &&
                  moment(item.insured_to).format("YYYY-MM-DD hh:mm");
                  item.warranty_expiry_date =
                  item.warranty_expiry_date &&
                  moment(item.warranty_expiry_date).format("YYYY-MM-DD hh:mm");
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
                item.created_at && moment(item.created_at).format("YYYY-MM-DD hh:mm");
                item.purchase_date =
                item.purchase_date && moment(item.purchase_date).format("YYYY-MM-DD hh:mm");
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
          
          }
        },
        (error: any) => {}
      );
  }

  onClickingCell(event) {
    const allocationSerial = event.rowData.serial_number;
   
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
              moment(item.allocated_since).format("YYYY-MM-DD hh:mm");
            item.allocated_till =
              item.allocated_till &&
              moment(item.allocated_till).format("YYYY-MM-DD hh:mm");
            item.allocation_approved_at =
              item.allocation_approved_at &&
              moment(item.allocation_approved_at).format("YYYY-MM-DD hh:mm");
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
      { icon: "fa fa-download", label: "Export Asset Data", showSelection: false },
      { icon: "fa fa-download", label: "Expired Software Data", showSelection: false },
      { icon: "fa fa-check-circle", label: "Trigger for Audit", showSelection: true },
    ];
  
    return new Promise((resolve, reject) => {
      this.globalService.getRequestWithParams("asset", { type: "asset_master" }).subscribe(
        (response: any) => {
          // Set the bulk select to true
          this.isBulkSelect = true;
  
          if (response && response.sc == 1 && response.result && response.result.length) {
            // Reset any previously selected data
            _.each(response.result, (item) => {
              item.email_triggered = item.email_triggered == 1 ? "Yes" : "No";
              item["working_status"] = item.working_status;
              item["purchase_type"] = item.purchase_type;
              item["warranty_type"] = item.warranty_type;
              item["allocation_type"] = item.allocation_type;
              item.header_id = item.id;
              item.created_at = this.asset_id = item.asset_id;
              item.allocation_approved_at = item.allocation_approved_at && moment(item.allocation_approved_at).format("YYYY-MM-DD hh:mm");
              item.created_at = item.created_at && moment(item.created_at).format("YYYY-MM-DD hh:mm");
              item.purchase_date = item.purchase_date && moment(item.purchase_date).format("YYYY-MM-DD hh:mm");
              item.insured_from = item.insured_from && moment(item.insured_from).format("YYYY-MM-DD hh:mm");
              item.insured_to = item.insured_to && moment(item.insured_to).format("YYYY-MM-DD hh:mm");
              item.warranty_expiry_date = item.warranty_expiry_date && moment(item.warranty_expiry_date).format("YYYY-MM-DD hh:mm");
              item.eol_date = item.eol_date && moment(item.eol_date).format("YYYY-MM-DD hh:mm");
              
              item.approvar_level_id == 7 || item.approvar_level_id == 8 || item.approvar_level_id == 9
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
  
            // Filter out assets with status 'theft', 'e_scrap', or 'sold_to_employee'
            const filteredAssets = response.result.filter((asset: any) => {
              return asset.asset_status !== 'theft' &&
                     asset.asset_status !== 'e_scrap' &&
                     asset.asset_status !== 'sold_to_employee';
            });

            this.assetSerialNumber = filteredAssets.length > 0 ? filteredAssets[0].serial_number : null;
            this.assetMaster = filteredAssets;
            // this.getTableData3(event);
          }
        },
        (error: any) => {
          reject();
        }
      );
    });
  }
  
  getTableData5(event) {
    this.tableOptions = [
      { icon: "fa fa-download", label: "Export Asset Data", showSelection: false },
      { icon: "fa fa-download", label: "Expired Software Data", showSelection: false },
      { icon: "fa fa-check-circle", label: "Trigger for Audit", showSelection: true },
    ];

    return new Promise((resolve, reject) => {
      this.globalService.getRequestWithParams("asset", { type: "asset_master" }).subscribe(
        (response: any) => {
          this.isBulkSelect = true;

          if (response && response.sc == 1 && response.result && response.result.length) {
            // ✅ Filter only theft, e-scrap and sold_to_employee assets
            const filteredData = response.result.filter(
              (item) =>
                item.asset_status &&
                ["theft", "e_scrap", "sold_to_employee"].includes(
                  item.asset_status.toString().toLowerCase().trim()
                )
            );

            // ✅ Format fields for filtered data
            _.each(filteredData, (item) => {
              item.email_triggered = item.email_triggered == 1 ? "Yes" : "No";
              item.header_id = item.id;
              this.asset_id = item.asset_id;

              // ✅ Format date fields
              const formatDate = (date) =>
                date ? moment(date).format("YYYY-MM-DD HH:mm") : null;

              item.allocation_approved_at = formatDate(item.allocation_approved_at);
              item.created_at = formatDate(item.created_at);
              item.purchase_date = formatDate(item.purchase_date);
              item.insured_from = formatDate(item.insured_from);
              item.insured_to = formatDate(item.insured_to);
              item.warranty_expiry_date = formatDate(item.warranty_expiry_date);
              item.eol_date = formatDate(item.eol_date);

              // ✅ Row color logic
              if ([7, 8, 9].includes(item.approvar_level_id)) {
                item.isColorYellow = 1;
              } else {
                item.isColorBlocked = 0;
              }

              // ✅ Action button
              // item.actionOptions = [
              //   {
              //     icon: "fa fa-check-circle",
              //     label: "View Asset",
              //     color: "#94d3ac",
              //   },
              // ];
            });

            // ✅ Assign filtered data to table
            this.assetFilterMaster = [...filteredData];

            if (filteredData.length) {
              this.assetSerialNumber = filteredData[0].serial_number;
            }

            // ✅ Debug (optional)
            console.log("Filtered Data (Statuses):", filteredData.map(x => x.asset_status));
          }

          resolve(true);
        },
        (error: any) => {
          reject(error);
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
           
              _.each(response.result, (item) => {
                item["working_status"] = item.working_status;
                item["purchase_type"] = item.purchase_type;

                item["warranty_type"] = item.warranty_type;
                item["allocation_type"] = item.allocation_type;
                item.header_id = item.id;
                item.created_at = this.asset_id = item.asset_id;
                item.created_at =
                item.created_at &&
                moment(item.created_at).format("YYYY-MM-DD hh:mm");
                item.allocation_approved_at =
                item.allocation_approved_at &&
                moment(item.allocation_approved_at).format("YYYY-MM-DD hh:mm");
                item.purchase_date =
                item.purchase_date &&
                moment(item.purchase_date).format("YYYY-MM-DD hh:mm");
                item.insured_from =
                item.insured_from &&
                moment(item.insured_from).format("YYYY-MM-DD hh:mm");
                item.insured_to =
                item.insured_to &&
                moment(item.insured_to).format("YYYY-MM-DD hh:mm");
                item.warranty_expiry_date =
                item.warranty_expiry_date &&
                moment(item.warranty_expiry_date).format("YYYY-MM-DD hh:mm");
                item.eol_date =
                item.eol_date &&
                moment(item.eol_date).format("YYYY-MM-DD hh:mm");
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
            
              _.each(response.result, (item) => {
                item["working_status"] = item.working_status;
                item["purchase_type"] = item.purchase_type;

                item["warranty_type"] = item.warranty_type;
                item["allocation_type"] = item.allocation_type;
                item.header_id = item.id;
                item.created_at = this.asset_id = item.asset_id;
                item.purchase_date =
                item.purchase_date &&
                moment(item.purchase_date).format("YYYY-MM-DD hh:mm");
                item.created_at =
                item.created_at &&
                moment(item.created_at).format("YYYY-MM-DD hh:mm");
                item.allocation_approved_at =
                item.allocation_approved_at &&
                moment(item.allocation_approved_at).format("YYYY-MM-DD hh:mm");
              
                item.insured_from =
                item.insured_from &&
                moment(item.insured_from).format("YYYY-MM-DD hh:mm");
                item.insured_to =
                item.insured_to &&
                moment(item.insured_to).format("YYYY-MM-DD hh:mm");
                item.warranty_expiry_date =
                item.warranty_expiry_date &&
                moment(item.warranty_expiry_date).format("YYYY-MM-DD hh:mm");
                item.eol_date =
                item.eol_date &&
                moment(item.eol_date).format("YYYY-MM-DD hh:mm");
                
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
             
            
            const matchingCompany = this.companyOptions.find(item => item.id === response.result[0].edit_company);
             const companyName = matchingCompany.name 
             this.editMaster[0].edit_company_name = companyName
            
              })
              
              this.assetSerialNumber = response.result[0].serial_number;
           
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

else if (event && event.action == "Expired Software Data") {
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
        // Filter expired assets based on eol_date
        const today = new Date();
        today.setHours(0, 0, 0, 0); // Set to start of day for accurate comparison
        
        const expiredAssets = response.result.filter((asset: any) => {
          if (!asset.eol_date) return false;
          
          const eolDate = new Date(asset.eol_date);
          eolDate.setHours(0, 0, 0, 0);
          
          return eolDate < today;
        });

        if (expiredAssets.length === 0) {
          this.toaster.showToaster("info", "No expired assets found");
          return;
        }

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
        const filteredArray = expiredAssets.map((obj) => {
          const mappedObj: any = {};
          keysToSelect.forEach((key) => {
            const columnHeader = columnMapping[key]; // Get the corresponding column header
            mappedObj[columnHeader] = obj[key];
          });
          return mappedObj;
        });

        // Create a new workbook and worksheet
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Expired Assets Data');

        // Add header row to worksheet
        const headerRow = worksheet.addRow(keysToSelect.map(key => columnMapping[key]));

        // Apply styles to the header row cells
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
          this.saveAsExcelFile(buffer, "Expired_Software_Data");
        });
        
      } else {
        this.toaster.showToaster("error", "No records found");
        this.apihitting3 = false;
      }
    }, (error: any) => {
      // Handle error
    });
}

    else  if (event && event.action == "ReAllocate Asset") {
     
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
     else if (event && event.action == "Trigger for Audit") {
      // Reset the selected array at the start of the function
      this.selected = [];
    
      for (let j = 0; j < event.selectedData.length; j++) {
        this.selected.push(event.selectedData[j]);
      }
    
      let obj = {
        auditData: this.selected
      };
    
      this.sweetAlert
        .confirm(`Are you sure you want to Send this request?`)
        .then((value) => {
          this.globalService.postRequest("asset/auditAssetMail", obj).subscribe((response: any) => {
            if (response && response.sc == 1) {
              this.apihitting = false;
              this.toaster.showToaster("success", "Audit Asset triggered successfully");
    
              // Clear the selected array after a successful operation
              this.selected = [];
              window.location.reload();
      // event.selectedData= [];
              // Fetch the table data again to update the view
              this.getTableData3(event);
    
              // Reset bulk selection flag
              // this.isBulkSelect = false;
            }
          });
        })
        .catch((value) => {
          // Handle any errors from the confirmation dialog here
        });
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
                  moment(item.created_at).format("YYYY-MM-DD hh:mm");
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
    this.showOutsourcedForm = false;
    this.showEscrapForm = false;
    this.showTheftForm = false;
    this.showSoldForm= false;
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
  // 
  //   }
  // );

  // }

  triggerDownload(filePath: string, fileName: string) {
   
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
  //       ('Error fetching PDF data:', error);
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
   
    if (this.form && this.form.newForm) {
      this.assetDetails = this.form.newForm && this.form.newForm.value;
      const asset1 = this.form.newForm.value;
      const asset2 = this.form1.newForm.value;
      const asset3 = this.form2.newForm.value;
      let allocatedSince = asset3.allocated_since;
    
      if (allocatedSince) {
        // Convert to Date object
        let date = new Date(allocatedSince.replace(' ', 'T')); // Replace space with 'T'
        // Convert to ISO string (UTC format)
        asset3.allocated_since = date.toISOString();
      }
     
      let obj = {
        ...asset1,
        ...asset2,
        ...asset3,
      };
      
      // Include outsourced form data if form is shown
      if (this.showOutsourcedForm && this.form3 && this.form3.newForm) {
        const outsourcedData = this.form3.newForm.value;
        obj = {
          ...obj,
          ...outsourcedData
        };
      }
      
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
  
    if (this.form && this.form.newForm) {
    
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
      let allocatedSince = asset3.allocated_since;
      let allocatedTill = asset3.allocated_till
      if (allocatedSince) {
        // Convert to Date object
        let date = new Date(allocatedSince.replace(' ', 'T')); // Replace space with 'T'
        // Convert to ISO string (UTC format)
        asset3.allocated_since = date.toISOString();
      }
      if (allocatedTill ){
        let date = new Date(allocatedTill.replace(' ', 'T')); // Replace space with 'T'
        // Convert to ISO string (UTC format)
        asset3.allocated_till = date.toISOString();
      }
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

     
     
     
      const formData = new FormData();
      formData.set('obj' , JSON.stringify(this.reallocationList))
      formData.set('pofile' , this.PoFile )
        formData.set('invoicefile' , this.selectedFile)
      
        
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

// assetStatusChange(e) {

//   // this.assetDetails = this.form.newForm && this.form.newForm.value;

  
//   // Check if main form is valid and conditional forms are valid if shown
//   const isMainFormValid = this.form2.newForm.valid;
//   const isTheftFormValid = !this.showTheftForm || (this.showTheftForm && this.form20?.newForm?.valid);
//   const isSoldFormValid = !this.showSoldForm || (this.showSoldForm && this.form21?.newForm?.valid);
//   const isEscrapFormValid = !this.showEscrapForm || (this.showEscrapForm && this.form22?.newForm?.valid);
  
//   if(isMainFormValid && isTheftFormValid && isSoldFormValid && isEscrapFormValid){
//   const asset1 = this.form.newForm.value;
//   const asset2 = this.form1.newForm.value;
//   const asset3 = this.form2.newForm.value;

//   // Get conditional form data safely
//   const theftData = this.showTheftForm && this.form20?.newForm ? this.form20.newForm.value : {};
//   const soldData = this.showSoldForm && this.form21?.newForm ? this.form21.newForm.value : {};
//   const escrapData = this.showEscrapForm && this.form22?.newForm ? this.form22.newForm.value : {};

//   // Initialize all possible fields with null values
//   let obj = {
  
//     ...asset3,
//     ...theftData,
//     ...soldData,
//     ...escrapData,
   
    
//   };

//   // Handle different asset statuses and populate fields accordingly
//   const assetStatus = asset3.asset_status;
  
//   if (assetStatus === 'De-allocate') {
//     obj.status = 'deallocate';
//   } else if (assetStatus === 'Theft') {
//     obj.status = 'theft';
//     // Get theft form data if available
//     if (this.showTheftForm && theftData) {
//       obj.theft_date = theftData.theft_date || null;
//       obj.fir_number = theftData.fir_number || null;
//       obj.theft_remarks = theftData.theft_remarks || null;
//     }
//   } else if (assetStatus === 'Sold to Employee') {
//     obj.status = 'sold_to_employee';
//     // Get sold form data if available
//     if (this.showSoldForm && soldData) {
//       obj.sales_date = soldData.sales_date || null;
//       obj.sales_value = soldData.sales_value || null;
//       obj.sales_invoice_no = soldData.sales_invoice_no || null;
//     }
//   } else if (assetStatus === 'E-Scrap') {
//     obj.status = 'e_scrap';
//     // Get escrap form data if available
//     if (this.showEscrapForm && escrapData) {
//       obj.scrap_date = escrapData.scrap_date || null;
//       obj.scrap_value = escrapData.scrap_value || null;
//       obj.scrap_invoice_no = escrapData.scrap_invoice_no || null;
//     }
//   }

//   const formData = new FormData()
//   formData.set('obj' , JSON.stringify(obj) )
//   this.PoFile &&  formData.set('pofile' , this.PoFile )
//   this.selectedFile && formData.set('invoicefile' , this.selectedFile)
  

  
//   this.apihitting = true;
//   this.sweetAlert
//     .confirm(`Are you sure you want to Send this request?`)
//     .then((value) => {
//       // subcategory_id: this.data[0].subcategory_id , header_id: this.data[0].id ,
//       this.globalService
//         .putRequest("asset/" + this.result.serial_number + '/deallocate', formData)
//         .subscribe((response: any) => {
//           if (response && response.sc == 1) {
//             this.apihitting = false;
//             this.toaster.showToaster(
//               "success",
//               " DeAllocate asset successfully"
//             );
//             this.deallocation = false;
//             this.getTableData3(event);
//             //  this.router.navigate([`/po/`]);
//             // window.location.reload();

//             // resolve();
//           }
//         });
//     })
//     .catch((value) => { });

// }
// else {
//   console.log('Form validation failed');
//   console.log('Form9 controls with errors:');
//   Object.keys(this.form2.newForm.controls).forEach(key => {
//     const control = this.form2.newForm.controls[key];
//     if (control.errors) {
//       console.log(`${key}:`, control.errors);
//     }
//   });
//   this.form2.isFormInvalid = true;
  
//   // Set validation errors for conditional forms if they are shown
//   if (this.showTheftForm && this.form20?.newForm) {
//     this.form20.isFormInvalid = true;
//   }
//   if (this.showSoldForm && this.form21?.newForm) {
//     this.form21.isFormInvalid = true;
//   }
//   if (this.showEscrapForm && this.form22?.newForm) {
//     this.form22.isFormInvalid = true;
//   }
// }}

assetStatusChange(e?: any) {
  // Helper to safely format dates
  const sanitizeDate = (value: any) => {
    if (!value) return null; // null, undefined, empty string
    const m = moment(value);
    return m.isValid() ? m.format('YYYY-MM-DD HH:mm') : null;
  };

  // Check main form and conditional forms
  const isMainFormValid = this.form2.newForm.valid;
  const isTheftFormValid = !this.showTheftForm || (this.showTheftForm && this.form20?.newForm?.valid);
  const isSoldFormValid = !this.showSoldForm || (this.showSoldForm && this.form21?.newForm?.valid);
  const isEscrapFormValid = !this.showEscrapForm || (this.showEscrapForm && this.form22?.newForm?.valid);

  if (!(isMainFormValid && isTheftFormValid && isSoldFormValid && isEscrapFormValid)) {
    console.log('Form validation failed');

    // Mark forms invalid
    this.form2.isFormInvalid = true;
    this.showTheftForm && (this.form20.isFormInvalid = true);
    this.showSoldForm && (this.form21.isFormInvalid = true);
    this.showEscrapForm && (this.form22.isFormInvalid = true);

    // Log errors
    Object.keys(this.form2.newForm.controls).forEach(key => {
      const control = this.form2.newForm.controls[key];
      if (control.errors) console.log(`${key}:`, control.errors);
    });

    return;
  }

  // Get values from all forms safely
  const asset3 = this.form2.newForm.value;
  const theftData = this.showTheftForm ? this.form20?.newForm?.value || {} : {};
  const soldData = this.showSoldForm ? this.form21?.newForm?.value || {} : {};
  const escrapData = this.showEscrapForm ? this.form22?.newForm?.value || {} : {};

  // Merge all form data
  let obj: any = { ...asset3 };

  const assetStatus = asset3.asset_status?.toLowerCase();

  if (assetStatus === 'de-allocate') {
    obj.status = 'deallocate';
  } else if (assetStatus === 'theft') {
    obj.status = 'theft';
    obj.theft_date = sanitizeDate(theftData.theft_date);
    obj.fir_number = theftData.fir_number || null;
    obj.theft_remarks = theftData.theft_remarks || null;
  } else if (assetStatus === 'sold to employee') {
    obj.status = 'sold_to_employee';
    obj.sales_date = sanitizeDate(soldData.sales_date);
    obj.sales_value = soldData.sales_value || null;
    obj.sales_invoice_no = soldData.sales_invoice_no || null;
  } else if (assetStatus === 'e-scrap') {
    obj.status = 'e_scrap';
    obj.scrap_date = sanitizeDate(escrapData.scrap_date);
    obj.scrap_value = escrapData.scrap_value || null;
    obj.scrap_invoice_no = escrapData.scrap_invoice_no || null;
  }

  // Convert any empty string to null
  Object.keys(obj).forEach(key => {
    if (obj[key] === '') obj[key] = null;
  });

  // Prepare FormData
  const formData = new FormData();
  formData.set('obj', JSON.stringify(obj));
  this.PoFile && formData.set('pofile', this.PoFile);
  this.selectedFile && formData.set('invoicefile', this.selectedFile);

  this.apihitting = true;

  this.sweetAlert.confirm(`Are you sure you want to Send this request?`)
    .then(() => {
      this.globalService
        .putRequest(`asset/${this.result.serial_number}/deallocate`, formData)
        .subscribe((response: any) => {
          this.apihitting = false;
          if (response?.sc === 1) {
            this.toaster.showToaster('success', 'Asset deallocated successfully');
            this.assetAllocation = false;
            this.getTableData5(e);;
          }
        }, (error) => {
          this.apihitting = false;
          console.error('API Error:', error);
        });
    })
    .catch(() => {
      this.apihitting = false;
    });
}

onPofileSelected(event: any) {
  // this.isClickFile= true;
  // this.isDeleteInvoiceClicked = false;
  this.PoFile = event.target.files[0] ;

  //  this.isDeleteIconClicked = false ;
  this.result.pofilename = this.PoFile.name;
  
  // this.allocatedFile.pofilename = this.PoFile.name;

  // (this.PoFile, 'selectedFile' , this.allocatedFile)
 }
 async onFileSelected (event : any) {
  // this.isDeleteInvoiceClicked = false;
  this.selectedFile = event.target.files[0] ;
  this.result.invoicefilename = this.selectedFile.name;
  // this.allocatedFile.invoicefilename = this.selectedFile.name

  // await this.addAsset(event);
 }

  onActionClick(event) {
 
    this.eventData = event.rowData;
    this.id = event.rowData.id;
    this.serialData = event.rowData.serial_number;
    this.showEscrapForm = false ;
    this.showOutsourcedForm = false ;
    this.showSoldForm = false;
    this.showTheftForm= false;
    if (event && event.action && event.action.label == "Approve Allocation") {
      this.display = true;
      this.globalService
        .getRequestWithParams("asset/" + this.serialData)
        .subscribe((response: any) => {
          response.result.created_at = this.asset_id = response.result.asset_id;
          response.result.purchase_date =
          response.result.purchase_date &&
          moment(response.result.purchase_date).format("YYYY-MM-DD hh:mm");
          response.result.created_at =
          response.result.created_at &&
          moment(response.result.created_at).format("YYYY-MM-DD hh:mm");
          response.result.allocation_approved_at =
          response.result.allocation_approved_at &&
          moment(response.result.allocation_approved_at).format("YYYY-MM-DD hh:mm");
        
          response.result.insured_from =
          response.result.insured_from &&
          moment(response.result.insured_from).format("YYYY-MM-DD hh:mm");
          response.result.insured_to =
          response.result.insured_to &&
          moment(response.result.insured_to).format("YYYY-MM-DD hh:mm");
          response.result.warranty_expiry_date =
          response.result.warranty_expiry_date &&
          moment(response.result.warranty_expiry_date).format("YYYY-MM-DD hh:mm");
          response.result.eol_date =
          response.result.eol_date &&
          moment(response.result.eol_date).format("YYYY-MM-DD hh:mm");
          response.result.allocated_since =
          response.result.allocated_since &&
          moment(response.result.allocated_since).format("YYYY-MM-DD HH:mm");
          if (response.result.scrap_date) {
            response.result.scrap_date =
            response.result.scrap_date &&
            moment(response.result.scrap_date).format("YYYY-MM-DD hh:mm"); }
          this.result = response.result;
         
          if (response.result.warranty_type == "Manufacturer") {
         
            this.formArr2[
              _.findIndex(this.formArr2, {
                control_name: "amc_vendor",
              })
            ].hideField = true;
          }
        
            if (response.result.allocation_type == "Outsourced") {
            this.showOutsourcedForm = true;
          }
          else if (response.result.asset_status == 'Theft') {
            this.showTheftForm = true;
          } else if (response.result.asset_status == 'Sold to Employee') {
            this.showSoldForm = true;
          } else if (response.result.asset_status == 'E-Scrap') {
            this.showEscrapForm = true;
          }
          setTimeout(() => {
            this.form.newForm.patchValue(response.result);
            this.form1.newForm.patchValue(response.result);
            this.form2.newForm.patchValue(response.result);
            
            // Patch data to outsourced form if allocation type is Outsourced
            if (response.result.allocation_type == "Outsourced") {
              this.form3.newForm.patchValue(response.result);
            }
            if (response.result.asset_status == 'Theft') {
              if (this.form20 && this.form20.newForm) {
              this.form20.newForm.patchValue(response.result);
              }
            } else if (response.result.asset_status == 'Sold to Employee') {
              if (this.form21 && this.form21.newForm) {
              this.form21.newForm.patchValue(response.result);
              }
            } else if (response.result.asset_status == 'E-Scrap') {
              if (this.form22 && this.form22.newForm) {
              this.form22.newForm.patchValue(response.result);
              }
            }
            
            // this.form1.newForm.controls["warranty_type"].subscribe(
            //   (val) => {
            //     ( val, 'value1234')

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
              
              if (val == "Self") {
             
                this.showOutsourcedForm = false;
              } else {
                
                this.showOutsourcedForm = true;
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
         
          if(matchingCompany){
           if (this.result.edit_company_name !== matchingCompany.name  && this.result.edit_company_name != null) {
          this.displayedDifferences.Company = matchingCompany.name;
        }} 
      
      
        
          })
         
          response.result.edit_company_name = event.rowData.edit_company_name;
          this.result = response.result;
          this.displayedDifferences = this.getDifferences(); 
         
          if (response.result.warranty_type == "Manufacturer") {
       
            this.formArr2[
              _.findIndex(this.formArr2, {
                control_name: "amc_vendor",
              })
            ].hideField = true;
          }
          if (response.result.allocation_type == "Self") {
           
         
            this.showOutsourcedForm = false;
          } else if (response.result.allocation_type == "Outsourced") {
            this.showOutsourcedForm = true;
          }
          
          setTimeout(() => {
            this.form.newForm.patchValue(response.result);
            this.form1.newForm.patchValue(response.result);
            this.form2.newForm.patchValue(response.result);
            
            // Patch data to outsourced form if allocation type is Outsourced
            if (response.result.allocation_type == "Outsourced") {
              this.form3.newForm.patchValue(response.result);
            }
            
            // this.form1.newForm.controls["warranty_type"].subscribe(
            //   (val) => {
            //     ( val, 'value1234')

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
          
              if (val == "Self") {
               
                this.showOutsourcedForm = false;
              } else {
               
                this.showOutsourcedForm = true;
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
  //   (event.rowData , 'eventData ReAllocate')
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
  //   (this.employeeOptions, 'employee');
  // });
  //   }
    if (event && event.action && event.action.label == "View Asset") {
      this.assetAllocation = true;

      this.globalService
        .getRequestWithParams("asset/" + this.serialData)
        .subscribe((response: any) => {
          response.result.purchase_date =
          response.result.purchase_date &&
          moment(response.result.purchase_date).format("YYYY-MM-DD HH:mm");
          response.result.created_at =
          response.result.created_at &&
          moment(response.result.created_at).format("YYYY-MM-DD HH:mm");
          response.result.allocation_approved_at =
          response.result.allocation_approved_at &&
          moment(response.result.allocation_approved_at).format("YYYY-MM-DD HH:mm");
        
          response.result.insured_from =
          response.result.insured_from &&
          moment(response.result.insured_from).format("YYYY-MM-DD HH:mm");
          response.result.insured_to =
          response.result.insured_to &&
          moment(response.result.insured_to).format("YYYY-MM-DD HH:mm");
          response.result.warranty_expiry_date =
          response.result.warranty_expiry_date &&
          moment(response.result.warranty_expiry_date).format("YYYY-MM-DD HH:mm");
          response.result.eol_date =
          response.result.eol_date &&
          moment(response.result.eol_date).format("YYYY-MM-DD HH:mm");
          response.result.allocated_since =
          response.result.allocated_since &&
          moment(response.result.allocated_since).format("YYYY-MM-DD HH:mm");
          response.result.allocated_till =
          response.result.allocated_till &&
          moment(response.result.allocated_till).format("YYYY-MM-DD HH:mm");
         
      
          this.result = response.result;
          if (response.result.warranty_type == "Manufacturer") {
           
            this.formArr2[
              _.findIndex(this.formArr2, {
                control_name: "amc_vendor",
              })
            ].hideField = true;
          }
          if (response.result.allocation_type == "Self") {
          
          
            this.showOutsourcedForm = false;
          } else if (response.result.allocation_type == "Outsourced") {
            this.showOutsourcedForm = true;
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
          this.form2.newForm.controls["asset_status"].valueChanges.subscribe(
            (val) => {
              // Reset all form visibility
              this.showTheftForm = false;
              this.showSoldForm = false;
              this.showEscrapForm = false;
        console.log(val , 'asset change value')
              // Show specific form based on asset status
              if (val == 'Theft') {
                this.showTheftForm = true;
              } else if (val == 'Sold to Employee') {
                this.showSoldForm = true;
              } else if (val == 'E-Scrap') {
                this.showEscrapForm = true;
              }
              // For 'De-allocate', no additional form is shown
            }
          );
        
          setTimeout(() => {
            this.form.newForm.patchValue(this.result);
            this.form1.newForm.patchValue(this.result);
            this.form2.newForm.patchValue(this.result);
            if (response.result.allocation_type == "Outsourced") {
              this.form3.newForm.patchValue(response.result);
            }
         
            
        
          
            this.form1.newForm.controls["warranty_type"].valueChanges.subscribe(
              (val) => {
            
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
          
              if (val == 1) {
              this.showOutsourcedForm = false ;
              } else {
              this.showOutsourcedForm = true;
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
      this.showOutsourcedForm = false;
          this.showTheftForm = false;
          this.showSoldForm = false;
          this.showEscrapForm = false;
      this.globalService
        .getRequestWithParams("asset/" + this.serialData)
        .subscribe((response: any) => {
          this.result = response.result;
          
          // Hide AMC vendor field if warranty type is Manufacturer
          if (response.result.warranty_type == "Manufacturer") {
            this.formArr5[
              _.findIndex(this.formArr5, {
                control_name: "amc_vendor",
              })
            ].hideField = true;
          }
          
          // Hide outsourced resource field if allocation type is Self
         
          
          // Format dates
          response.result.created_at = this.asset_id = response.result.asset_id;
          response.result.purchase_date =
            response.result.purchase_date &&
            moment(response.result.purchase_date).format("YYYY-MM-DD HH:mm");
          response.result.created_at =
            response.result.created_at &&
            moment(response.result.created_at).format("YYYY-MM-DD HH:mm");
          response.result.allocation_approved_at =
            response.result.allocation_approved_at &&
            moment(response.result.allocation_approved_at).format("YYYY-MM-DD HH:mm");
          response.result.insured_from =
            response.result.insured_from &&
            moment(response.result.insured_from).format("YYYY-MM-DD HH:mm");
          response.result.insured_to =
            response.result.insured_to &&
            moment(response.result.insured_to).format("YYYY-MM-DD HH:mm");
          response.result.warranty_expiry_date =
            response.result.warranty_expiry_date &&
            moment(response.result.warranty_expiry_date).format("YYYY-MM-DD HH:mm");
          response.result.eol_date =
            response.result.eol_date &&
            moment(response.result.eol_date).format("YYYY-MM-DD HH:mm");
          response.result.allocated_since =
            response.result.allocated_since &&
            moment(response.result.allocated_since).format("YYYY-MM-DD HH:mm");
          response.result.allocated_till =
            response.result.allocated_till &&
            moment(response.result.allocated_till).format("YYYY-MM-DD HH:mm");
            if (response.result.scrap_date) {
              response.result.scrap_date =
              response.result.scrap_date &&
              moment(response.result.scrap_date).format("YYYY-MM-DD HH:mm"); }
          // Show conditional forms based on asset status
          console.log('Asset Status:', response.result.asset_status);
          console.log('Allocation Type:', response.result.allocation_type);
          
          // Reset all form visibility first
        
          
          // Show forms based on conditions (not mutually exclusive)
          if (response.result.allocation_type == "Outsourced") {
            this.showOutsourcedForm = true;
            console.log('Outsourced form set to true');
          }
          
          if (response.result.asset_status == 'theft') {
            this.showTheftForm = true;
          } else if (response.result.asset_status == 'sold_to_employee') {
            this.showSoldForm = true;
          } else if (response.result.asset_status == 'e_scrap') {
            this.showEscrapForm = true;
          }
          
    
          
          // Force change detection to ensure forms are rendered
      
              
          setTimeout(() => {
            this.form.newForm.patchValue(this.result);
            this.form1.newForm.patchValue(this.result);
            this.form2.newForm.patchValue(this.result);
           
            if (response.result.allocation_type == "Outsourced") {
              this.form3.newForm.patchValue(response.result);
            }
            if (this.result.asset_status == 'theft') {
              if (this.form20 && this.form20.newForm) {
              this.form20.newForm.patchValue(this.result);
              }
            } else if (this.result.asset_status == 'sold_to_employee') {
              if (this.form21 && this.form21.newForm) {
              this.form21.newForm.patchValue(this.result);
              }
            } else if (this.result.asset_status == 'e_scrap') {
              if (this.form22 && this.form22.newForm) {
              this.form22.newForm.patchValue(this.result);
              }
            }
            
            this.form22.newForm.patchValue(this.result);
            this.form1.newForm.controls["warranty_type"].valueChanges.subscribe(
              (val) => {
            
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
          
              if (val == 1) {
                this.showOutsourcedForm = false;
              } else {
                this.showOutsourcedForm = true;
             
              }
            });
          }, 20);
          // Patch main forms first with increased timeout
     // Increased from 20ms to 100ms
        });
    }

    if (event && event.action && event.action.label == "Approvals") {
      this.approvalsHistory = true;
    } else if (event && event.action && event.action.label == "View") {
      this.retired = true;
      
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
       
          response.result[0] = _.omit(response.result[0]);
          for (var key in response.result[0]) {
            response.result[0][key] =
              response.result[0][key] && response.result[0][key].toString();
          }
        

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
  
    this.comment = ""; // Clear the comment box
    this.displayDialog = false; // Close the dialog box
  }

  saveComment() {
   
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
