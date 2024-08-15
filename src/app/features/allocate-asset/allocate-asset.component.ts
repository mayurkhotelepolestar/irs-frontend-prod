import { Component, OnInit ,  ViewChild } from '@angular/core';
import { GlobalService } from "src/app/core/services/global/global.service";
import * as _ from "underscore";
import * as moment from "moment";
import { Validators } from "@angular/forms";
import { AuthService } from "src/app/core/services/auth/auth.service";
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
  @ViewChild("form") form: any;
  @ViewChild("form1") form1: any;
  @ViewChild("form2") form2: any;
  role: any;
  constructor(private globalService : GlobalService ,public authInfo: AuthService, ) { }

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
        label: "Outsourced",
        columnKeyLabel: "outsourced_resource",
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
            console.log(response.result.asset_id, "art");
            _.each(response.result, (item) => {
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
              // item.actionOptions = [
              //   {
              //     icon: "fa fa-check-circle",
              //     label: "View Allocated Asset",
              //     color: "#94d3ac",
              //   },
              // ];
              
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
  downloadFile(filename) {
    this.globalService.downloadFile(filename);
  }
  onActionClick(event) {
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
          setTimeout(() => {
            this.form.newForm.patchValue(response.result);
            this.form1.newForm.patchValue(response.result);
            this.form2.newForm.patchValue(response.result);
          
          }, 20);
        });
    }
  }
 onCancelClick() {
  this.assetAllocation = false;
 }
}
