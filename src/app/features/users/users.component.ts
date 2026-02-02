import { Component, OnInit, ViewChild, OnDestroy } from '@angular/core';
import { Validators } from '@angular/forms';
import { GlobalService } from 'src/app/core/services/global/global.service';
import { ToasterService } from 'src/app/core/services/toaster/toaster.service';
import * as _ from 'underscore';
import * as moment from 'moment';
import { SweetAlertService } from 'src/app/core/services/sweetalert/sweetalert.service';
import { MasterService } from 'src/app/core/services/master/master.service';
import { ExcelService } from 'src/app/core/services/excel/excel.service';
import * as XLSX from 'xlsx';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
// import { IndianCurrency } from 'src/app/shared/pipe/indianCurrency.pipe';
import { UserdataComponent } from './userdata/userdata.component';
import { OtherItemsModule } from '../other-items/other-items.module';



@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit, OnDestroy {
  userColumn: any[];
  updateColumn: any[];
  orderupdatelist: any;
  tableOptions = [{ icon: 'fas fa-plus-circle', label: 'Add', showSelection: false },
  { icon: 'fa fa-download', label: 'Export Data', showSelection: false },
  { icon: 'fa fa-upload', label: 'Bulk Update', showSelection: false },
  { icon: 'fas fa-plus-circle', label: 'Update Workflow', showSelection: false }
  ]

  formArr: any[];
  dialogRef: any;
  edit: boolean;
  firstname: any;
  display: boolean;
  beforeupdate: boolean;
  selectedItems: string[];
  apihitting = false
  @ViewChild('form') form: any;
  @ViewChild('formMayur') formMayur: any;
  userList: any;
  rowData: any;
  levelList: any = [];
  companyOptions: any = [];
  headmasterList: any = [];
  dropdownForm: any;
  apihitting2: boolean;
  excelfile;
  toasterService: any;
  apihitting3: boolean;
  exceltest: any;
  displayMayur: boolean = false;
  data: [][];
  tableDataAll: any = [];
  employeeList: any = [];
  emailSubscription: any;
  constructor(private globalService: GlobalService, private toaster: ToasterService, private sweetAlert: SweetAlertService, private masterService: MasterService, private excel: ExcelService, public dialog: MatDialog) {
    this.getColumns();
    var levelLabel = "L";
    _.each(_.range(10), (item, index) => {
      if (item) {
        this.levelList.push({ label: levelLabel + item, value: item && item.toString() })
      }
    })
    this.levelList;
    this.getUserList().then(
      val => {
        this.initializeForm();
        this.getMasterDropdown('company').then(data => {
          data = _.filter(data, item => {
            return item.status == 1
          });
          this.companyOptions = data;
          let indexCompany = _.findIndex(this.formArr, { control_name: 'company' });
          this.formArr[indexCompany]['options'] = data
        })
          .catch(err => err);

        // Load headmaster data
        this.getMasterDropdown('headmaster').then((data: any) => {
          console.log('=== Headmaster API Response ===');
          console.log('Raw headmaster data:', data);
          
          data = _.filter(data, item => {
            return item.status == 1
          });
          console.log('Filtered headmaster data (status=1):', data);
          console.log('Sample headmaster entry:', data.length > 0 ? data[0] : 'No data');
          
          this.headmasterList = data;
          this.updateHeadmasterOptions();
        })
          .catch(err => {
            console.error('Error loading headmaster data:', err);
            err;
          });
          
        // Update employee options after form is initialized
        this.updateEmployeeOptions();
      }
    )
      .catch(err => err);

    // Get employee list for email search functionality
    this.getEmployeeList().then(
      val => {
        console.log('Employee list loaded:', this.employeeList.length);
        // Update the email field options with employee data
        this.updateEmployeeOptions();
      }
    ).catch(err => {
      console.error('Error loading employee list:', err);
    });

  }



  ngOnInit(): void {

    this.selectedItems = new Array<string>();

  }

  getMasterDropdown(master) {
    return new Promise((resolve, reject) => {
      this.masterService.getMaster(master).then(
        (res: any) => {
          resolve(res)
        }
      ).catch(
        (err) => {
          reject()
        }
      )
    })
  }

  getEmployeeList() {
    console.log('getEmployeeList called');
    return new Promise((resolve, reject) => {
      this.globalService.getRequest('master/read?masterType=employee').subscribe(
        (res: any) => {
          console.log('Employee API response:', res);
          if (res && res.sc == 1 && res.result) {
            this.employeeList = res.result;
            console.log('Employee list loaded:', this.employeeList.length, 'employees');
            console.log('Sample employee:', this.employeeList[0]);
            resolve(this.employeeList);
          } else {
            console.log('No employee data in response');
            resolve([]);
          }
        },
        (err) => {
          console.error('Error loading employee list:', err);
          reject(err);
        }
      )
    })
  }

  updateEmployeeOptions() {
    if (this.employeeList && this.employeeList.length > 0) {
      const employeeOptions = this.employeeList.map(emp => ({
        label: emp.name + ' (' + emp.email + ')',
        value: emp.email
      }));
      
      // Update the email field options
      const emailFieldIndex = _.findIndex(this.formArr, { control_name: 'email' });
      if (emailFieldIndex !== -1) {
        this.formArr[emailFieldIndex]['options'] = employeeOptions;
        console.log('Employee options updated:', employeeOptions.length, 'options');
      }
    }
  }

  updateHeadmasterOptions() {
    console.log('=== updateHeadmasterOptions called ===');
    console.log('Total headmaster entries:', this.headmasterList ? this.headmasterList.length : 0);
    console.log('Sample headmaster entry:', this.headmasterList ? this.headmasterList[0] : 'No data');
    
    if (!this.headmasterList || this.headmasterList.length === 0) {
      console.log('No headmaster data available for filtering');
      return;
    }

    if (!this.userList || this.userList.length === 0) {
      console.log('No user data available for filtering');
      return;
    }

    // Get all user options first
    let allUserOptions = _.filter(this.userList, item => item.status == 1);
    
    // Filter users based on headmaster type for each field
    
    // Update BU Head options (type = 1)
    let buHeadEmails = _.pluck(_.filter(this.headmasterList, item => item.type == 1), 'email');
    let buHeadOptions = _.filter(allUserOptions, user => buHeadEmails.includes(user.email));
    let indexBuHead = _.findIndex(this.formArr, { control_name: 'bu_id' });
    if (indexBuHead !== -1) {
      this.formArr[indexBuHead]['options'] = buHeadOptions;
      console.log('BU Head options updated with filtered users:', buHeadOptions.length, 'options');
      console.log('BU Head options:', buHeadOptions);
    }

    // Update Finance Controller options (type = 2)
    let financeEmails = _.pluck(_.filter(this.headmasterList, item => item.type == 2), 'email');
    let financeOptions = _.filter(allUserOptions, user => financeEmails.includes(user.email));
    let indexFinance = _.findIndex(this.formArr, { control_name: 'finance_controller_id' });
    if (indexFinance !== -1) {
      this.formArr[indexFinance]['options'] = financeOptions;
      console.log('Finance Controller options updated with filtered users:', financeOptions.length, 'options');
      console.log('Finance Controller options:', financeOptions);
    }

    // Update CFO options (type = 3)
    let cfoEmails = _.pluck(_.filter(this.headmasterList, item => item.type == 3), 'email');
    let cfoOptions = _.filter(allUserOptions, user => cfoEmails.includes(user.email));
    let indexCfo = _.findIndex(this.formArr, { control_name: 'cfo_id' });
    if (indexCfo !== -1) {
      this.formArr[indexCfo]['options'] = cfoOptions;
      console.log('CFO options updated with filtered users:', cfoOptions.length, 'options');
      console.log('CFO options:', cfoOptions);
    }

    // Update GCFO options (type = 4)
    let gcfoEmails = _.pluck(_.filter(this.headmasterList, item => item.type == 4), 'email');
    let gcfoOptions = _.filter(allUserOptions, user => gcfoEmails.includes(user.email));
    let indexGcfo = _.findIndex(this.formArr, { control_name: 'gcfo_id' });
    if (indexGcfo !== -1) {
      this.formArr[indexGcfo]['options'] = gcfoOptions;
      console.log('GCFO options updated with filtered users:', gcfoOptions.length, 'options');
      console.log('GCFO options:', gcfoOptions);
    }
    
    console.log('=== updateHeadmasterOptions completed ===');
    
    // Auto-select first option if only one record is available
    this.autoSelectSingleOptions();
  }

  autoSelectSingleOptions() {
    console.log('=== autoSelectSingleOptions called ===');
    
    if (!this.form || !this.form.newForm) {
      console.log('Form not available for auto-selection');
      return;
    }

    // Check and auto-select BU Head if only one option
    const buHeadControl = this.form.newForm.controls['bu_id'];
    const buHeadField = _.find(this.formArr, { control_name: 'bu_id' });
    if (buHeadControl && buHeadField && buHeadField.options && buHeadField.options.length === 1) {
      console.log('Auto-selecting BU Head:', buHeadField.options[0]);
      buHeadControl.patchValue(buHeadField.options[0].value);
    }

    // Check and auto-select Finance Controller if only one option
    const financeControl = this.form.newForm.controls['finance_controller_id'];
    const financeField = _.find(this.formArr, { control_name: 'finance_controller_id' });
    if (financeControl && financeField && financeField.options && financeField.options.length === 1) {
      console.log('Auto-selecting Finance Controller:', financeField.options[0]);
      financeControl.patchValue(financeField.options[0].value);
    }

    // Check and auto-select CFO if only one option
    const cfoControl = this.form.newForm.controls['cfo_id'];
    const cfoField = _.find(this.formArr, { control_name: 'cfo_id' });
    if (cfoControl && cfoField && cfoField.options && cfoField.options.length === 1) {
      console.log('Auto-selecting CFO:', cfoField.options[0]);
      cfoControl.patchValue(cfoField.options[0].value);
    }

    // Check and auto-select GCFO if only one option
    const gcfoControl = this.form.newForm.controls['gcfo_id'];
    const gcfoField = _.find(this.formArr, { control_name: 'gcfo_id' });
    if (gcfoControl && gcfoField && gcfoField.options && gcfoField.options.length === 1) {
      console.log('Auto-selecting GCFO:', gcfoField.options[0]);
      gcfoControl.patchValue(gcfoField.options[0].value);
    }
    
    console.log('=== autoSelectSingleOptions completed ===');
  }

  searchEmployeeByEmail(email: string) {
    console.log('searchEmployeeByEmail called with email:', email);
    console.log('employeeList length:', this.employeeList ? this.employeeList.length : 'undefined');
    
    if (!email || !this.employeeList || this.employeeList.length === 0) {
      console.log('Early return - email or employeeList is empty');
      return;
    }
    
    console.log('Searching for email in employeeList...');
    const employee = _.findWhere(this.employeeList, { email: email });
    console.log('Found employee:', employee);
    
    // if (employee) {
    //   console.log('Patching form with employee data:', employee);
    //   // Auto-patch name and department
    //   this.form.newForm.controls["name"].patchValue(employee.name);
    //   this.form.newForm.controls["department"].patchValue(employee.department);
    //   // this.form.newForm.controls["company"].patchValue(employee.company);
      
    //   // Update headmaster options based on employee email
    //   this.updateHeadmasterOptionsByEmail(email);
      
    //   console.log('Form patched successfully');
    //   // Note: Contact number is not available in the employee API response
    //   // You might need to add it to the API or handle it differently
    // } 
    if (employee) {
      console.log('Patching form with employee data:', employee);
      // Auto-patch name and department
      this.form.newForm.controls["name"].patchValue(employee.name);
      this.form.newForm.controls["department"].patchValue(employee.department);
      if(employee.company != null){
      this.form.newForm.controls["company"].patchValue(employee.company);
           }     // ✅ यहाँ नया code add किया गया है
      // Fix company patching - find company ID by company name
    
      
      // Update headmaster options based on employee email
      this.updateHeadmasterOptionsByEmail(email);
      
      console.log('Form patched successfully');
    }
    else {
      console.log('No employee found with email:', email);
    }
  }

  updateHeadmasterOptionsByEmail(email: string) {
    console.log('=== updateHeadmasterOptionsByEmail called ===');
    console.log('Searching for email:', email);
    console.log('Total headmaster entries:', this.headmasterList ? this.headmasterList.length : 0);
    console.log('Total user entries:', this.userList ? this.userList.length : 0);
    
    if (!this.headmasterList || this.headmasterList.length === 0) {
      console.log('No headmaster data available');
      return;
    }

    if (!this.userList || this.userList.length === 0) {
      console.log('No user data available');
      return;
    }

    // Find headmaster entries that match the employee email
    const matchingHeadmasters = _.filter(this.headmasterList, item => item.email === email);
    console.log('Matching headmaster entries found:', matchingHeadmasters.length);
    console.log('Matching headmasters:', matchingHeadmasters);
    
    if (matchingHeadmasters.length > 0) {
      // Get all user options first
      let allUserOptions = _.filter(this.userList, item => item.status == 1);
      
      // Filter users based on headmaster type for each field
      
      // Update BU Head options (type = 1)
      let buHeadEmails = _.pluck(_.filter(matchingHeadmasters, item => item.type == 1), 'email');
      let buHeadOptions = _.filter(allUserOptions, user => buHeadEmails.includes(user.email));
      let indexBuHead = _.findIndex(this.formArr, { control_name: 'bu_id' });
      if (indexBuHead !== -1) {
        this.formArr[indexBuHead]['options'] = buHeadOptions;
        console.log('BU Head options updated for email:', email, 'Options:', buHeadOptions.length);
        console.log('BU Head options:', buHeadOptions);
      }

      // Update Finance Controller options (type = 2)
      let financeEmails = _.pluck(_.filter(matchingHeadmasters, item => item.type == 2), 'email');
      let financeOptions = _.filter(allUserOptions, user => financeEmails.includes(user.email));
      let indexFinance = _.findIndex(this.formArr, { control_name: 'finance_controller_id' });
      if (indexFinance !== -1) {
        this.formArr[indexFinance]['options'] = financeOptions;
        console.log('Finance Controller options updated for email:', email, 'Options:', financeOptions.length);
        console.log('Finance Controller options:', financeOptions);
      }

      // Update CFO options (type = 3)
      let cfoEmails = _.pluck(_.filter(matchingHeadmasters, item => item.type == 3), 'email');
      let cfoOptions = _.filter(allUserOptions, user => cfoEmails.includes(user.email));
      let indexCfo = _.findIndex(this.formArr, { control_name: 'cfo_id' });
      if (indexCfo !== -1) {
        this.formArr[indexCfo]['options'] = cfoOptions;
        console.log('CFO options updated for email:', email, 'Options:', cfoOptions.length);
        console.log('CFO options:', cfoOptions);
      }

      // Update GCFO options (type = 4)
      let gcfoEmails = _.pluck(_.filter(matchingHeadmasters, item => item.type == 4), 'email');
      let gcfoOptions = _.filter(allUserOptions, user => gcfoEmails.includes(user.email));
      let indexGcfo = _.findIndex(this.formArr, { control_name: 'gcfo_id' });
      if (indexGcfo !== -1) {
        this.formArr[indexGcfo]['options'] = gcfoOptions;
        console.log('GCFO options updated for email:', email, 'Options:', gcfoOptions.length);
        console.log('GCFO options:', gcfoOptions);
      }

      console.log('Headmaster options updated based on email:', email);
    } else {
      console.log('No matching headmaster entries found for email:', email);
      // Reset to filtered options based on headmaster data (not all users)
      this.updateHeadmasterOptions();
    }
    
    console.log('=== updateHeadmasterOptionsByEmail completed ===');
    
    // Auto-select first option if only one record is available
    this.autoSelectSingleOptions();
  }

  onEmailChange() {
    console.log('onEmailChange called');
    // Unsubscribe from previous subscription if exists
    if (this.emailSubscription) {
      this.emailSubscription.unsubscribe();
    }
    
    // Subscribe to email field changes
    if (this.form && this.form.newForm && this.form.newForm.controls["email"]) {
      console.log('Setting up email subscription');
      this.emailSubscription = this.form.newForm.controls["email"].valueChanges.subscribe((selectedEmail: string) => {
        console.log('Email field changed to:', selectedEmail);
        if (selectedEmail && selectedEmail.trim()) {
          // Check if user already exists
          const existingUser = _.findWhere(this.userList, { email: selectedEmail.trim() });
          if (existingUser) {
            this.toaster.showToaster('error', 'User already added');
            // Clear the email field
            this.form.newForm.controls["email"].patchValue(null);
            return;
          }
         
          // If user doesn't exist, search and patch employee data
          this.searchEmployeeByEmail(selectedEmail.trim());
          setTimeout(() => {
            this.updateHeadmasterOptions();
          }, 100);
        }
      });
    } else {
      console.log('Form or email control not available');
    }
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
        label: 'Name',
        columnKeyLabel: 'name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
      },
      {
        label: 'Company',
        columnKeyLabel: 'company_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
      },
      {
        label: 'Contact No.',
        columnKeyLabel: 'contactno',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
      },
      {
        label: 'Email',
        columnKeyLabel: 'email',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'Department',
        columnKeyLabel: 'department',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'Levels',
        columnKeyLabel: 'level',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'Role',
        columnKeyLabel: 'rolename',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      // {
      //   label: 'Pre HOD',
      //   columnKeyLabel: 'pre_hod_name',
      //   columnKeyId: 'value',
      //   filterType: 'input',
      //   filterKey: 'name',

      // },
      {
        label: 'HOD',
        columnKeyLabel: 'hod_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'BU Head',
        columnKeyLabel: 'bu_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'Finance Controller',
        columnKeyLabel: 'finance_controller_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'CFO',
        columnKeyLabel: 'cfo_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'GCFO',
        columnKeyLabel: 'gcfo_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'Cost Admin 1',
        columnKeyLabel: 'cost_admin1_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'Cost Admin 2',
        columnKeyLabel: 'cost_admin2_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'IT-1',
        columnKeyLabel: 'it_l1_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'IT-2',
        columnKeyLabel: 'it_l2_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
      {
        label: 'IT-3',
        columnKeyLabel: 'it_l3_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',

      },
    ]


    this.updateColumn=[
      // {
      //   label: 'Employee ID',
      //   columnKeyLabel: 'empid',
      //   columnKeyId: 'value',
      //   filterType: 'input',
      //   filterKey: 'name',        
      // },
      {
        label: 'Order ID',
        columnKeyLabel: 'tranaction_id',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',        
      },
      {
        label: 'Requested by',
        columnKeyLabel: 'requested_by',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',        
      },
      {
        label: 'Company',
        columnKeyLabel: 'company_name',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',        
      },
      {
        label: 'Type',
        columnKeyLabel: 'typename',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        
      },
      {
        label: 'Updated date',
        columnKeyLabel: 'updated_at',
        columnKeyId: 'value',
        filterType: 'input',
        filterKey: 'name',
        
      },
    ]


  }

  initializeForm() {
    this.formArr = [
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
        label: 'Email',
        placeholder: 'Select Employee',
        control_name: 'email',
        inputType: 'single-select',
        options: this.employeeList ? this.employeeList.map(emp => ({
          label:  emp.email,
          value: emp.email
        })) : [],
        initial_value: null,
        validations: [Validators.required],
        field_width: 'col-md-3'
      },
      {
        label: 'Name',
        placeholder: 'Name',
        control_name: 'name',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-3'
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
        label: 'Contact No.',
        placeholder: 'Contact No.',
        control_name: 'contactno',
        inputType: 'number',
        initial_value: null,
        validations: [Validators.required, Validators.pattern(this.globalService.phonePattern)],
        field_width: 'col-md-3'
      },
     
      {
        label: 'Level',
        placeholder: 'Level',
        control_name: 'level',
        inputType: 'single-select',
        options: this.levelList,
        validations: [Validators.required, Validators.min(1), Validators.max(10)],
        field_width: 'col-md-3'
      },
      {
        label: 'Department',
        placeholder: 'Name',
        control_name: 'department',
        inputType: 'input',
        initial_value: null,
        validations: [Validators.required, Validators.maxLength(100)],
        field_width: 'col-md-3'
      },
      {
        label: 'Role',
        placeholder: 'Role',
        control_name: 'role',
        inputType: 'single-select',
        initial_value: '2',
        options: [{ label: 'User', value: '2' }, { label: 'Admin', value: '1' },{ label: 'IT_PROCUREMENT', value: '3' },{ label: 'IT_HELPDESK', value: '4' }],
        validations: [Validators.required],
        field_width: 'col-md-3'
      },
      {
        label: 'Pre HOD',
        placeholder: 'Pre HOD',
        control_name: 'pre_hod_id',
        inputType: 'single-select',
        options: _.filter(this.userList, item => item.status == 1),
        showClear : true,
        field_width: 'col-md-3'
      },
      {
        label: 'HOD',
        placeholder: 'HOD',
        control_name: 'hod_id',
        inputType: 'single-select',
        options: _.filter(this.userList, item => item.status == 1),
        validations: [Validators.required],
        field_width: 'col-md-3'
      },
      {
        label: 'BU Head',
        placeholder: 'BU Head',
        control_name: 'bu_id',
        inputType: 'single-select',
        options: [],
        validations: [Validators.required],
        field_width: 'col-md-3'
      },
      {
        label: 'Finance Controller',
        placeholder: 'CFO',
        control_name: 'finance_controller_id',
        inputType: 'single-select',
        options: [],
        // validations: [Validators.required],
        field_width: 'col-md-3',
        showClear: true
      },
      {
        label: 'CFO',
        placeholder: 'CFO',
        control_name: 'cfo_id',
        inputType: 'single-select',
        options: [],
        validations: [Validators.required],
        field_width: 'col-md-3',
        showClear: true
      },
      {
        label: 'GCFO',
        placeholder: 'GCFO',
        control_name: 'gcfo_id',
        inputType: 'single-select',
        options: [],
        validations: [Validators.required],
        field_width: 'col-md-3',
        showClear: true
      },
      {
        label: 'Cost Admin 1',
        placeholder: 'Cost Admin 1',
        control_name: 'cost_admin1_id',
        inputType: 'single-select',
        options: _.filter(this.userList, item => item.status == 1),
        validations: [Validators.required],
        field_width: 'col-md-3'
      },
      {
        label: 'Cost Admin 2',
        placeholder: 'Cost Admin 2',
        control_name: 'cost_admin2_id',
        inputType: 'single-select',
        options: _.filter(this.userList, item => item.status == 1),
        validations: [Validators.required],
        field_width: 'col-md-3'
      },
      {
        label: 'IT-1',
        placeholder: 'IT-1',
        control_name: 'it_l1_id',
        inputType: 'single-select',
        options: _.filter(this.userList, item => item.status == 1),
        validations: [Validators.required],
        field_width: 'col-md-3'
      },

      {
        label: 'IT-2',
        placeholder: 'IT-2',
        control_name: 'it_l2_id',
        inputType: 'single-select',
        options: _.filter(this.userList, item => item.status == 1),
        validations: [Validators.required],
        field_width: 'col-md-3'
      },
      {
        label: 'IT-3',
        placeholder: 'IT-3',
        control_name: 'it_l3_id',
        inputType: 'single-select',
        options: _.filter(this.userList, item => item.status == 1),
        validations: [Validators.required],
        field_width: 'col-md-3'
      }
    ]
  }


  getUsersId(e: any) {
    if (e.target.checked) {
      console.log(true + 'Checked');
    }
    else {
      console.log(false + 'unch')
    }
  }




  openDialog(): void {
    const dialogRef = this.dialog.open(UserdataComponent, {
      width: '1000px', height: '570px',
    });
  }


  onFileChange(evt: any) {
    const target: DataTransfer = <DataTransfer>(evt.target);
    if (target.files.length == 3) throw new Error('Cannot Use Multiple Files');
    const reader: FileReader = new FileReader();

    reader.onload = (e: any) => {
      const bstr: string = e.target.result;
      const wb: XLSX.WorkBook = XLSX.read(bstr, { type: 'binary' });
      this.display = true
      const wsname: string = wb.SheetNames[0];
      const ws: XLSX.WorkSheet = wb.Sheets[wsname];
  
      this.data = (XLSX.utils.sheet_to_json(ws, { header: 1 }));
     
    };
    reader.readAsBinaryString(target.files[0]);
  }

  onOperationClick(event) {

    let costAdmin1Obj = _.findWhere(this.userList, { email: "johari-vishal@dlf.in" });

    let costAdmin2Obj = _.findWhere(this.userList, { email: "Tripathy-Gyan@dlf.in" });

    let itHead3Obj = _.findWhere(this.userList, { email: "s-deepankar@dlf.in" });
    // let preHodObj = _.findWhere(this.userList, { email: "yadav-ramkrishna@dlf.in" });
    let gcFo20bj = _.findWhere(this.userList, { email: "bargi-badal@dlf.in" });
    if (!(_.isEmpty(costAdmin1Obj))) {
      this.form.newForm.controls["cost_admin1_id"].patchValue(costAdmin1Obj.value);
      this.form.newForm.controls["it_l1_id"].patchValue(costAdmin1Obj.value);
    }
    if (!(_.isEmpty(costAdmin2Obj))) {
      this.form.newForm.controls["cost_admin2_id"].patchValue(costAdmin2Obj.value);
      this.form.newForm.controls["it_l2_id"].patchValue(costAdmin2Obj.value);
    }
    if (!(_.isEmpty(itHead3Obj))) {
      this.form.newForm.controls["it_l3_id"].patchValue(itHead3Obj.value);
    }
    // if (!(_.isEmpty(preHodObj))) {
    //   this.form.newForm.controls["pre_hod_id"].patchValue(preHodObj.value);
    // }   
     if (!(_.isEmpty(gcFo20bj))) {
      this.form.newForm.controls["gcfo_id"].patchValue(gcFo20bj.value);
    }

    this.edit = false;
    if (event && event.action == 'Add') {
      this.display = true
      this.updateHeadmasterOptions();
      // Add email change subscription after form is displayed
      setTimeout(() => {
        this.onEmailChange();
        // Add this line to ensure header options are updated
       
      }, 100);
    }
    if (event && event.action == 'Export Data') {

      this.exportData()
    }
    if (event && event.action == 'Bulk Update') {

      this.openDialog()
    }
    if (event && event.action == 'Update Workflow') {
      this.displayMayur = true;
      this.getTableData()
    }
  }




  getTableData() {
    return new Promise((resolve, reject) => {
      this.globalService.getRequest('procurement/orders-to-be-update').subscribe(
        (response: any) => {
       
          if (response && response.sc == 1 && response.result && response.result.length) {
            this.orderupdatelist = response.result;
            _.each(this.orderupdatelist, item => {
              item["typename"] = item.type == 1 ? "Standard" : "Non-Standard";
              item.raised_date = item.raised_date && moment(item.raised_date).format("YYYY-MM-DD");
              item.updated_at = item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY HH:mm:ss");

              this.tableDataAll.push(item)

            });
          }
        },
        (error: any) => {
          reject();
        }
      )
    });
  }



  onActionClick(event) {
    if (event && event.action && event.action.label == 'Edit') {
      this.edit = true;
      this.display = true;
      this.rowData = event.rowData
      event.rowData = _.omit(event.rowData, 'createdAt', 'updatedAt', 'password')
      for (var key in event.rowData) {
        event.rowData[key] = event.rowData[key] && event.rowData[key].toString();
      }
      this.updateHeadmasterOptions();
      this.form.newForm.patchValue(event.rowData)
     
      setTimeout(() => {
      
        // Add email change subscription for edit mode
        this.onEmailChange();
        if (event.rowData.email) {
          this.searchEmployeeByEmail(event.rowData.email);
        }
        // Add this line to update header options for edit mode
     
      }, 100);

    }

    else if (event && event.action && (event.action.label == 'Activate' || event.action.label == 'Deactivate')) {
      this.changeStatus(event.rowData, event.action.label)
    }
  }

  changeStatus(row, type) {
    let obj = {
      masterType: 'user',
      id: row && row.id && row.id.toString(),
      status: type == 'Activate' ? '1' : '2'
    }
    this.sweetAlert.confirm('Are you sure you want to ' + type + ' this user?').then(
      val => {
        this.globalService.postRequest('master/update-status', obj).subscribe(
          (res: any) => {
            if (res && res.sc == 1) {
              this.toaster.showToaster("success", 'User ' + type + "d " + " Successfully");
              this.getUserList().then(
                val => {
                  this.initializeForm();
                  let indexCompany = _.findIndex(this.formArr, { control_name: 'company' });
                  this.formArr[indexCompany]['options'] = this.companyOptions
                  // Update employee options after user status is changed
                  this.updateEmployeeOptions();
                }
              )
                .catch(err => err)
            }
          }
        )
      })
  }
  onupdateclick(){
    
  }
  onCancelClick(event) {
 
    this.display = false;
    this.displayMayur=false
    this.form.isFormInvalid = false;
    this.form && this.form.newForm && this.form.newForm.reset();
    
    // Update employee options after form reset
    this.updateEmployeeOptions();
    
    // Unsubscribe from email changes when form is closed
    if (this.emailSubscription) {
      this.emailSubscription.unsubscribe();
      this.emailSubscription = null;
    }
  }

  onDialogShow() {
    // Set up email change subscription when dialog is shown
    setTimeout(() => {
      this.onEmailChange();
    }, 100);
  }
  addUser(event) {
    if (this.form && this.form.newForm && this.form.newForm.valid) {
      this.apihitting = true;
      this.form.isFormInvalid = false;
      this.form.newForm ? this.form.newForm.value['level'] = +this.form.newForm.value['level'] : '';
    
      if (this.form.newForm.value.name.includes("<") || this.form.newForm.value.name.includes(">")) {
        this.toaster.showToaster('error' ,"Fields not contain HTML tags,Enter valid details");
        this.apihitting = false;
        return; // Stop further execution
      } else{
      this.globalService.postRequest('master/create-user', this.form.newForm && this.form.newForm.value).subscribe(
        (res: any) => {
          this.apihitting = false;
          if (res && res.sc == 1) {
            this.toaster.showToaster('success', "User added successfully");
            this.display = false;
            this.getUserList();
            this.getUserList().then(val => {
              this.initializeForm();
              let indexCompany = _.findIndex(this.formArr, { control_name: 'company' });
              this.formArr[indexCompany]['options'] = this.companyOptions
              // Update employee options after user is added
              this.updateEmployeeOptions();
            })
              .catch(err => err);
          }
        },
        
      )
      }
    }
    else {
      this.form.isFormInvalid = true;
    }
  }


  exportData() {
    this.apihitting = true;
    let obj = null;

    return new Promise<void>((resolve, reject) => {
      this.globalService.getRequest('master/get-users', obj).subscribe(
        (response: any) => {
          this.apihitting = false;
          var exportItemList = [];
          if (response && response.sc == 1 && response.result && response.result.length) {
            _.each(response.result, item => {
              var tempItem = {
                name: item.name,
                company_name: item.company_name,
                contactno: item.contactno,
                email: item.email,
                level: item.level,
                role: item.role == 1 ? 'Admin' : 'User',
                hod_name: item.hod_email,
                bu_name: item.bu_email,
                cfo_name: item.cfo_email,
                gcfo_name: item.gcfo_email,
                cost_admin1_name: item.cost_admin1_email,
                cost_admin2_name: item.cost_admin2_email,
                it_l1_name: item.it_l1_email,
                it_l2_name: item.it_l2_email,
                it_l3_name: item.it_l3_email,

              }
              exportItemList.push(tempItem);
            });
            this.excel.exportAsExcelFile(exportItemList, "File");
           
            // this.tabledataOrder=response.result;
          }
          else {
            this.toasterService.showToaster('error', 'No records found');
            this.apihitting = false;
          }

          resolve();
        },
        (error: any) => {
          reject();
        }
      )
    });

  }
  editUser(event) {
    if (this.form && this.form.newForm && this.form.newForm.valid) {
      this.apihitting = true;
      this.form.isFormInvalid = false;
      let obj = this.form.newForm && this.form.newForm.value;
      obj['id'] = this.rowData && this.rowData.id;
      obj['masterType'] = 'user'
      this.globalService.putRequest('master/update', obj).subscribe(
        (res: any) => {
          this.apihitting = false;
          if (res && res.sc == 1) {
            this.toaster.showToaster('success', "User edited successfully");
            this.display = false;
            this.getUserList();
            this.getUserList().then(val => {
              this.initializeForm();
              let indexCompany = _.findIndex(this.formArr, { control_name: 'company' });
              this.formArr[indexCompany]['options'] = this.companyOptions
              // Update employee options after user is edited
              this.updateEmployeeOptions();
            })
              .catch(err => err);
          }
        },
        err => this.apihitting = false
      )
    }
    else {
      this.form.isFormInvalid = true;
    }
  }

  onupdateworkflow(e:any){

    let obj=null;
    this.globalService.putRequest('procurement/update-approver' , obj).subscribe(
      
      (res: any) => {
       
        if (res && res.sc == 1) {
          this.beforeupdate=true;
          window.location.reload();
          this.toaster.showToaster('success', "Appover Updated successfully");   
        }
      }
    )
  }
  getUserList() {
    return new Promise((resolve, reject) => {
      this.globalService.getRequest('master/get-users').subscribe(
        (res: any) => {
       
          if (res.sc == 1) {

            this.userList = res.result;
            _.each(this.userList, item => {
              item.label = item.name + " " + '(' + item.email + ')';
              item.value = item.id && item.id.toString()
              item.rolename = item.role == 1 ? 'Admin' : item.role == 2 ? 'User' : item.role == 3 ? 'IT Procurement': item.role == 4 ? 'IT Helpdesk': item.role == 5 ? 'Vendor':'';
              item.status == 1 ? item.isColorBlocked = 0 : item.isColorBlocked = 1;
              item.actionOptions = (item.status == 1 && item.role != 5) ? [{ icon: 'fa fa-times-circle', label: 'Deactivate', color: '#e89da2' }, { icon: 'fas fa-edit', label: 'Edit', color: '#72b5b7' }] : (item.role==5 && item.status==1) ?[{ icon: 'fa fa-times-circle', label: 'Deactivate', color: '#e89da2' }] : [{ icon: 'fa fa-check-circle', label: 'Activate', color: '#94d3ac' }];
            })
            
            // Update employee options after user list is refreshed
            this.updateEmployeeOptions();
            
            resolve(this.userList);
          }
        },
        err => {
          reject()
        }
      )
    })
  }

  ngOnDestroy(): void {
    // Clean up subscriptions
    if (this.emailSubscription) {
      this.emailSubscription.unsubscribe();
    }
  }

}



