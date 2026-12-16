import { Component, OnInit ,  ViewChild } from '@angular/core';
import { GlobalService } from "src/app/core/services/global/global.service";
import * as _ from "underscore";
import * as moment from "moment";
import { Validators } from "@angular/forms";
import { AuthService } from "src/app/core/services/auth/auth.service";
import { SweetAlertService } from "src/app/core/services/sweetalert/sweetalert.service";
import { ToasterService } from "src/app/core/services/toaster/toaster.service";
import { MasterService } from "src/app/core/services/master/master.service";
@Component({
  selector: 'app-allocate-asset',
  templateUrl: './allocate-asset.component.html',
  styleUrls: ['./allocate-asset.component.scss']
})
export class AllocateAssetComponent implements OnInit {
  tabIndex: number = 0;
  tabledataAll: any;
  allocatedAsset: any;
  allocateMasterColumn: any[];
  assetAllocation: boolean;
  serialData: any;
  result: any;
  formArr1: any = [];
  formArr2: any = [];
  formArr3: any = [];
  outsourcedForm: any = [];
  showOutsourcedForm: boolean = false;

  
  // Acknowledgement of Assets properties
  acknowledgementColumn: any[] = [];
  genericIdsColumn : any[] = [] ;
  acknowledgementData: any = [];
  genericIdsData : any = [] ;
  isGenericIdsBulkSelect = false;
  genericIdsBulkCheckboxEnabled = false;
  genericIdsTableOptions: any[] = [];
  genericIdFormArr: any[] = [];
  genericIdDialogVisible = false;
  genericIdSaving = false;
  companyOptions: any[] = [];
  employeeOptions: any[] = [];
  pendingGenericIdsColumn: any[] = [];
  pendingGenericIdsData: any = [];
  isPendingGenericIdsBulkSelect = false;
  pendingGenericIdsTableOptions: any[] = [];
  pendingGenericIdsLoading = false;
  genericIdsLoading = false;
  @ViewChild("form") form: any;
  @ViewChild("formGenericId") formGenericId: any;
  @ViewChild("form1") form1: any;
  @ViewChild("form2") form2: any;
  @ViewChild("form3") form3: any;

  role: any;
  assetAcknowledgement: boolean;
  constructor(private globalService : GlobalService ,public authInfo: AuthService, private sweetAlert: SweetAlertService, private toaster: ToasterService, private masterService: MasterService) { }

  get canManageGenericIds(): boolean {
    const role = this.authInfo.userInfo.value && this.authInfo.userInfo.value.role;
    return role == 1 || role == 3 || role == 4;
  }

  get canAddGenericIds(): boolean {
    const role = this.authInfo.userInfo.value && this.authInfo.userInfo.value.role;
    return role == 1 || role == 4;
  }

  get canApproveGenericIds(): boolean {
    const user = this.authInfo.userInfo.value;
    if (!user) {
      return false;
    }
    return Number(user.role) === 1 && user.role_name === "ADMIN";
  }

  get loggedInUserEmail(): string {
    const email =
      this.authInfo.userInfo.value && this.authInfo.userInfo.value.email;
    return email ? String(email).trim().toLowerCase() : "";
  }

  isGenericIdPendingForUser(item: any): boolean {
    const status = String(item.acknowledgement_status || "Pending")
      .trim()
      .toLowerCase();
    const rowEmail = String(item.employee_email || "")
      .trim()
      .toLowerCase();
    return (
      !!this.loggedInUserEmail &&
      rowEmail === this.loggedInUserEmail &&
      status === "pending"
    );
  }

  isGenericIdRowEligibleForBulk(item: any): boolean {
    const status = String(item.acknowledgement_status || "Pending")
      .trim()
      .toLowerCase();
    if (status !== "pending") {
      return false;
    }
    if (!this.canManageGenericIds) {
      return true;
    }
    return this.isGenericIdPendingForUser(item);
  }

  formatGenericIdWarrantyExpiry(item: any): void {
    item.warranty_expiry =
      item.warranty_expiry && moment(item.warranty_expiry).isValid()
        ? moment(item.warranty_expiry).format("YYYY-MM-DD")
        : "2027-03-31";
  }

  prepareGenericIdRow(item: any): void {
    const status = String(item.acknowledgement_status || "Pending").trim();
    item.acknowledgement_status =
      status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
    item.allocated_to =
      item.employee_email || item.allocation_id || item.id || "-";
    this.formatGenericIdWarrantyExpiry(item);
    const isEligible = this.isGenericIdRowEligibleForBulk(item);
    item.showBulkCheckbox =
      this.genericIdsBulkCheckboxEnabled && isEligible;

    if (isEligible) {
      item.actionOptions = [
        {
          icon: "fa fa-check",
          label: "Accept",
          color: "rgb(76, 175, 80)",
        },
        {
          icon: "fa fa-times",
          label: "Reject",
          color: "rgb(244, 67, 54)",
        },
      ];
      // Hide row checkbox while Accept/Reject row actions are active
      item.showBulkCheckbox = false;
    } else {
      item.actionOptions = [];
    }
  }

  ngOnInit(): void {
    this.getColumns();
    this.initializeForm();
    this.getTableData(event);
  }
  getColumns() {
    this.allocateMasterColumn = [
      // {
      //   label: 'Employee ID',
      //   columnKeyLabel: 'empid',
      //   columnKeyId: 'value',
      //   filterType: 'input',
      //   filterKey: 'name',
      // },
      {
        label: "Audit Asset",
        columnKeyLabel: "needs_audit",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: " Asset Type",
        columnKeyLabel: "type",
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
        label: "Allocation Type",
        columnKeyLabel: "allocation_type",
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
        label: "Allocated Since",
        columnKeyLabel: "allocated_since",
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
        label: "Department",
        columnKeyLabel: "department",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      // {
      //   label: "Asset Name",
      //   columnKeyLabel: "name",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },

    
    

      // {
      //   label: "Key Configuration",
      //   columnKeyLabel: "configs",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Date of Purchase",
      //   columnKeyLabel: "purchase_date",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Working Status",
      //   columnKeyLabel: "working_status",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "EOL Date",
      //   columnKeyLabel: "eol_date",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Residue Value",
      //   columnKeyLabel: "residue_value",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Purchase Type",
      //   columnKeyLabel: "purchase_type",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },

    
      // {
      //   label: "Processor/Printer",
      //   columnKeyLabel: "processor_printer",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Insured From",
      //   columnKeyLabel: "insured_from",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Insured To",
      //   columnKeyLabel: "insured_to",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Supplier Name",
      //   columnKeyLabel: "supplier_name",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Warranty Type",
      //   columnKeyLabel: "warranty_type",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "AMC Vendor",
      //   columnKeyLabel: "amc_vendor",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: " Warranty Exp Date",
      //   columnKeyLabel: "warranty_expiry_date",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Order Id",
      //   columnKeyLabel: "order_id",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },

    
      // {
      //   label: "Employee email",
      //   columnKeyLabel: "employee_email",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
     
      // {
      //   label: "Outsourced",
      //   columnKeyLabel: "outsourced_resource",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Allocation",
      //   columnKeyLabel: "allocation_approved_at",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Asset Location",
      //   columnKeyLabel: "asset_location",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Main Location",
      //   columnKeyLabel: "main_location",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Sub Location",
      //   columnKeyLabel: "sub_location",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Installation Report",
      //   columnKeyLabel: "pofilename",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "pofilename",
      //   isClickable: true,
      // },
      // {
      //   label: "Invoice",
      //   columnKeyLabel: "invoicefilename",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "invoicefilename",
      //   isClickable: true,
      // },
    ];

    // Acknowledgement of Assets columns (same as allocate assets)
    this.acknowledgementColumn = [
      // {
      //   label: 'Employee ID',
      //   columnKeyLabel: 'empid',
      //   columnKeyId: 'value',
      //   filterType: 'input',
      //   filterKey: 'name',
      // },
      {
        label: "Audit Asset",
        columnKeyLabel: "needs_audit",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: " Asset Type",
        columnKeyLabel: "type",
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
        label: "Allocation Type",
        columnKeyLabel: "allocation_type",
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
        label: "Allocated Since",
        columnKeyLabel: "allocated_since",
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
        label: "Department",
        columnKeyLabel: "department",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      // {
      //   label: "Asset Name",
      //   columnKeyLabel: "name",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },

    
    

      // {
      //   label: "Key Configuration",
      //   columnKeyLabel: "configs",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Date of Purchase",
      //   columnKeyLabel: "purchase_date",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Working Status",
      //   columnKeyLabel: "working_status",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "EOL Date",
      //   columnKeyLabel: "eol_date",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Residue Value",
      //   columnKeyLabel: "residue_value",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Purchase Type",
      //   columnKeyLabel: "purchase_type",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },

    
      // {
      //   label: "Processor/Printer",
      //   columnKeyLabel: "processor_printer",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Insured From",
      //   columnKeyLabel: "insured_from",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Insured To",
      //   columnKeyLabel: "insured_to",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Supplier Name",
      //   columnKeyLabel: "supplier_name",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Warranty Type",
      //   columnKeyLabel: "warranty_type",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "AMC Vendor",
      //   columnKeyLabel: "amc_vendor",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: " Warranty Exp Date",
      //   columnKeyLabel: "warranty_expiry_date",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Order Id",
      //   columnKeyLabel: "order_id",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },

    
      // {
      //   label: "Employee email",
      //   columnKeyLabel: "employee_email",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
     
      // {
      //   label: "Outsourced",
      //   columnKeyLabel: "outsourced_resource",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Allocation",
      //   columnKeyLabel: "allocation_approved_at",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Asset Location",
      //   columnKeyLabel: "asset_location",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Main Location",
      //   columnKeyLabel: "main_location",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Sub Location",
      //   columnKeyLabel: "sub_location",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      // },
      // {
      //   label: "Installation Report",
      //   columnKeyLabel: "pofilename",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "pofilename",
      //   isClickable: true,
      // },
      // {
      //   label: "Invoice",
      //   columnKeyLabel: "invoicefilename",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "invoicefilename",
      //   isClickable: true,
      // },
    ];

    this.genericIdsColumn = [
      {
        label: "Allocation ID",
        columnKeyLabel: "allocation_id",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "gid_allocation_id",
      },
      {
        label: "Company",
        columnKeyLabel: "company_name",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "gid_company",
      },
      {
        label: "Department",
        columnKeyLabel: "department",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "gid_department",
      },
      {
        label: "License Type",
        columnKeyLabel: "license_type",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "gid_license_type",
      },
      {
        label: "Warranty Expiry",
        columnKeyLabel: "warranty_expiry",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "gid_warranty_expiry",
      },
      {
        label: "Employee Email",
        columnKeyLabel: "employee_email",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "gid_employee_email",
      },
      {
        label: "Status",
        columnKeyLabel: "acknowledgement_status",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "gid_acknowledgement_status",
      },
    ]

    this.pendingGenericIdsColumn = [
      {
        label: "Allocation ID",
        columnKeyLabel: "allocation_id",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "pgid_allocation_id",
      },
      {
        label: "Company",
        columnKeyLabel: "company_name",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "pgid_company",
      },
      {
        label: "Department",
        columnKeyLabel: "department",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "pgid_department",
      },
      {
        label: "License Type",
        columnKeyLabel: "license_type",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "pgid_license_type",
      },
      {
        label: "Warranty Expiry",
        columnKeyLabel: "warranty_expiry",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "pgid_warranty_expiry",
      },
      {
        label: "Employee Email",
        columnKeyLabel: "employee_email",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "pgid_employee_email",
      },
      {
        label: "Approval Status",
        columnKeyLabel: "approval_status",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "pgid_approval_status",
      },
    ]

    this.genericIdsTableOptions = [
      { icon: "fa fa-check", label: "Accept", showSelection: true },
      { icon: "fa fa-times", label: "Reject", showSelection: true },
    ];

    this.pendingGenericIdsTableOptions = [
      { icon: "fa fa-check", label: "Approve", showSelection: true },
      { icon: "fa fa-times", label: "Reject", showSelection: true },
    ];
  }

  initializeGenericIdForm() {
    this.genericIdFormArr = [
      {
        label: "Employee Email",
        placeholder: "Employee Email",
        control_name: "employee_email",
        inputType: "single-select",
        options: this.employeeOptions,
        validations: [Validators.required],
        field_width: "col-md-6",
      },
      {
        label: "Employee",
        placeholder: "Employee",
        control_name: "employee_name",
        inputType: "unEditable",
        field_width: "col-md-6",
      },
      {
        label: "Department",
        placeholder: "Department",
        control_name: "department",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-6",
      },
      {
        label: "Company",
        placeholder: "Company",
        control_name: "company",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-6",
      },
      {
        label: "Allocation ID",
        placeholder: "Allocation ID",
        control_name: "allocation_id",
        inputType: "input",
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: "col-md-6",
      },
      {
        label: "License Type",
        placeholder: "License Type",
        control_name: "license_type",
        inputType: "input",
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: "col-md-6",
      },
    ];
  }

  openAddGenericIdDialog() {
    Promise.all([
      this.masterService.getMaster("company"),
      this.masterService.getMaster("employee"),
    ]).then(([companyData, employeeData]: any[]) => {
      this.companyOptions = (companyData || []).filter((item) => item.status == 1);
      this.employeeOptions = (employeeData || []).filter((item) => item.status == 1);
      _.each(this.employeeOptions, (item) => {
        item.label = `${item.name} (${item.email})`;
        item.value = item.email;
      });
      this.initializeGenericIdForm();
      this.genericIdDialogVisible = true;
      setTimeout(() => {
        if (this.formGenericId && this.formGenericId.newForm) {
          this.formGenericId.newForm.reset();
          this.setupGenericIdEmployeeChange();
        }
      }, 50);
    });
  }

  getCompanyNameById(companyId: any): string {
    const match = (this.companyOptions || []).find(
      (item) =>
        item.id == companyId ||
        item.value == companyId ||
        String(item.id) === String(companyId)
    );
    return match ? match.label || match.name || "" : "";
  }

  resolveCompanyId(value: any): number | null {
    if (value == null || value === "") {
      return null;
    }
    const numeric = Number(value);
    if (!isNaN(numeric) && numeric > 0) {
      return numeric;
    }
    const match = (this.companyOptions || []).find(
      (item) =>
        item.id == value ||
        item.value == value ||
        item.label === value ||
        item.name === value
    );
    return match && match.id != null ? Number(match.id) : null;
  }

  setupGenericIdEmployeeChange() {
    if (!this.formGenericId || !this.formGenericId.newForm) {
      return;
    }
    const emailControl = this.formGenericId.newForm.controls["employee_email"];
    if (!emailControl) {
      return;
    }
    emailControl.valueChanges.subscribe((email) => {
      const employee = this.employeeOptions.find((item) => item.email === email);
      if (!employee) {
        return;
      }
      const companyId = this.resolveCompanyId(employee.company);
      this.formGenericId.newForm.patchValue({
        employee_name: employee.name,
        department: employee.department,
        company:
          this.getCompanyNameById(companyId != null ? companyId : employee.company) ||
          employee.company_name ||
          "",
      });
    });
  }

  closeGenericIdDialog() {
    this.genericIdDialogVisible = false;
  }

  saveGenericId() {
    if (!this.formGenericId || !this.formGenericId.newForm || !this.formGenericId.newForm.valid) {
      if (this.formGenericId) {
        this.formGenericId.isFormInvalid = true;
      }
      this.toaster.showToaster("error", "Please fill all mandatory fields");
      return;
    }
    const payload = { ...this.formGenericId.newForm.value };
    delete payload.employee_name;
    const companyId = this.resolveCompanyId(payload.company);
    if (!companyId) {
      this.toaster.showToaster("error", "Please select a valid company");
      return;
    }
    payload.company = companyId;
    this.genericIdSaving = true;
    this.globalService.postRequest("asset/create-generic-id", payload).subscribe(
      (res: any) => {
        this.genericIdSaving = false;
        if (res && res.sc == 1) {
          this.toaster.showToaster(
            "success",
            "Generic ID submitted for approval"
          );
          this.closeGenericIdDialog();
          this.getGenericIdsData(event);
          if (this.canApproveGenericIds) {
            this.getPendingGenericIdsData();
          }
        }
      },
      () => {
        this.genericIdSaving = false;
        this.toaster.showToaster("error", "Failed to add Generic ID");
      }
    );
  }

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
        label: "Serial Number",
        placeholder: "Serial Number",
        control_name: "serial_number",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Asset Name",
        placeholder: "Asset Name",
        control_name: "name",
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
        label: "Model Number",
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
        label: "Insured By",
        placeholder: "Level",
        control_name: "insured_by",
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
  ]) ,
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
  ]);

  // Initialize outsourced form
  this.outsourcedForm = [
    {
      label: "Outsourced Resource Name",
      placeholder: "Outsourced Resource",
      control_name: "outsourced_resource",
      inputType: "input",
      field_width: "col-md-3",
    },
    {
      label: "Outsourced Email",
      placeholder: "Outsourced Email",
      control_name: "outsourced_email",
      inputType: "input",
      field_width: "col-md-3",
    },
    {
      label: "Outsourced Mobile No.",
      placeholder: "Outsourced Mobile No.",
      control_name: "outsourced_mobile",
      inputType: "input",
      field_width: "col-md-3",
    },
    {
      label: "Outsourced Agency",
      placeholder: "Outsourced Agency",
      control_name: "outsourced_agency",
      inputType: "input",
      field_width: "col-md-3",
    },
  ];
}
getTableData(event) {
  this.role =
  this.authInfo.userInfo.value.email && this.authInfo.userInfo.value.email ;

   return new Promise((resolve, reject) => {
    this.globalService
      .getRequestWithParams("asset", { type: "user_wise_asset" , email : this.role } )
      .subscribe(
        (response: any) => {
          console.log(response, "mayur");
          if (
            response &&
            response.sc == 1 &&
            response.result &&
            response.result.length
          ) {
            _.each(response.result, (item) => {
           
              item.actionOptions= [{ icon: 'far fa-eye', label: 'View Allocated Asset',color:'rgb(121, 172, 228)'}]
               item.needs_audit=  item.needs_audit == true ? "Pending" : "Done";
              item["working_status"] = item.working_status;
              item["purchase_type"] = item.purchase_type;

              item["warranty_type"] = item.warranty_type;
              item["allocation_type"] = item.allocation_type;
              item.header_id = item.id;
              // item.created_at = this.asset_id = item.asset_id;
              console.log(item.asset_id, "assetIDMayur");
              item.created_at && moment(item.created_at).format("YYYY-MM-DD hh:mm");
              // item.raised_date =item.raised_date && moment(item.raised_date).format("YYYY-MM-DD");
              // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY HH:mm:ss");
              // item.total_amount=item.total_amount && this.indCur.transform(item.total_amount);
              item.approvar_level_id == 7 ||
              item.approvar_level_id == 8 ||
              item.approvar_level_id == 9
                ? (item.isColorYellow = 1)
                : (item.isColorBlocked = 0);
         
              
            });
            // this.assetSerialNumber = response.result[0].serial_number;
            // console.log(this.assetSerialNumber, "serailnsjd");
            this.allocatedAsset = response.result;
          }
        },
        (error: any) => {
          reject();
        }
      );
  });
}

// getAcknowledgementData(event) {
//   return new Promise((resolve, reject) => {
//     this.globalService.getRequest('asset/acknowledgement-list').subscribe(
//       (response: any) => {
//         if (response && response.sc == 1 && response.result && response.result.length) {
//           _.each(response.result, item => {
//             item["type"] = item.type == 1 ? "In Stock" : "In Use";
//             item["status"] = item.status == 1 ? "Active" : "Inactive";
//             // Format dates if needed
//             item.purchase_date = item.purchase_date && moment(item.purchase_date).format("YYYY-MM-DD");
//             item.insured_from = item.insured_from && moment(item.insured_from).format("YYYY-MM-DD");
//             item.insured_to = item.insured_to && moment(item.insured_to).format("YYYY-MM-DD");
//             item.warranty_expiry_date = item.warranty_expiry_date && moment(item.warranty_expiry_date).format("YYYY-MM-DD");
            
//             item.actionOptions = [{ icon: 'far fa-eye', label: 'View Details', color: 'rgb(121, 172, 228)' }]
//           });
          
//           this.acknowledgementData = response.result
//         }
//       },
//       (error: any) => {
//         reject();
//       }
//     )
//   });
// }
getAcknowledgementData(event) {
  this.role =
  this.authInfo.userInfo.value.email && this.authInfo.userInfo.value.email ;

   return new Promise((resolve, reject) => {
    this.globalService
      .getRequestWithParams("asset", { type: "user_wise_asset" , email : this.role, pending_ack: true } )
      .subscribe(
        (response: any) => {
          console.log(response, "mayur");
          if (
            response &&
            response.sc == 1 &&
            response.result &&
            response.result.length
          ) {
            const pendingAssets = response.result.filter((item) =>
              item.needs_audit === true || item.needs_audit === 1 || item.needs_audit === "true"
            );
            _.each(pendingAssets, (item) => {
            
              item.actionOptions= [{ icon: 'far fa-eye', label: 'View Acknowledgement Asset',color:'rgb(121, 172, 228)'}]
               item.needs_audit=  item.needs_audit == true ? "Pending" : "Done";
              item["working_status"] = item.working_status;
              item["purchase_type"] = item.purchase_type;

              item["warranty_type"] = item.warranty_type;
              item["allocation_type"] = item.allocation_type;
              item.header_id = item.id;
              // item.created_at = this.asset_id = item.asset_id;
              console.log(item.asset_id, "assetIDMayur");
              item.created_at && moment(item.created_at).format("YYYY-MM-DD hh:mm");
              // item.raised_date =item.raised_date && moment(item.raised_date).format("YYYY-MM-DD");
              // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY HH:mm:ss");
              // item.total_amount=item.total_amount && this.indCur.transform(item.total_amount);
              item.approvar_level_id == 7 ||
              item.approvar_level_id == 8 ||
              item.approvar_level_id == 9
                ? (item.isColorYellow = 1)
                : (item.isColorBlocked = 0);
          
              
            });
            // this.assetSerialNumber = response.result[0].serial_number;
            // console.log(this.assetSerialNumber, "serailnsjd");
            this.acknowledgementData = pendingAssets;
          }
        },
        (error: any) => {
          reject();
        }
      );
  });
}
  downloadFile(filename) {
    this.globalService.downloadFile(filename);
  }
  onActionClick(event) {
    if (
      this.tabIndex === 3 &&
      event &&
      event.action &&
      (event.action.label === "Approve" || event.action.label === "Reject") &&
      event.rowData
    ) {
      const status = event.action.label === "Approve" ? "Approved" : "Rejected";
      this.updateGenericIdsApproval([event.rowData.id], status);
      return;
    }

    if (event && event.action && event.action.label == "View Allocated Asset") {
      this.assetAllocation = true;
      this.serialData = event.rowData.serial_number;
      this.globalService
        .getRequestWithParams("asset/" + this.serialData)
        .subscribe((response: any) => {
          console.log(response, "mayur23432");
          this.result = response.result;
       

   
         
          response.result.allocated_since =
            response.result.allocated_since &&
            moment(response.result.allocated_since).format("YYYY-MM-DD hh:mm");
          
          // Handle outsourced form visibility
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
            
            // Add value change listener for allocation type
            this.form2.newForm.controls["allocation_type"].valueChanges.subscribe((val) => {
              if (val == "Self") {
                this.showOutsourcedForm = false;
              } else if (val == "Outsourced") {
                this.showOutsourcedForm = true;
              }
            });
          }, 20);
        });
    }
   
    if (event && event.action && event.action.label == "View Acknowledgement Asset") {
      this.assetAcknowledgement = true;
      this.serialData = event.rowData.serial_number;
      this.globalService
        .getRequestWithParams("asset/" + this.serialData)
        .subscribe((response: any) => {
          console.log(response, "mayur23432");
          this.result = response.result;
          console.log("needs_audit value:", this.result?.needs_audit, "Type:", typeof this.result?.needs_audit);
       

   
         
          response.result.allocated_since =
            response.result.allocated_since &&
            moment(response.result.allocated_since).format("YYYY-MM-DD hh:mm");
          
          // Handle outsourced form visibility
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
            
            // Add value change listener for allocation type
            this.form2.newForm.controls["allocation_type"].valueChanges.subscribe((val) => {
              if (val == "Self") {
                this.showOutsourcedForm = false;
              } else if (val == "Outsourced") {
                this.showOutsourcedForm = true;
              }
            });
          }, 20);
        });
    }

    if (
      this.tabIndex === 2 &&
      event &&
      event.action &&
      (event.action.label === "Accept" || event.action.label === "Reject")
    ) {
      const status = event.action.label === "Accept" ? "Accepted" : "Rejected";
      this.updateGenericIdsAcknowledgement([event.rowData.id], status);
    }
   
  }
  assetHave() {
    this.sweetAlert.confirm('Are you sure you want to acknowledge this asset?').then(
      val => {
        const serialNumber = this.serialData;
        const id = this.serialData;
        const params = {
          serialNumber: serialNumber,
          id: id,
          auditResponse: 'Yes'
        };
        
        this.globalService.getRequestWithParams('asset/updateAuditData', params).subscribe(
          (res: any) => {
            if (res && res.sc == 1) {
              console.log('Asset audited successfully');
              this.toaster.showToaster('success', 'Asset audited successfully');
             this.assetAcknowledgement = false;
              this.getAcknowledgementData(event);
            }
          },
          (error: any) => {
            console.error('Error updating audit data:', error);
            alert('Error updating audit data');
          }
        );
      }
    );
  }
  assetNotHave() {
    this.sweetAlert.confirm('Are you sure you want to reject this audit?').then(
      val => {
        const serialNumber = this.serialData;
        const id = this.serialData;
        const params = {
          serialNumber: serialNumber,
          id: id,
          auditResponse: 'No'
        };
        
        this.globalService.getRequestWithParams('asset/updateAuditData', params).subscribe(
          (res: any) => {
            if (res && res.sc == 1) {
              console.log('Asset audited successfully');
              this.toaster.showToaster('success', 'Asset audited successfully');
             this.assetAcknowledgement = false;
              this.getAcknowledgementData(event);
            }
          },
          (error: any) => {
            console.error('Error updating audit data:', error);
            alert('Error updating audit data');
          }
        );
      }
    );
  }
  openGenericIdsTab() {
    this.tabIndex = 2;
    this.getGenericIdsData();
  }

  getGenericIdsData(event?) {
    this.genericIdsLoading = true;
    this.genericIdsData = [];
    return new Promise((resolve, reject) => {
  
      this.globalService
        .getRequest("asset/generic-ids")
        .subscribe(
          (response: any) => {
  
            console.log(response, "generic ids");
  
            if (
              response &&
              response.sc == 1 &&
              response.result &&
              response.result.length
            ) {
              _.each(response.result, (item) => {
                this.prepareGenericIdRow(item);
              });

              this.isGenericIdsBulkSelect =
                this.genericIdsBulkCheckboxEnabled &&
                response.result.some((item) => item.showBulkCheckbox);
  
              this.genericIdsData = [...response.result];
              this.genericIdsLoading = false;
              resolve(true);
            } else {
              this.genericIdsData = [];
              this.isGenericIdsBulkSelect = false;
              this.genericIdsLoading = false;
              resolve(true);
            }
  
          },
          (error) => {
            this.genericIdsData = [];
            this.isGenericIdsBulkSelect = false;
            this.genericIdsLoading = false;
            reject(error);
          }
        );
    });
  }

  prepareApprovalRow(item: any): void {
    const status = String(item.approval_status || "Pending").trim();
    item.approval_status =
      status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
    item.allocated_to =
      item.employee_email || item.allocation_id || item.id || "-";
    this.formatGenericIdWarrantyExpiry(item);
    item.showBulkCheckbox = status.toLowerCase() === "pending";
    item.actionOptions = [
      {
        icon: "fa fa-check",
        label: "Approve",
        color: "rgb(76, 175, 80)",
      },
      {
        icon: "fa fa-times",
        label: "Reject",
        color: "rgb(244, 67, 54)",
      },
    ];
  }

  openApproveGenericIdsTab() {
    this.tabIndex = 3;
    this.getPendingGenericIdsData();
  }

  getPendingGenericIdsData(event?) {
    this.pendingGenericIdsLoading = true;
    this.pendingGenericIdsData = [];
    return new Promise((resolve, reject) => {
      this.globalService
        .getRequest("asset/generic-ids/pending")
        .subscribe(
          (response: any) => {
            if (
              response &&
              response.sc == 1 &&
              response.result &&
              response.result.length
            ) {
              _.each(response.result, (item) => {
                this.prepareApprovalRow(item);
              });
              this.isPendingGenericIdsBulkSelect = response.result.some(
                (item) => item.showBulkCheckbox
              );
              this.pendingGenericIdsData = [...response.result];
              this.pendingGenericIdsLoading = false;
              resolve(true);
            } else {
              this.pendingGenericIdsData = [];
              this.isPendingGenericIdsBulkSelect = false;
              this.pendingGenericIdsLoading = false;
              resolve(true);
            }
          },
          (error) => {
            this.pendingGenericIdsData = [];
            this.isPendingGenericIdsBulkSelect = false;
            this.pendingGenericIdsLoading = false;
            reject(error);
          }
        );
    });
  }

  updateGenericIdsApproval(ids: number[], approvalStatus: string) {
    if (!ids || !ids.length) {
      this.toaster.showToaster("error", "Please select at least one generic ID");
      return;
    }

    const actionLabel = approvalStatus === "Approved" ? "approve" : "reject";
    this.sweetAlert
      .confirm(`Are you sure you want to ${actionLabel} ${ids.length} generic ID(s)?`)
      .then(() => {
        this.globalService
          .postRequest("asset/generic-ids/approval", {
            ids,
            approval_status: approvalStatus,
          })
          .subscribe(
            (response: any) => {
              if (response && response.sc == 1) {
                this.toaster.showToaster(
                  "success",
                  `Generic ID(s) ${approvalStatus.toLowerCase()} successfully`
                );
                this.getPendingGenericIdsData();
              }
            },
            () => {
              this.toaster.showToaster("error", `Failed to ${actionLabel} generic ID(s)`);
            }
          );
      })
      .catch(() => {});
  }

  updateGenericIdsAcknowledgement(ids: number[], acknowledgementStatus: string) {
    if (!ids || !ids.length) {
      this.toaster.showToaster("error", "Please select at least one generic ID");
      return;
    }

    const actionLabel = acknowledgementStatus === "Accepted" ? "accept" : "reject";
    this.sweetAlert
      .confirm(`Are you sure you want to ${actionLabel} ${ids.length} generic ID(s)?`)
      .then(() => {
        this.globalService
          .postRequest("asset/generic-ids/acknowledgement", {
            ids,
            acknowledgement_status: acknowledgementStatus,
          })
          .subscribe(
            (response: any) => {
              if (response && response.sc == 1) {
                this.toaster.showToaster(
                  "success",
                  `Generic ID(s) ${acknowledgementStatus.toLowerCase()} successfully`
                );
                this.getGenericIdsData(event);
              }
            },
            () => {
              this.toaster.showToaster("error", `Failed to ${actionLabel} generic ID(s)`);
            }
          );
      })
      .catch(() => {});
  }
  allocateAssetMaster(event) {
    // Validate forms including outsourced form if shown
    if (this.form.newForm.valid && this.form1.newForm.valid && this.form2.newForm.valid && 
        (!this.showOutsourcedForm || (this.showOutsourcedForm && this.form3 && this.form3.newForm && this.form3.newForm.valid))) {
      
      const asset1 = this.form.newForm.value;
      const asset2 = this.form1.newForm.value;
      const asset3 = this.form2.newForm.value;
      
      // Get outsourced data if form is shown
      let outsourcedObj = {};
      if (this.showOutsourcedForm && this.form3 && this.form3.newForm) {
        outsourcedObj = this.form3.newForm.value;
      }
      
      // Combine all form data following the same pattern as store-operation
      let obj = {
        ...asset1,
        ...asset2,
        ...asset3,
        ...outsourcedObj,
        serial_number: this.serialData
      };
      
      // Add any additional fields that might be needed for update
      obj['show_remark'] = 0;
      
      // Create FormData object
      const formData = new FormData();
      formData.set('obj', JSON.stringify(obj));
      
      // Add confirmation dialog like in store-operation
      this.sweetAlert.confirm('Are you sure you want to update this asset?').then(
        (value) => {
          // Call API to update asset using the same endpoint as store-operation
          this.globalService.postRequest('asset/update/' + this.serialData, formData).subscribe(
            (res: any) => {
              if (res && res.sc == 1) {
                console.log('Asset updated successfully');
                this.toaster.showToaster('success', 'Asset updated successfully');
                this.assetAllocation = false;
                this.getTableData(event);
              }
            },
            (error: any) => {
              console.error('Error updating asset:', error);
              this.toaster.showToaster('error', 'Error updating asset');
            }
          );
        }
      );
    } else {
      // Mark forms as invalid
      this.form.isFormInvalid = true;
      this.form1.isFormInvalid = true;
      this.form2.isFormInvalid = true;
      if (this.showOutsourcedForm && this.form3) {
        this.form3.isFormInvalid = true;
      }
      this.toaster.showToaster('error', 'Please fill all mandatory details');
    }
  }

  onCancelClick() {
  this.assetAllocation = false;
  this.assetAcknowledgement = false;
 }

 showValueChanges(event) {
   // This method is called when dialog is shown
   // Can be used for any initialization needed when dialog opens
 }

 onOperationClick(event) {
   if (
     this.tabIndex === 3 &&
     event &&
     (event.action === "Approve" || event.action === "Reject")
   ) {
     const selectedData = (event && event.selectedData) || [];
     if (!selectedData.length) {
       this.toaster.showToaster("error", "Please select at least one generic ID");
       return;
     }

     const pendingRows = selectedData.filter(
       (row) => (row.approval_status || "Pending").toLowerCase() === "pending"
     );
     if (!pendingRows.length) {
       this.toaster.showToaster("error", "Only pending generic IDs can be approved or rejected");
       return;
     }

     const status = event.action === "Approve" ? "Approved" : "Rejected";
     const ids = pendingRows.map((row) => row.id);
     this.updateGenericIdsApproval(ids, status);
     return;
   }

   if (
     this.tabIndex === 2 &&
     event &&
     (event.action === "Accept" || event.action === "Reject")
   ) {
     const selectedData = (event && event.selectedData) || [];
     if (!selectedData.length) {
       this.toaster.showToaster("error", "Please select at least one generic ID");
       return;
     }

     const pendingRows = selectedData.filter(
       (row) => (row.acknowledgement_status || "Pending") === "Pending"
     );
     if (!pendingRows.length) {
       this.toaster.showToaster("error", "Only pending generic IDs can be updated");
       return;
     }

     const status = event.action === "Accept" ? "Accepted" : "Rejected";
     const ids = pendingRows.map((row) => row.id);
     this.updateGenericIdsAcknowledgement(ids, status);
   }
 }

 onClickingCell(event) {
   // Handle cell clicks if needed
 }
}
