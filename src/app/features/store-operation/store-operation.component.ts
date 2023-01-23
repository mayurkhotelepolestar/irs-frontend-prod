import { Component, OnInit, ViewChild , AfterViewInit,OnChanges,
  SimpleChanges,} from "@angular/core";
import * as moment from "moment";
import { GlobalService } from "src/app/core/services/global/global.service";
import * as _ from "underscore";
import { Validators } from "@angular/forms";
import { SweetAlertService } from "src/app/core/services/sweetalert/sweetalert.service";
import { ToasterService } from "src/app/core/services/toaster/toaster.service";
import { Console } from "console";
import { FormField } from 'src/app/shared/dynamic-form/interface/form-field.interface';
import { MasterService } from 'src/app/core/services/master/master.service';
@Component({
  selector: "app-store-operation",
  templateUrl: "./store-operation.component.html",
  styleUrls: ["./store-operation.component.scss"],
})
export class StoreOperationComponent implements OnInit ,AfterViewInit ,  OnChanges {
  tabIndex: number = 0;
  tabledata: any;
  tabledataAll: any;
  display: boolean;
  deallocation: boolean;
  allocationForm: boolean;
  view : boolean;
  showFormdetails : any ;
  formArray: any[];
  formArrayPO: any[];
  hideField : any
  formArr1: any [];
  formArr2: any = [];
  formArr3: any = [];
  formArr4: any = [];
  formArr5: any = [];
  formArr6: any = [];
  venderData : any;
  formArrAllocation: any = [];
  assetList: any = [];
  inventaryList: any = [];
  deallocationColumn : any = [];
  deallocationList: any = [];
  // actionOptions=[{ icon: 'far fa-eye', label: 'Deallocate',color:'rgb(121, 172, 228)'}];
  assetDetails: any = [];
  edit: boolean;
  assetDetailsone: any = [];
  unit : any;
  companyOptions: any = [];
  vendorOptions: any = [];
  @ViewChild("form") form;
  @ViewChild("form1") form1;
  @ViewChild("form2") form2;
  @ViewChild("form3") form3;
  @ViewChild("form4") form4;
  @ViewChild("form5") form5;
  @ViewChild("form6") form6;
  @ViewChild("dropdownForm") dropdownForm;
  assetListdetails: any;
  inventaryListdetails: any;
  deallocationListdetails: any;
  apihitting: boolean;
  id: any;
  constructor(
    private globalService: GlobalService,
    private toaster: ToasterService,private masterService: MasterService,
    private sweetAlert: SweetAlertService 
  ) {
   
    this.getColumns();
    if (this.tabIndex == 0) {
      this.getTableData(event);
    }
    
   
    this.initializeForm();
  }
 
  ngOnInit(): void {


  }

  ngAfterViewInit(){
    console.log("in afterview ")
   console.log('65432')
   this.form1.newForm.controls["working_status"].valueChanges.subscribe(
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
    // else  {
    //   this.form1.newForm.controls["amc_vendor"].setValidators([
    //     Validators.required,
    //   ]);
    //   this.form1.newForm.controls[
    //     "amc_vendor"
    //   ].updateValueAndValidity();

    //   this.formArr2[
    //     _.findIndex(this.formArr2, {
    //       control_name: "amc_vendor",
    //     })
    //   ].hideField = false;


    // }
    }
  )
  }
  ngOnChanges(changes: SimpleChanges) {
    console.log(changes , 'changes');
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
  formFieldDropdownArray = [  
    {
      label: 'Allocated to',
      placeholder: 'Request ID',
      control_name: 'allocated_to',
      inputType: 'input',
      validations: [],
      field_width: 'col-md-3'
    },    
    
    {
      label: 'Asset Type',
      placeholder: 'Request ID',
      control_name: 'asset_type',
      inputType: 'input',
      validations: [],
      field_width: 'col-md-3'
    },  
    {
      label: 'Employee Id',
      placeholder: 'Request ID',
      control_name: 'employee_id',
      inputType: 'input',
      validations: [],
      field_width: 'col-md-3'
    },  
    {
      label: 'Employee Email',
      placeholder: 'Request ID',
      control_name: 'employee_email',
      inputType: 'input',
      validations: [],
      field_width: 'col-md-3'
    },   
    
   
    
   
    // {
    //   label: 'Approved by',
    //   placeholder: 'Approved by',
    //   control_name: 'approvedby',
    //   inputType: 'multi-select',
    //   options: [],
    //   validations: [],
    //   field_width: 'col-md-2'
    // },
  ];
  getDropdownData(masterType,type?){    
    let obj={};
    if(masterType=="sub_category"){
      obj= {'masterType':masterType,'category':type};
    }
    else{
      obj={"masterType":masterType};
    }
    return new Promise((resolve, reject) => {
      this.globalService.getRequest('procurement/getDropdownData', obj).subscribe(
        (response: any) => {
    console.log(response , 'response1234')
          if (response && response.sc == 1) {

            _.each(response.result, item => {
              item.value = item.id && item.id.toString();
              item.label = masterType=="sub_category"?item.name+" ("+(item.type==2?"Non Standard":"Standard")+")":item.name;
            });
            let options = JSON.parse(JSON.stringify(response.result));
           
            if(masterType=="vendor"){
              this.formArr2[_.findIndex(this.formArr2, { control_name: 'vendor1' })].options = options;
              this.formArr2[_.findIndex(this.formArr2, { control_name: 'vendor2' })].options = options;
              this.formArr2[_.findIndex(this.formArr3, { control_name: 'vendor3' })].options = options;
              this.vendorOptions=[...options];
              console.log(this.vendorOptions , 'vendor Options')
            }
                  
            

            // if(masterType=="masterdata" && type=="location"){
            //   
            //   this.locationOptions=[...options];
            // }
            // else{
            //   console.log("i was not in ",options);
              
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

  // ngOnChanges() {
  //   console.log( 'valueDLF')

  //   this.form1.newForm.controls["warranty_type"].valueChanges.subscribe(
  //     (val) => {
  //       console.log( val, 'value1234')
  //   if ( val == 2 ) {
  //     this.formArr2[
  //       _.findIndex(this.formArr2, {
  //         control_name: "amc_vendor",
  //       })
  //     ].hideField = true;
  //    } else {
  //     this.formArr2[
  //       _.findIndex(this.formArr2, {
  //         control_name: "amc_vendor",
  //       })
  //     ].hideField = false;
  //    }
  //     // else  {
  //     //   this.form1.newForm.controls["amc_vendor"].setValidators([
  //     //     Validators.required,
  //     //   ]);
  //     //   this.form1.newForm.controls[
  //     //     "amc_vendor"
  //     //   ].updateValueAndValidity();

  //     //   this.formArr2[
  //     //     _.findIndex(this.formArr2, {
  //     //       control_name: "amc_vendor",
  //     //     })
  //     //   ].hideField = false;
  
  
  //     // }
  //     }
  //   )
  // }
  getColumns() {
    this.assetList = [
      {
        label: "Asset Name",
        columnKeyLabel: "name",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Asset Type",
        columnKeyLabel: "type",
        filterType: "input",
        filterKey: "searchorderid",
      },
      {
        label: "Order ID",
        columnKeyLabel: "order_id",
        filterType: "input",
        filterKey: "searchorderid",
      },
      
    
      {
        label: "Vendor",
        columnKeyLabel: "vendor_name",
        filterType: "input",
        filterKey: "searchname",
      },
      {
        label: "Value",
        columnKeyLabel: "value",
        filterType: "input",
        filterKey: "searchname",
      },
      {
        label: "Unit",
        columnKeyLabel: "unit",
        filterType: "input",
        filterKey: "searchname",
      },

      {
        label: "Delivered at",
        columnKeyLabel: "delivered_at",
        filterType: "input",
        filterKey: "searchname",
      },
      {
        label: "Purchased date",
        columnKeyLabel: "purchase_date",
        filterType: "input",
        filterKey: "searchname",
      },

      // {
      //   label: 'Reason',
      //   columnKeyLabel: 'raise_reason',
      //   filterType: 'input',
      //   filterKey: 'searchraise_reason'
      // },
    ];
    this.inventaryList = [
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
        label: "Asset Type",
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
        label: "Asset Type",
        columnKeyLabel: "type",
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
        inputType: "input",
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
      (this.formArrayPO = [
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
        label: "Company name",
        placeholder: "Level",
        control_name: "company",
        inputType: "single-select",
        options: [],
        
        field_width: "col-md-3",
      },

      {
        label: "Department",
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
    ];


  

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
  }

  showValueChanges(e) {}
  getTableData(event) {
    return new Promise((resolve, reject) => {
      this.globalService.getRequest("asset/new/").subscribe(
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
                  label: "Add",
                  color: "rgb(121, 172, 228)",
                },
               
              ];
              this.getMasterDropdown('company').then(data => {
                data = _.filter(data, item => {
                  return item.status == 1
                });
                this.companyOptions = data;
                console.log(this.companyOptions , 'company')
                let indexCompany = _.findIndex(this.formArrayPO, { control_name: 'company' });
                this.formArrayPO[indexCompany]['options'] = data
              })  
              this.getMasterDropdown('company').then(data => {
                data = _.filter(data, item => {
                  return item.status == 1
                });
                this.companyOptions = data;
                console.log(this.companyOptions , 'company')
                let indexCompany = _.findIndex(this.formArrAllocation, { control_name: 'company' });
                this.formArrAllocation[indexCompany]['options'] = data
              }) 

        
          });

            this.assetListdetails = response.result;
            console.log(this.assetDetails , 'details')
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
      this.globalService.getRequestWithParams("asset" , {type : 'inventory' }).subscribe(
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
                  label: "Allocate",
                  color: "rgb(121, 172, 228)",
                },
                {
                  icon: "far fa-eye",
                  label: "view",
                  color: "rgb(121, 172, 228)",
                },
              ];
              item["working_status"]=item.type==1?"Working":"Non Working";
              item["warranty_type"]=item.type==1?"AMC":"Manufacture";
              item["purchase_type"]=item.type==1?"Owned": item.type == 2? "Lease" : item.type == 3? "Rental" : "Subscription";
              item["status"]=item.type==1?"In Stock":"In Use";
              item["type"]=item.type==1?"Self":"Outsourced";
              this.getMasterDropdown('company').then(data => {
                data = _.filter(data, item => {
                  return item.status == 1
                });
                this.companyOptions = data;
                console.log(this.companyOptions , 'company')
                let indexCompany = _.findIndex(this.formArrAllocation, { control_name: 'company' });
                this.formArrAllocation[indexCompany]['options'] = data
              }) 
            });

            this.inventaryListdetails = response.result;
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
      return
      this.globalService.getRequestWithParams("asset" , {type : 'approve_deallocation' }  ).subscribe(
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
            
              
              item["working_status"]=item.type==1?"Working":"Non Working";
              item["warranty_type"]=item.type==1?"AMC":"Manufacture";
              item["purchase_type"]=item.type==1?"Owned": item.type == 2? "Lease" : item.type == 3? "Rental" : "Subscription";
              item["status"]=item.type==1?"In Stock":"In Use";
              item["type"]=item.type==1?"Self":"Outsourced";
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
            
            item.actionOptions=[{ icon: 'far fa-eye', label: 'Deallocate',color:'rgb(121, 172, 228)'}];
             
            });

            this.deallocationListdetails = response.result;
          }
        },
        (error: any) => {
          reject();
        }
      );
    });
  }
  getTableDataOrder(){
    this.apihitting=true;
    const obj=this.dropdownForm.newForm.value;
    const filtereddata = {}
    for (const [key, value] of Object.entries(obj)) {
      if ( value != null && value != '') {
        filtereddata[key] = value;
      }
     }
    filtereddata['type'] = 'deallocate'
    return new Promise((resolve,reject)=>{
      this.globalService.getRequestWithParams("asset" , filtereddata ).subscribe(
      (response:any)=>{  
        this.apihitting=false;  
        if(response && response.sc==1 && response.result && response.result.length){ 
          _.each(response.result,item =>{
            item.header_id=item.id;
            item.approver_id=item.created_by;
            item.approval_status_name=item.status;
            item["typename"]=item.type==1?"Standard":"Non-Standard";
            item.raised_date =item.created_at && moment(item.created_at).format("DD-MMM-YYYY HH:mm:ss");

            item.actionOptions=[{ icon: 'far fa-eye', label: 'Deallocate',color:'rgb(121, 172, 228)'}];
            //item.total_amount=item.price && this.indCur.transform(item.price)          
        });  
        
          this.deallocationListdetails=response.result;
          
        }
        else 
        {
           this.deallocationListdetails = [];
        }
        resolve();
      },
      (error:any)=>{
        reject();
      }
    )
   });
  }
  onCancelClick(e) {
    this.display= false;
    this.deallocation = false ;
    this.allocationForm = false;
    this.view= false;

  }
  Deallocate(e) {

      // this.assetDetails = this.form.newForm && this.form.newForm.value;
      const asset1 = this.form4.newForm.value;
      const asset2 = this.form5.newForm.value;
      const asset3 = this.form6.newForm.value;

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
  
  addAsset(e) {
    if (this.form && this.form.newForm && this.form.newForm.valid) {
      this.assetDetails = this.form.newForm && this.form.newForm.value;
      
      const asset1 = this.form.newForm.value;
      const asset2 = this.form1.newForm.value;
      const asset3 = this.form2.newForm.value;
      
      console.log( asset2, 'formvalue' ,asset1  , asset3)
    
    
      let obj = {
        ...this.venderData,
        ...asset1,
        ...asset2,
        ...asset3,
      };
     
    console.log(obj , 'objmayur' , this.venderData)
   
    
      this.apihitting = true;
      this.sweetAlert
        .confirm(`Are you sure you want to Send this request?`)
        .then((value) => {
          // subcategory_id: this.data[0].subcategory_id , header_id: this.data[0].id ,
          this.globalService
            .postRequest("asset", obj)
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

  allocateAsset(e) {
    this.assetDetails = this.form3.newForm && this.form3.newForm.value;

    this.apihitting = true;
    this.sweetAlert
      .confirm(`Are you sure you want to Send this request?`)
      .then((value) => {
        // subcategory_id: this.data[0].subcategory_id , header_id: this.data[0].id ,
        this.globalService
          .postRequest("asset/" + this.id + '/allocate', this.assetDetails)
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
    this.id = event.rowData.id
    if (event && event.action && event.action.label == "Add") {
      this.display = true;
      console.log(this.form, 'ABCD')
    
      this.globalService.getRequestWithParams("asset/new/" + event.rowData.id  ).subscribe(
        (response: any) => {
          var key = "vendor";
          var obj = {}
          obj[key] = response.result[0].vendor.toString();
          this.venderData = obj
          //  this.venderData = 'vendor' + ':' + response.result[0].vendor
          
          console.log(event.rowData, "roeowowowo" , this.venderData);
          console.log(response.result, "mayur1234567" , response.result[0]);
          response.result[0] = _.omit(response.result[0]);
          for (let key in response.result[0]) {
            response.result[0][key] =
           response.result[0][key]  && response.result[0][key].toString();
          }
          console.log(event.rowData, this.form, "hhhhh");
          console.log(response, "mayur1234567" , response.result[0] , this.form.newform);
              
          setTimeout(() => {
            console.log(response.result[0] , 'dlf')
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
              this.formArrayPO[
                _.findIndex(this.formArrayPO, {
                  control_name: "outsourced_resource",
                })
              ].hideField = true;
             } else {
              this.formArrayPO[
                _.findIndex(this.formArrayPO, {
                  control_name: "outsourced_resource",
                })
              ].hideField = false;
             }
             
              }
            )
           
          }, 20);

           
  
        },
       
      );
      } else if (event && event.action && event.action.label == "Edit") {
      this.display = true;
      this.edit = true;
    
      this.globalService.getRequestWithParams("asset/" + event.rowData.id ).subscribe(
        (response: any) => {
          console.log(response, "mayur");
          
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
       } )
    } 
    else if (event && event.action && event.action.label == "Deallocate") {
      this.deallocation = true;
      this.edit = true;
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
            this.form4.newForm.patchValue(response.result[0]);
            this.form5.newForm.patchValue(response.result[0]);
            this.form6.newForm.patchValue(response.result[0]);
          }, 20);

           
  
        },
       
      );
    }else if (event && event.action && event.action.label == "Allocate") {
      this.allocationForm = true;
      // console.log(event.rowData, "roeowowowo");
      // event.rowData = _.omit(event.rowData);
      // for (var key in event.rowData) {
      //   event.rowData[key] =
      //     event.rowData[key] && event.rowData[key].toString();
      // }
      // console.log(event.rowData, this.form, "hhhhh");

      // setTimeout(() => {
      //   this.form3.newForm.patchValue(event.rowData);
      //   this.form3.newForm.controls["allocation_type"].valueChanges.subscribe(
      //     (val) => {
      //       console.log( val, 'value1234')
      //   if ( val == 1 ) {
      //     this.formArrAllocation[
      //       _.findIndex(this.formArrAllocation, {
      //         control_name: "outsourced_resource",
      //       })
      //     ].hideField = true;
      //    } else {
      //     this.formArrAllocation[
      //       _.findIndex(this.formArrAllocation, {
      //         control_name: "outsourced_resource",
      //       })
      //     ].hideField = false;
      //    }
         
      //     }
      //   )
      // }, 100);
    }
    else if (event && event.action && event.action.label == "View Inventory") {
      this.allocationForm = true;
      console.log(event.rowData, "roeowowowo");
      event.rowData = _.omit(event.rowData);
      for (var key in event.rowData) {
        event.rowData[key] =
          event.rowData[key] && event.rowData[key].toString();
      }
      console.log(event.rowData, this.form, "hhhhh");

      setTimeout(() => {
        this.form3.newForm.patchValue(event.rowData);
       
      }, 100);
    }
    else if (event && event.action && event.action.label == "view") {
      this.view = true;
      this.globalService.getRequestWithParams("asset" , {type : 'inventory' }).subscribe(
        (response: any) => {
          _.each(response.result,item =>{
            item["working_status"]=item.type==1?"Working":"Non Working";
            item["warranty_type"]=item.type==1?"AMC":"Manufacture";
            item["purchase_type"]=item.type==1?"Owned": item.type == 2? "Lease" : item.type == 3? "Rental" : "Subscription";
            item["status"]=item.type==1?"In Stock":"In Use";
            item["allocation_type"]=item.type==1?"Self":"Outsourced";
           }); 
          console.log(event.rowData, "roeowowowo" ,response);
          event.rowData = _.omit(response.result[0]);
          for (var key in response.result[0]) {
            response.result[0][key] =
            response.result[0][key] && response.result[0][key].toString();
          }
         
          console.log(event.rowData, this.form, "hhhhh");
    
          setTimeout(() => {
            this.form.newForm.patchValue(response.result[0]);
            this.form1.newForm.patchValue(response.result[0]);
            
           
          }, 100);
        

        });
  }}
  onOperationClick(event) {}
}
