import {
  Component, OnInit, ViewChild, AfterViewInit, OnChanges,
  ApplicationRef , ChangeDetectorRef, ElementRef , HostListener
} from "@angular/core";
import * as moment from "moment";
import { NgZone } from '@angular/core';

import { CompleterData, CompleterService } from 'ng2-completer';
import { Dialog } from "primeng/dialog";
import { GlobalService } from "src/app/core/services/global/global.service";
import * as _ from "underscore";
import { Validators } from "@angular/forms";
import { saveAs } from 'file-saver';
import { FormControl } from '@angular/forms';
import { Observable } from 'rxjs';
import * as XLSX from 'xlsx';
import { SweetAlertService } from "src/app/core/services/sweetalert/sweetalert.service";
import { ToasterService } from "src/app/core/services/toaster/toaster.service";
import { Console, error } from "console";
import { FormField } from 'src/app/shared/dynamic-form/interface/form-field.interface';
import { MasterService } from 'src/app/core/services/master/master.service';
import { HttpClient,HttpEventType,
  HttpErrorResponse } from '@angular/common/http';
import { map, catchError } from "rxjs/operators";
import { throwError } from "rxjs";
import {  startWith } from 'rxjs/operators';
import { OtherItemsModule } from "../other-items/other-items.module";
import { AuthService } from "src/app/core/services/auth/auth.service";
interface Employee {
  id: string;
  name: string;
  email: string;
  status: number;
  // Add other properties as needed
}
@Component({
  selector: "app-store-operation",
  templateUrl: "./store-operation.component.html",
  styleUrls: ["./store-operation.component.scss"],
})

export class StoreOperationComponent implements OnInit, AfterViewInit, OnChanges {
  tabIndex: number = 0;
  tabledata: any;
  tabledataAll: any;
  display: boolean;
  manufactured : boolean;
  items1: any[];
  inputIsFocused: boolean = false;
  inputEmployeeIdFocused: boolean = false;
  inputEmailIsFocused: boolean = false;
  PoFile: File;
  remark : any ;
  allocationDetails: any;
  serialData: any;
  selectedFile: File;
  selectedItem: any;
  allocationColumn: any[];
  suggestions1: any[];
  isDeleteIconClicked = false;
  isDeleteInvoiceClicked = false ;
  isClickFile = false;
  showBtn : boolean  = false;
  showStatus : boolean = false ;
  editBtn : boolean  = false;
  deallocated : boolean = false;
  showMessage : boolean = false;
  showEditMessage : boolean = false;
  showData : boolean ;
  deallocation: boolean;
  approvalsHistory : boolean ;
  employeeData : boolean ;
  commentBox : boolean ;
  allocationForm: boolean;
  ReallocationForm : boolean ;
  editableAsset : boolean ;
  editAssets : boolean ;
  allocationHistoryBtn : boolean ;
  showSearchData : boolean ;
  showEditData : boolean ;
  fileToUpload: File = null;
  view: boolean;
  showFormdetails: any;
  formArray: any[];
  formArrayPO: any[];
  outsourcedForm: any[];
  theftForm: any[];
  sodForm: any[];
  escrapForm: any[];
  hideField: any;
  isFilterApplied = false;
  progress: number;
  formArr1: any[];
  formManufacture : any[];
  filteredSuggestions: Employee[] = [];
  filteredEmailIDSuggestions: Employee[] = [];
  filteredEmailSuggestions: Employee[] = [];
  formArr2: any = [];
  formArr3: any = [];
  formArr4: any = [];
  formArr5: any = [];
  formArr6: any = [];
  formArr7: any = [];
  formArr8: any = [];
  formArr9: any = [];
  formArr10: any = [];
  formArr11: any = [];
  formArr12: any = [];
  formArr13: any = [];
  formArr14: any = [];
  formArr15: any = [];
  formArr16: any = [];
  formArr17: any = [];
  formArr18: any = [];
  minDate: Date;
maxDate: Date;
  suggestions: any[] = [];
  editablesuggestions: any[] = [];
  suggestionsOrder: any[] = [];
  orderIds: any[] = [];
  excelDataNew = [];
  searchText: string = '';
  empidSearch: string = '';
  serialNumberSearch : string = '' ;
  selectedEmail: string = ''; 
  emailSearchText : string = '';
  singleAddAsset = [];
  formArrAllocation: any = [];
  assetList: any = [];
  inventaryList: any = [];
  deallocationColumn: any = [];
  deallocationList: any = [];
  
  // actionOptions=[{ icon: 'far fa-eye', label: 'Deallocate',color:'rgb(121, 172, 228)'}];
  assetDetails: any = [];
  editAssetDetails: any = [];
  edit: boolean;
  assetDetailsone: any = [];
  showSuggestions = false;
  cancel: boolean = false;
  unit: any;
  today: Date = new Date();
  companyOptions: any = [];
  employeeOptions: any = [];
  manufacturerOptions: any = [];
  employeeId: any = [];
  vendorOptions: any = [];
  locationOptions: any = [];
  @ViewChild("form") form;
  @ViewChild("form1") form1;
  @ViewChild("form2") form2;
  @ViewChild("form3") form3;
  @ViewChild("form4") form4;
  @ViewChild("form5") form5;
  @ViewChild("form6") form6;
  @ViewChild("form7") form7;
  @ViewChild("form8") form8;
  @ViewChild("form9") form9;
  @ViewChild("form10") form10;
  @ViewChild("form11") form11;
  @ViewChild("form12") form12;
  @ViewChild("form13") form13;
  @ViewChild("form14") form14;
  @ViewChild("form15") form15;

  @ViewChild("form16") form16;
  @ViewChild("form17") form17;
  @ViewChild("form18") form18;
  @ViewChild("form19") form19;
  @ViewChild("form20") form20;
  @ViewChild("form21") form21;
  @ViewChild("form22") form22;
  @ViewChild('myDialog', { static: false }) dialog: Dialog;
  @ViewChild("dropdownForm") dropdownForm;
  @ViewChild('fileInput') fileInputRef!: ElementRef<HTMLInputElement>
  assetListdetails: any;
  inventaryListdetails: any;
  deallocationListdetails: {};
  apihitting: boolean;
  apihittingName : boolean ;
  apihittingempId : boolean ;
  apihittingId : boolean ;
  uploadProgress = 0;
  id: any;
  fileData: {};
  myControl = new FormControl();

  filteredOptions: Observable<string[]>;
  selectedOption: string;
  ApprovalData : [] ;
  viewData: any;
  patchData : any ;
  deAllocateData : any ;
  serialNumber: any;
  bulkExcelData: any = [] ;
  searchData: any ;
  inputSerialFocused: boolean = false;
  editData : any ;
  editBtnStore : boolean ;
  editAssetData: any ;
  editableData : any ;
  items = [];
  selectedSuggestion: any;
  editedSuggestion: any;
  searchSerialData: HTMLInputElement;
  purchaseDate: any;
  eolDate: any;
  insuredFromDate: any;
  insuredbyDate: any;
  allocatedtillDate: any;
  result: any = {};
  allocatedFile: any;
  employeeIdData: [];
  oldAllocated: any;
  role: any;
  showOutsourcedForm: boolean = false;
  showTheftForm: boolean = false;
  showSoldForm: boolean = false;
  showEscrapForm: boolean = false;
  allAssets: any[] = [];
  allEmployees: Employee[] = [];
 
  constructor(
    private globalService: GlobalService,
    private toaster: ToasterService, private masterService: MasterService,private ngZone: NgZone ,public authInfo: AuthService,
    private sweetAlert: SweetAlertService , private http : HttpClient  , private appRef: ApplicationRef ,private cdr: ChangeDetectorRef ,private completerService: CompleterService
  ) {
   
  
    
    this.getColumns();
    this.getTableData(event);
    if (this.tabIndex == 2) {
    
        this.cdr.detectChanges();
    }


    this.initializeForm();
  }



  
  ngOnInit(): void {
    this.role =
    this.authInfo.userInfo.value.id && this.authInfo.userInfo.value.id ;
    this.loadAssets();
    this.loadEmployees();
  }
 
  ngAfterViewInit() {
   
    this.role =
    this.authInfo.userInfo.value.id && this.authInfo.userInfo.value.id ;
  }
  ngOnChanges() {
   
  }


  
  onOptionSelected(event: any) {
    this.selectedOption = event.option.value;
  }

  saveOption() {
    
    // You can save this value to a database or use it for other purposes.
  }
  filteredItems = this.items;
  // filtredSearchData() {
  //   this.globalService.getRequest('asset/suggestions').subscribe(
  //     (response: any) => { 
  //       console.log(response)
  //     } )
  // }
  
 
  // filterItems(filterValue: string) {
  //   if (filterValue !== '') {
  //     this.filteredItems = this.items.filter(item => item.name.toLowerCase().includes(filterValue.toLowerCase())).slice(0, 8);
  //     this.isFilterApplied = true;
  //   } else {
  //     this.filteredItems = this.items.slice(0, 8);
  //     this.isFilterApplied = false;
  //   }
  // }
  


  // getSuggestions(input: string) {
  //   console.log(input , 'check1')
  //   if (input.trim().length >= 1) {
  //     this.globalService.getRequest(`asset?type=asset_master`)
  //       .subscribe((response: any) => {
  
  //         this.showSuggestions = true;
  //         this.inputSerialFocused = true;
  
  //         this.suggestions = response.result.filter((item: any) =>
  //           (
  //             item.name?.toLowerCase().includes(input.toLowerCase()) ||
  //             item.serial_number?.toLowerCase().includes(input.toLowerCase())
  //           ) &&
  //           !['e_scrap', 'theft', 'sold_to_employee'].includes(item.asset_status)
  //         );

  //         console.log(this.suggestions , 'check2')
  //       });
  //   }
  // }

   getSuggestions(input: string) {
    if (input.trim().length < 1) {
      this.showSuggestions = false;
      return;
    }
  
    this.showSuggestions = true;
    this.inputSerialFocused = true;
  
    const value = input.toLowerCase();
  
    this.suggestions = this.allAssets.filter(item =>
      item.name?.toLowerCase().includes(value) ||
      item.serial_number?.toLowerCase().includes(value)
    );
  }




  getNameSuggestions(input: string) {
    
    this.getMasterDropdown('employee').then((data: Employee[]) => {
      data = _.filter(data, item => {
        return item.status == 1
      });
      this.filteredSuggestions = data.filter(item => {
        return item.name.toLowerCase().includes(this.searchText.toLowerCase());
      });
     this.showSuggestions = false ;
      let indexCompany = _.findIndex(this.formArrayPO, { control_name: 'employee_email' });
      
     
    })
    this.selectedSuggestion = input
    if (input.length >= 1) {
      
}
}
// getEmpIDSuggestions(input: string) {
//   this.getMasterDropdown('employee').then((data: Employee[]) => {
//     data = _.filter(data, item => {
//       return item.status == 1
//     });
//     this.filteredEmailIDSuggestions = data.filter(item => {
//       return item.id.toLowerCase().includes(this.empidSearch.toLowerCase());
//     });
//    this.showSuggestions = false ;
//     let indexCompany = _.findIndex(this.formArrayPO, { control_name: 'employee_id' });
   
//   })
//   this.selectedSuggestion = input
//   if (input.length >= 1) {
    
// }
// }
// getEmailSuggestions(input: string) {
//   this.getMasterDropdown('employee').then((data: Employee[]) => {
//     data = _.filter(data, item => {
//       return item.status == 1
//     });
//     this.filteredEmailSuggestions = data.filter(item => {
//       return item.email.toLowerCase().includes(this.emailSearchText.toLowerCase());
//     });
//     this.showSuggestions = false ;
//     let indexCompany = _.findIndex(this.formArrayPO, { control_name: 'employee_email' });
    
   
//   })
//   this.selectedSuggestion = input
//   if (input.length >= 1) {
    
// }
// }


getEmpIDSuggestions(input: string) {
  if (input.trim().length < 1) {
    this.filteredEmailIDSuggestions = [];
    return;
  }

  const value = input.toLowerCase();

  this.filteredEmailIDSuggestions = this.allEmployees.filter(item =>
    item.id?.toLowerCase().includes(value)
  );

  this.showSuggestions = false;
  this.selectedSuggestion = input;

  let indexCompany = _.findIndex(this.formArrayPO, {
    control_name: 'employee_id'
  });
}

getEmailSuggestions(input: string) {
  if (input.trim().length < 1) {
    this.filteredEmailSuggestions = [];
    return;
  }

  const value = input.toLowerCase();

  this.filteredEmailSuggestions = this.allEmployees.filter(item =>
    item.email?.toLowerCase().includes(value)
  );

  this.showSuggestions = false;
  this.selectedSuggestion = input;

  let indexCompany = _.findIndex(this.formArrayPO, {
    control_name: 'employee_email'
  });
}




selectEmail(email: string) {
  // Set the selected email in the input field
  this.emailSearchText = email;
  // Clear the filtered suggestions
  this.filteredEmailSuggestions = [];
  this.inputEmailIsFocused = false ;
}
selectName(name: string) {
  // Set the selected email in the input field
  this.searchText = name;
  // Clear the filtered suggestions
  this.filteredSuggestions = [];
  this.inputIsFocused = false;
}
selectEmpID(id: string) {
  // Set the selected email in the input field
  this.empidSearch = id;
  // Clear the filtered suggestions
  this.filteredEmailIDSuggestions = [];
  this.inputEmployeeIdFocused = false;
}
selectSerialNumber(serialNumber: string) {
  console.log('check78');
  console.log('check56' , serialNumber)
  // Set the selected serial number in the input field
  this.serialNumberSearch = serialNumber;
  this.selectedSuggestion = serialNumber;
  // Clear the suggestions
  this.suggestions = [];
  this.showSuggestions = false;
  this.inputSerialFocused = false;
}

  getSuggestionsAsset(input: string) {
    this.showData = false;
    this.editedSuggestion = input
    if (input.length >= 1) {
  this.globalService.getRequest(`asset?startsWith=${input} `).subscribe( (response: any) => {
    this.showSuggestions = true;
    this.editablesuggestions = response.result;
  
  });
}
}

  getSuggestionsOrder(input: string) {
    this.selectedSuggestion = input
    if (input.length >= 1) {
  this.showSuggestions = true ;
  this.suggestionsOrder = this.orderIds.filter(e => e.includes(input))
  
}
}
  onSuggestionSelected(suggestion: any) {
    console.log(suggestion , 'check1')
    this.selectedSuggestion = suggestion.serial_number;

    const input = document.getElementById('search') as HTMLInputElement;
    input.value = suggestion.serial_number;
    console.log(suggestion.serial_number) , 'check6'
    this.showSuggestions = false;
    console.log(this.selectedSuggestion , 'check2')
  
  }
  onSuggestionAsset(editSuggestion: any) {
    this.selectedSuggestion = editSuggestion;
    
    const input = document.getElementById('search') as HTMLInputElement;
    input.value = editSuggestion;
    
    this.showSuggestions = false;
    
  
  }
  onSuggestionSelectedOrder(suggestion: any) {
    this.selectedSuggestion = suggestion;

    const input = document.getElementById('search') as HTMLInputElement;
    input.value = suggestion;
    
    this.showSuggestions = false;
    
  
  }
  search(event) {
    this.suggestions1 = [...Array(10).keys()].map(item => event.query + '-' + item);
}
// @HostListener('document:click', ['$event'])
// onDocumentClick(event: MouseEvent) {
//   const target = event.target as HTMLElement;
  
//   // Serial Number suggestions
//   if (this.showSuggestions) {
//     const suggestionsDiv = document.querySelector('.suggestions');
//     const serialInput = document.querySelector('input[placeholder="By Serial Number"]');
//     if (suggestionsDiv && !suggestionsDiv.contains(target) && 
//         serialInput && !serialInput.contains(target)) {
//       this.showSuggestions = false;
//     }
//   }
  
//   // Employee ID suggestions
//   if (this.inputEmployeeIdFocused) {
//     const empIdSuggestions = document.querySelector('.suggestionsEmpId');
//     const empIdInput = document.querySelector('input[placeholder="By Employee ID"]');
//     if (empIdSuggestions && !empIdSuggestions.contains(target) && 
//         empIdInput && !empIdInput.contains(target)) {
//       this.inputEmployeeIdFocused = false;
//     }
//   }
  
//   // Employee Name suggestions
//   if (this.inputIsFocused) {
//     const nameSuggestions = document.querySelector('.suggestionsName');
//     const nameInput = document.querySelector('input[placeholder="By Employee Name"]');
//     if (nameSuggestions && !nameSuggestions.contains(target) && 
//         nameInput && !nameInput.contains(target)) {
//       this.inputIsFocused = false;
//     }
//   }
  
//   // Employee Email suggestions
//   if (this.inputEmailIsFocused) {
//     const emailSuggestions = document.querySelector('.suggestionsEmail');
//     const emailInput = document.querySelector('input[placeholder="By Employee email"]');
//     if (emailSuggestions && !emailSuggestions.contains(target) && 
//         emailInput && !emailInput.contains(target)) {
//       this.inputEmailIsFocused = false;
//     }
//   }
// }





@HostListener('document:click', ['$event'])
onDocumentClick(event: MouseEvent) {
  try {
    if (!event || !event.target) return;

    const target = event.target as HTMLElement;
    const containerSearch = target.closest('.containerSearch');

    /* ================= SERIAL NUMBER ================= */
    if (this.inputSerialFocused) {
      const serialInput = document.getElementById('search');
      const serialSuggestions = document.querySelectorAll('.suggestions');

      let clickOnSerialSuggestions = false;
      serialSuggestions.forEach((div) => {
        if ((div as HTMLElement).contains(target)) {
          clickOnSerialSuggestions = true;
        }
      });

      const clickOnSerialInput =
        serialInput &&
        (serialInput === target || serialInput.contains(target));

      if (
        !clickOnSerialInput &&
        !clickOnSerialSuggestions &&
        !containerSearch
      ) {
        this.inputSerialFocused = false;
        this.cdr.detectChanges();
      }
    }

    /* ================= EMPLOYEE ID ================= */
    if (this.inputEmployeeIdFocused) {
      const empIdInput = document.getElementById('empid');
      const empIdSuggestions = document.querySelector('.suggestionsEmpId');

      const clickOnEmpIdInput =
        empIdInput &&
        (empIdInput === target || empIdInput.contains(target));

      const clickOnEmpIdSuggestions =
        empIdSuggestions &&
        empIdSuggestions.contains(target);

      if (
        !clickOnEmpIdInput &&
        !clickOnEmpIdSuggestions &&
        !containerSearch
      ) {
        this.inputEmployeeIdFocused = false;
        this.cdr.detectChanges();
      }
    }

    /* ================= EMPLOYEE NAME ================= */
    if (this.inputIsFocused) {
      const nameInput = document.getElementById('name');
      const nameSuggestions = document.querySelector('.suggestionsName');

      const clickOnNameInput =
        nameInput &&
        (nameInput === target || nameInput.contains(target));

      const clickOnNameSuggestions =
        nameSuggestions &&
        nameSuggestions.contains(target);

      if (
        !clickOnNameInput &&
        !clickOnNameSuggestions &&
        !containerSearch
      ) {
        this.inputIsFocused = false;
        this.cdr.detectChanges();
      }
    }

    /* ================= EMAIL ================= */
    if (this.inputEmailIsFocused) {
      const emailInput = document.getElementById('empId');
      const emailSuggestions = document.querySelector('.suggestionsEmail');

      const clickOnEmailInput =
        emailInput &&
        (emailInput === target || emailInput.contains(target));

      const clickOnEmailSuggestions =
        emailSuggestions &&
        emailSuggestions.contains(target);

      if (
        !clickOnEmailInput &&
        !clickOnEmailSuggestions &&
        !containerSearch
      ) {
        this.inputEmailIsFocused = false;
        this.cdr.detectChanges();
      }
    }
  } catch {
    // silently fail
  }
}

  hideSuggestions() {
    this.showSuggestions = false;

  }
  hideSuggestionsAsset() {
    this.showSuggestions = false;
    this.inputSerialFocused = false;
  }
  onSaveClick() {
    // do something with the selected suggestion (e.g. submit a form)
    
  }
  async upload(event) {
    console.log('checkhitting')
    try {
      console.log('checkhitting1')
      // Fetch company options
      this.companyOptions = await this.getMasterDropdown('company');
      
      // Initialize bulkExcelData
      this.bulkExcelData = [];
  
      // Read uploaded file
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.readAsArrayBuffer(file);
  
      // Process file when reading is complete
      reader.onload = () => {
        const data = new Uint8Array(reader.result as ArrayBuffer);
  
        // Parse Excel data
        const workbook = XLSX.read(data, { type: 'array', cellDates: true });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const excelData = XLSX.utils.sheet_to_json(worksheet, { raw: true });
  console.log(excelData , 'checkexcel')
        // Process each item in excelData
        excelData.forEach(item => {
          var tempitem = {
            type: item['Asset Type'],
            name: item['Asset Name'],
            manufacturer: item['Manufacturer'],
            model_number: item['Model Number/Version'].toString(),
            serial_number: item['Serial Number/Licence Number'].toString(),
            processor_printer: item['Processor/Printer'],
            ram: item['RAM'],
            os_details : item['OS Details'],
            hard_disk: item['Hard Disk'],
            configs: item['Key Configuration'],
            purchase_date: item['Date of Purchase'],
            working_status: item['Working Status'],
            eol_date: item['End of Life Date'],
            residue_value: item['Residue Value'],
            purchase_type: item['Purchase Type'],
            asset_category: item['Asset Category'],
            insured_from: item['Insured From'],
            insured_to: item['Insured To'],
            host_name: item['Insured To'],
            mac_address : item['Insured To'],
            supplier_name: item['Supplier Name'],
            warranty_type: item['Warranty Type'],
            amc_vendor: item['AMC Vendor'],
            warranty_expiry_date: item['Warranty Expiry date'],
            order_id: item['Order ID'],
            allocated_to: item['Allocated to'],
            employee_id: item['Employee ID'],
            employee_email: item['User email id'],
            company: item['Company'],
            department: item['Department'],
            allocation_type: item['Allocation Type'],
            outsourced_resource: item['Outsourced Resource'],
            allocated_since: item['Allocated Since'],
            asset_location: item['Asset Location'],
            main_location: item['Main Location'],
            sub_location: item['Sub Location'],
          };
         console.log(tempitem , 'tempItem' , this.companyOptions)
          // Match company name to companyOptions and update tempitem.company
          const matchedCompany = this.companyOptions.find(company =>
            company.name === tempitem.company
          );
  
          if (matchedCompany) {
            tempitem.company = matchedCompany.id.toString();
          } else {
            tempitem.company = null;
          }
  
          // Push processed item to bulkExcelData
          this.bulkExcelData.push(tempitem);
        });
  
        // Output bulkExcelData for verification
        console.log('Bulk Excel Data:', this.bulkExcelData);
  
        // Perform HTTP POST or any other processing here with bulkExcelData
        // Example:
        // await this.http.post("your-api-endpoint", this.bulkExcelData).toPromise();
      };
    } catch (error) {
      console.error('Error during upload:', error);
      // Handle errors appropriately
    }
  }
  
  bulkImport(){
    if (this.bulkExcelData.length != 0) {
     this.PoFile = null;
     this.selectedFile = null;
    const formData = new FormData()
      formData.set('obj', JSON.stringify( this.bulkExcelData))
 
      formData.set('pofile', this.PoFile)
      formData.set('invoicefile', this.selectedFile)
      this.sweetAlert.confirm(`Are you sure you want to approve this request?`).then((value) => {
                
      this.globalService
      .postRequest("asset", formData)
      .subscribe((response: any) => {
        if (response && response.sc == 1) {
          this.apihitting = false;
          this.toaster.showToaster(
            "success",
            "Allocate asset successfully"
          );
          this.getTableData(event);
          //  this.router.navigate([`/po/`]);
          // window.location.reload();

          // resolve();
        }
      }); 
     

    }).catch((err) => {
      this.apihitting=false;
      this.bulkExcelData = [] ;
    });}
    else {
      this.toaster.showToaster(
        "error",
        "Select file to Upload Asset"
      );
     
    }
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
  getMasterDropdownEmail(master) {
    return new Promise((resolve, reject) => {
      this.masterService.getMasterEmail(master).then(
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
  formFieldDropdownArray = [
    {
      label: 'Serial Number/Licence Number',
      placeholder: 'Request ID',
      control_name: 'serial_number',
      inputType: 'input',
      options : [] ,
      validations: [],
      field_width: 'col-md-6'
    },
   
   
  ];
  getDropdownData(masterType, type?) {
    let obj = {};
    if (masterType == "sub_category") {
      obj = { 'masterType': masterType, 'category': type };
    }
    else {
      obj = { "masterType": masterType };
    }
    return new Promise((resolve, reject) => {
      this.globalService.getRequest('procurement/getDropdownData', obj).subscribe(
        (response: any) => {
         
          if (response && response.sc == 1) {

            _.each(response.result, item => {
              item.value = item.id && item.id.toString();
              item.label = masterType == "sub_category" ? item.name + " (" + (item.type == 2 ? "Non Standard" : "Standard") + ")" : item.name;
            });
            let options = JSON.parse(JSON.stringify(response.result));

            if (masterType == "vendor") {
              this.formArr2[_.findIndex(this.formArr2, { control_name: 'vendor1' })].options = options;
              this.formArr2[_.findIndex(this.formArr2, { control_name: 'vendor2' })].options = options;
              this.formArr2[_.findIndex(this.formArr3, { control_name: 'vendor3' })].options = options;
              this.vendorOptions = [...options];
             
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
        label: "Serial / Licence No.",
        columnKeyLabel: "serial_number",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      // {
      //   label: "Installation Report",
      //   columnKeyLabel: "pofilename",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      //   isClickable: true 
      // },
      // {
      //   label: "Invoice",
      //   columnKeyLabel: "invoicefilename",
      //   columnKeyId: "value",
      //   filterType: "input",
      //   filterKey: "name",
      //   isClickable: true 
      // },
      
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
        label: "Requested By",
        columnKeyLabel: "value",
        filterType: "input",
        filterKey: "searchname",
      },
      {
        label: "Vendor",
        columnKeyLabel: "vendor_name",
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
        label: "Requested By",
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
        label: "Model Number/Version",
        columnKeyLabel: "model_number",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Key Config",
        columnKeyLabel: "configs",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Asset Main Location",
        columnKeyLabel: "asset_location",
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
    this.deallocationColumn = [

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
        label: "Requested By",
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
        label: "Manufacturer",
        columnKeyLabel: "manufacturer",
        columnKeyId: "value",
        filterType: "input",
        filterKey: "name",
      },
      {
        label: "Model Number/Version",
        columnKeyLabel: "model_number",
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
        inputType: "single-select",
        options: [
          { label: "Device", value: "Device" },
          { label: "Software", value: "Software" },
          
        ],
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Serial Number/Licence Number",
        placeholder: "Serial Number",
        control_name: "serial_number",
        inputType: "input",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
   
      {
        label: "Asset Type",
        placeholder: "Asset Type",
        control_name: "type",
        inputType: "single-select",
        options: [
        { label: "Laptop", value: "Laptop" },
        { label: "Desktop", value: "Desktop" },
        { label: "Printer", value: "Printer" },
        { label: "Scanner", value: "Scanner" },
        { label: "Monitor", value: "Monitor" },
        { label: "Tab", value: "Tab" },
        { label: "Server", value: "Server" },
        { label: "Firewall", value: "Firewall" },
        { label: "Plotter", value: "Plotter" },
        { label: "Switch", value: "Switch" },
        { label: "iPad", value: "iPad" },
        { label: "KOT Printer", value: "KOT Printer" },
        { label: "POS", value: "POS" },
        { label: "Software", value: "Software" },
        { label: "AP(Access Point)TV", value: "AP(Access Point)TV" },

        ] ,
        validations: [Validators.required],
        field_width: "col-md-3",
      },

      {
        label: "Manufacturer",
        placeholder: "Manufacturer",
        control_name: "manufacturer",
        inputType: "single-select",
        options: [],
         
        validations: [Validators.required],
        field_width: "col-md-2",
      },
      {
        label: "Model Number/Version",
        placeholder: "Model Number",
        control_name: "model_number",
        inputType: "input",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Processor",
        placeholder: "Processer",
        control_name: "processor_printer",
        inputType: "input",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "RAM",
        placeholder: "Ram",
        control_name: "ram",
        inputType: "input",
       
        field_width: "col-md-3",
      },
      {
        label: "Hard Disk",
        placeholder: "Ram",
        control_name: "hard_disk",
        inputType: "input",
       
        field_width: "col-md-3",
      },
      {
        label: "Key Configuration",
        placeholder: "Key Configuration",
        control_name: "configs",
        inputType: "input",
        validations: [Validators.required],
        field_width: "col-md-3",
      },

      {
        label: "Date of Purchase",
        placeholder: "Purchase date",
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
        inputType: "datepicker",
      

        field_width: "col-md-3",
      },

      {
        label: "Residue Value",
        placeholder: "Level",
        control_name: "residue_value",
        inputType: "input",

       
        field_width: "col-md-3",
      },

      {
        label: "Purchase Type",
        placeholder: "Level",
        control_name: "purchase_type",
        inputType: "single-select",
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
        label: "Asset category",
        placeholder: "Level",
        control_name: "asset_category",
        inputType: "single-select",
        options: [
          { label: "Critical asset", value: "Critical asset" },
          { label: "Non-Critical asset", value: "Non-Critical asset" },
        ],
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Insured From",
        placeholder: "Role",
        control_name: "insured_from",
        inputType: "datepicker",
      
        field_width: "col-md-3",
      },
      {
        label: "Insured to",
        placeholder: "Level",
        control_name: "insured_to",
        inputType: "datepicker",
       
        field_width: "col-md-3",
      },  
      {
        label: "Host Name",
        placeholder: "Host Name",
        control_name: "host_name",
        inputType: "input",
       
        field_width: "col-md-3",
      },
      {
        label: "Mac Address",
        placeholder: "Mac Address",
        control_name: "mac_address",
        inputType: "input",
       
        field_width: "col-md-3",
      },
      {
        label: "OS Details",
        placeholder: "Level",
        control_name: "os_details",
        inputType: "single-select",
        options: [
          { label: "Window 11", value: "Window11" },
          {label : "Windows Server 2022" , value : "Windows Server 2022"},
          {label : "Windows Server 2019" , value : "Windows Server 2019"},
          {label : "Windows Server 2016" , value : "Windows Server 2016"},
          {label : "Windows Server 2012 (R2)" , value : "Windows Server 2012 (R2)"},
          {label : "Windows Server 2008 (R2)" , value : "Windows Server 2008 (R2)"},
          {label : "Windows Server 2003 (R2)" , value : "Windows Server 2003 (R2)"},
          {label : "Windows 2000 Server" , value : "Windows 2000 Server"},
          {label : "Windows NT 4.0" , value : "Windows NT 4.0"},
          {label : "Windows NT 3.51" , value : "Windows NT 3.51"},
          {label : "Windows NT 3.5" , value : "Windows NT 3.5"},
          {label : "Windows NT 3.1" , value : "Windows NT 3.1"},
          { label: "Window 10s", value: "Window10s" },
          { label: "Window 10", value: "Window10" },
          { label: "Android Version 13", value: "Android Version 13" },
          { label: "Android Version 12", value: "Android Version 12" },
          { label: "Android Version 11", value: "Android Version 11" },
          { label: "IOS Version 17", value: "IOS Version 17" },
          { label: "IOS Version 16", value: "IOS Version 16" },
          { label: "IOS Version 15", value: "IOS Version 15" },
          { label: "IOS Version 15", value: "IOS Version 15" },
          { label: "IOS Version 15", value: "IOS Version 15" },
          { label: "Linux Mint 21.2", value: "Linux mint 21.2" },
          { label: "Ubuntu", value: "Ubuntu" },
          { label : "Not Applicable" , value : "Not Applicable"}
        ],
        validations: [Validators.required],
        field_width: "col-md-3",
      },
    ]),
    (this.formManufacture = [
      
        {
          label: "Manufacturer",
          placeholder: "Name",
          control_name: "name",
          inputType: "input",
          validations: [Validators.required, Validators.maxLength(100)],
          field_width: "col-md-12",
        }
      
    ]) ,
      (this.formArr2 = [
        {
          label: "Supplier Name",
          placeholder: "Name",
          control_name: "supplier_name",
          inputType: "single-select",
          options: [],
          validations: [Validators.required, Validators.maxLength(100)],
          field_width: "col-md-3",
        },
        {
          label: "Waranty Type",
          placeholder: "Name",
          control_name: "warranty_type",
          inputType: "single-select",

          options: [
            { label: "AMC", value: "Amc" },
            { label: "Manufacturer", value: "Manufacturer" },
            { label: "Supplier", value: "Supplier" },
          ],
           validations: [Validators.required, Validators.maxLength(100)],
          field_width: "col-md-3",
        },
        {
          label: "AMC vendor",
          placeholder: "Name",
          control_name: "amc_vendor",
          inputType: "input",
          hideField: false,
          // validations: [Validators.required, Validators.maxLength(100)],
          field_width: "col-md-3",
        },
        {
          label: "Warranty Expiry date",
          placeholder: "Name",
          control_name: "warranty_expiry_date",
          inputType: "datepicker",

          // validations: [Validators.required, Validators.maxLength(100)],
          field_width: "col-md-3",
        },

        // {
        //   label: "Order ID",
        //   placeholder: "Name",
        //   control_name: "order_id",
        //   inputType: "autocomplete",
        //   options : [] ,
        //   // validations: [Validators.required, Validators.maxLength(100)],
        //   field_width: "col-md-3",
        // }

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
        // {
        //   label: "Status",
        //   placeholder: "Name",
        //   control_name: "status",
        //   inputType: "single-select",
        //   options: [
        //     { label: "In Stock", value: "1" },
        //     { label: "In Use", value: "2" },
        //   ],
        //   validations: [Validators.required, Validators.maxLength(100)],
        //   field_width: "col-md-3",
        // },
        {
          label: "Allocated to",
          placeholder: "Allocated to",
          control_name: "allocated_to",
          inputType: "single-select",
          options: [],
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Employee Id",
          placeholder: "Employee ID",
          control_name: "employee_id",
          inputType: "input",
          field_width: "col-md-3",
        },
        {
          label: "User email Id",
          placeholder: "Email",
          control_name: "employee_email",
          inputType: 'unEditable',
         validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: 'Company',
          placeholder: 'Company',
          control_name: 'company',
          inputType: 'single-select',
          options : [] ,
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
          inputType: "datepicker",
          initial_value:new Date(moment().format('YYYY-MM-DD HH:mm')),
          validations: [Validators.required],
          field_width: "col-md-3",
        },

        {
          label: "Asset Location",
          placeholder: "Level",
          control_name: "asset_location",
          inputType: "single-select",
          options : [] ,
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

       
          field_width: "col-md-3",
        },

        {
          label: "Sub Location",
          placeholder: "Level",
          control_name: "sub_location",
          inputType: "input",
          field_width: "col-md-3",
        },
      ]);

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
      )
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
        inputType: "input",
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
          { label: "Self", value: "Self" },
          { label: "Outsourced", value: "Outsourced" },
        ],

        field_width: "col-md-3",
      },

      
      {
        label: "Allocated Since",
        placeholder: "Role",
        control_name: "allocated_since",
        initial_value:new Date(moment().format('YYYY-MM-DD HH:mm')),
        inputType: "datepicker",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Allocated till",
        placeholder: "Level",
        control_name: "allocated_till",
        initial_value:new Date(moment().format('YYYY-MM-DD HH:mm')),
        inputType: "datepicker",
        validations: [Validators.required],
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
        label: "Asset Name",
        placeholder: "Asset Name",
        control_name: "name",
        inputType: "unEditable",
        validations: [Validators.required],
        field_width: "col-md-3",
      },
      {
        label: "Serial Number/Licence Number",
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
        label: "Model Number/Version",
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
        inputType: "highLight",
       
        field_width: "col-md-3",
      },
      {
        label: "Mac Address",
        placeholder: "Mac Address",
        control_name: "mac_address",
        inputType: "input",
       
        field_width: "col-md-3",
      },
      {
        label: "OS Details",
        placeholder: "Level",
        control_name: "os_details",
        inputType: "single-highLight",
        options: [
          { label: "Window 11", value: "Window11" },
          {label : "Windows Server 2022" , value : "Windows Server 2022"},
          {label : "Windows Server 2019" , value : "Windows Server 2019"},
          {label : "Windows Server 2016" , value : "Windows Server 2016"},
          {label : "Windows Server 2012 (R2)" , value : "Windows Server 2012 (R2)"},
          {label : "Windows Server 2008 (R2)" , value : "Windows Server 2008 (R2)"},
          {label : "Windows Server 2003 (R2)" , value : "Windows Server 2003 (R2)"},
          {label : "Windows 2000 Server" , value : "Windows 2000 Server"},
          {label : "Windows NT 4.0" , value : "Windows NT 4.0"},
          {label : "Windows NT 3.51" , value : "Windows NT 3.51"},
          {label : "Windows NT 3.5" , value : "Windows NT 3.5"},
          {label : "Windows NT 3.1" , value : "Windows NT 3.1"},
          { label: "Window 10s", value: "Window10s" },
          { label: "Window 10", value: "Window10" },
          { label: "Android Version 13", value: "Android Version 13" },
          { label: "Android Version 12", value: "Android Version 12" },
          { label: "Android Version 11", value: "Android Version 11" },
          { label: "IOS Version 17", value: "IOS Version 17" },
          { label: "IOS Version 16", value: "IOS Version 16" },
          { label: "IOS Version 15", value: "IOS Version 15" },
          { label: "IOS Version 15", value: "IOS Version 15" },
          { label: "IOS Version 15", value: "IOS Version 15" },
          { label: "Linux Mint 21.2", value: "Linux mint 21.2" },
          { label: "Ubuntu", value: "Ubuntu" },
          {label : "Not Applicable" , value : "Not Applicable"}
        ],
        validations: [Validators.required],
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
            { label: "Manufacturer", value: "Manufacturer" },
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
          label: "Allocated to",
          placeholder: "Allocated to",
          control_name: "allocated_to",
          inputType: "single-highLight",
          options: [],
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Employee Id",
          placeholder: "Employee ID",
          control_name: "employee_id",
          inputType: "highLight",
        
       
          field_width: "col-md-3",
        },
        {
          label: "User email Id",
          placeholder: "Email",
          control_name: "employee_email",
          inputType: 'highLight',
          
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: 'Company',
          placeholder: 'Company',
          control_name: 'company',
          inputType: 'single-highLight',
          options : [] ,
          validations: [Validators.required],
          field_width: 'col-md-3'
        },

        {
          label: "Deparment",
          placeholder: "Level",
          control_name: "department",
          inputType: "highLight",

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
          inputType: "single-highLight",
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
          inputType: "datehighLight",
          initial_value:new Date(moment().format('YYYY-MM-DD HH:mm')),
          validations: [Validators.required],
          field_width: "col-md-3",
        },
       
        {
          label: "Asset Location",
          placeholder: "Level",
          control_name: "asset_location",
          inputType: "single-highLight",
          options : [ ] ,
          validations: [
            Validators.required,
            Validators.min(1),
           
          ],
          field_width: "col-md-3",
        },

        {
          label: "Main location",
          placeholder: "Level",
          control_name: "main_location",
          inputType: "highLight",

       
          field_width: "col-md-3",
        },

        {
          label: "Sub Location",
          placeholder: "Level",
          control_name: "sub_location",
          inputType: "highLight",

      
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
          label: "Asset Name",
          placeholder: "Asset Name",
          control_name: "name",
          inputType: "single-select",
          options: [
            { label: "Device", value: "Device" },
            { label: "Software", value: "Software" },
            
          ],
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Serial Number/Licence Number",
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
          inputType: "single-select",
          options: [
          { label: "Laptop", value: "Laptop" },
          { label: "Desktop", value: "Desktop" },
          { label: "Printer", value: "Printer" },
          { label: "Scanner", value: "Scanner" },
          { label: "Monitor", value: "Monitor" },
          { label: "Tab", value: "Tab" },
          { label: "Server", value: "Server" },
          { label: "Firewall", value: "Firewall" },
          { label: "Plotter", value: "Plotter" },
          { label: "Switch", value: "Switch" },
          { label: "iPad", value: "iPad" },
          { label: "KOT Printer", value: "KOT Printer" },
          { label: "POS", value: "POS" },
          { label: "Software", value: "Software" },
          { label: "AP(Access Point)TV", value: "AP(Access Point)TV" },
          ] ,
          validations: [Validators.required],
          field_width: "col-md-3",
        },
  
        {
          label: "Manufacturer",
          placeholder: "Manufacturer",
          control_name: "manufacturer",
          inputType: "single-select",
          options: [
            { label: "IBM", value: "IBM" },
            { label: "HP", value: "HP" },
            { label: "DELL", value: "DELL" },
            { label: "Lenovo", value: "Lenovo" },
            { label: "Kodak", value: "Kodak" },
            { label: "HCL", value: "HCL" },
            { label: "Canon", value: "Canon" },
            { label: "DJ", value: "DJ" },
            { label: "SAMSUNG", value: "SAMSUNG" },
            { label: "Microsoft", value: "Microsoft" },
            { label: "EPSON", value: "EPSON" },
            { label: "Assemballed", value: "Assemballed" },
            { label: "Essae", value: "Essae" },
            { label: "Apple", value: "Apple" },
            { label: "ALLIED", value: "ALLIED" },
            { label: "CISCO", value: "CISCO" },
            { label: "D-LINK", value: "D-LINK" },
            { label: "NETGEAR", value: "NETGEAR" },
            { label: "TP-LINK", value: "TP-LINK" },
            { label: "3COM", value: "3COM" },
            { label: "Autodesk", value: "Autodesk" },
            { label: "BELKIN", value: "BELKIN" },
            { label: "CSI America", value: "CSI America" },
            { label: "DIGISOL", value: "DIGISOL" },
            { label: "Fortinet FortiGate", value: "Fortinet FortiGate" },
            { label: "Hanasis", value: "Hanasis" },
            { label: "QNAP", value: "QNAP" },
            { label: "Sonic", value: "Sonic" },
            { label: "Sophos", value: "Sophos" },
            { label: "SURECOM", value: "SURECOM" },
            { label: "TENDA", value: "TENDA" },
            { label: "Trimble", value: "Trimble" },
            { label: "XY-XEL", value: "XY-XEL" },
            { label: "ZYXEL", value: "ZYXEL" },
            { label: "Chaos Enscape", value: "Chaos Enscape" },
            { label: "Midas", value: "Midas" },
            { label: "Rhinoceros", value: "Rhinoceros" },
            { label: "Lumion", value: "Lumion" },
            ] ,
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Model Number/Version",
          placeholder: "Model Number",
          control_name: "model_number",
          inputType: "input",
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Processor",
          placeholder: "Processer",
          control_name: "processor_printer",
          inputType: "input",
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "RAM",
          placeholder: "Ram",
          control_name: "ram",
          inputType: "input",
         
          field_width: "col-md-3",
        },
        {
          label: "Hard Disk",
          placeholder: "Ram",
          control_name: "hard_disk",
          inputType: "input",
         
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
          placeholder: "Purchase date",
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
          inputType: "datepicker",
        
  
          field_width: "col-md-3",
        },
  
        {
          label: "Residue Value",
          placeholder: "Level",
          control_name: "residue_value",
          inputType: "input",
  
         
          field_width: "col-md-3",
        },
  
        {
          label: "Purchase Type",
          placeholder: "Level",
          control_name: "purchase_type",
          inputType: "single-select",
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
          label: "Asset category",
          placeholder: "Level",
          control_name: "asset_category",
          inputType: "single-select",
          options: [
            { label: "Critical asset", value: "Critical asset" },
            { label: "Non-Critical asset", value: "Non-Critical asset" },
          ],
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Insured From",
          placeholder: "Role",
          control_name: "insured_from",
          inputType: "datepicker",
        
          field_width: "col-md-3",
        },
        {
          label: "Insured to",
          placeholder: "Level",
          control_name: "insured_to",
          inputType: "datepicker",
         
          field_width: "col-md-3",
        },  {
          label: "Host Name",
          placeholder: "Host Name",
          control_name: "host_name",
          inputType: "input",
         
          field_width: "col-md-3",
        },
        {
          label: "Mac Address",
          placeholder: "Mac Address",
          control_name: "mac_address",
          inputType: "input",
         
          field_width: "col-md-3",
        },
        {
          label: "OS Details",
          placeholder: "Level",
          control_name: "os_details",
          inputType: "single-select",
          options: [
            {label : "Windows Server 2022" , value : "Windows Server 2022"},
            {label : "Windows Server 2019" , value : "Windows Server 2019"},
            {label : "Windows Server 2016" , value : "Windows Server 2016"},
            {label : "Windows Server 2012 (R2)" , value : "Windows Server 2012 (R2)"},
            {label : "Windows Server 2008 (R2)" , value : "Windows Server 2008 (R2)"},
            {label : "Windows Server 2003 (R2)" , value : "Windows Server 2003 (R2)"},
            {label : "Windows 2000 Server" , value : "Windows 2000 Server"},
            {label : "Windows NT 4.0" , value : "Windows NT 4.0"},
            {label : "Windows NT 3.51" , value : "Windows NT 3.51"},
            {label : "Windows NT 3.5" , value : "Windows NT 3.5"},
            {label : "Windows NT 3.1" , value : "Windows NT 3.1"},
            { label: "Window 11", value: "Window11" },
            { label: "Window 10s", value: "Window10s" },
            { label: "Window 10", value: "Window10" },
            { label: "Android Version 13", value: "Android Version 13" },
            { label: "Android Version 12", value: "Android Version 12" },
            { label: "Android Version 11", value: "Android Version 11" },
            { label: "IOS Version 17", value: "IOS Version 17" },
            { label: "IOS Version 16", value: "IOS Version 16" },
            { label: "IOS Version 15", value: "IOS Version 15" },
            { label: "IOS Version 15", value: "IOS Version 15" },
            { label: "IOS Version 15", value: "IOS Version 15" },
            { label: "Linux Mint 21.2", value: "Linux mint 21.2" },
            { label: "Ubuntu", value: "Ubuntu" },
            {label : "Not Applicable" , value : "Not Applicable"}
          ],
          validations: [Validators.required],
          field_width: "col-md-3",
        },

      ]),
        (this.formArr11 = [
          {
            label: "Supplier Name",
            placeholder: "Name",
            control_name: "supplier_name",
            inputType: "single-select",
            options: [],
            validations: [Validators.required, Validators.maxLength(100)],
            field_width: "col-md-3",
          },
          {
            label: "Waranty Type",
            placeholder: "Name",
            control_name: "warranty_type",
            inputType: "single-select",
  
            options: [
              { label: "AMC", value: "AMC" },
              { label: "Manufacturer", value: "Manufacturer" },
            ],
             validations: [Validators.required, Validators.maxLength(100)],
            field_width: "col-md-3",
          },
          {
            label: "AMC vendor",
            placeholder: "Name",
            control_name: "amc_vendor",
            inputType: "input",
            hideField: false,
            // validations: [Validators.required, Validators.maxLength(100)],
            field_width: "col-md-3",
          },
          {
            label: "Warranty Expiry date",
            placeholder: "Name",
            control_name: "warranty_expiry_date",
            inputType: "datepicker",
  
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
        (this.formArr12 = [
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
            placeholder: "Allocated to",
            control_name: "allocated_to",
            inputType: "single-select",
            options: [],
            validations: [Validators.required],
            field_width: "col-md-3",
          },
          {
            label: "Employee Id",
            placeholder: "Employee ID",
            control_name: "employee_id",
            inputType: "input",
          
         
            field_width: "col-md-3",
          },
          {
            label: "User email Id",
            placeholder: "Email",
            control_name: "employee_email",
            inputType: 'input',
            
            validations: [Validators.required],
            field_width: "col-md-3",
          },
          {
            label: 'Company',
            placeholder: 'Company',
            control_name: 'company',
            inputType: 'single-select',
            options : [] ,
            validations: [Validators.required],
            field_width: 'col-md-3'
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
            inputType: "datepicker",
            initial_value:new Date(moment().format('YYYY-MM-DD HH:mm')),
            validations: [Validators.required],
            field_width: "col-md-3",
          },
          
         
          {
            label: "Asset Location",
            placeholder: "Level",
            control_name: "asset_location",
            inputType: "single-select",
            options : [ ] ,
            validations: [
              Validators.required,
              Validators.min(1),
             
            ],
            field_width: "col-md-3",
          },
  
          {
            label: "Main location",
            placeholder: "Level",
            control_name: "main_location",
            inputType: "input",
  
         
            field_width: "col-md-3",
          },
  
          {
            label: "Sub Location",
            placeholder: "Level",
            control_name: "sub_location",
            inputType: "input",
  
        
            field_width: "col-md-3",
          },
        ]);
        (this.formArr13 = [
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
            inputType: "single-highLight",
            options: [
              { label: "Device", value: "Device" },
              { label: "Software", value: "Software" },
              
            ],
            validations: [Validators.required],
            field_width: "col-md-3",
          },
          {
            label: "Serial Number/Licence Number",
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
            options: [
            { label: "Laptop", value: "Laptop" },
            { label: "Desktop", value: "Desktop" },
            { label: "Printer", value: "Printer" },
            { label: "Scanner", value: "Scanner" },
            { label: "Monitor", value: "Monitor" },
            { label: "Tab", value: "Tab" },
            { label: "Server", value: "Server" },
            { label: "Firewall", value: "Firewall" },
            { label: "Plotter", value: "Plotter" },
            { label: "Switch", value: "Switch" },
            { label: "KOT Printer", value: "KOT Printer" },
            { label: "iPad", value: "iPad" },
            { label: "POS", value: "POS" },
            { label: "Software", value: "Software" },
            { label: "AP(Access Point)TV", value: "AP(Access Point)TV" },
            ] ,
            validations: [Validators.required],
            field_width: "col-md-3",
          },
    
          {
            label: "Manufacturer",
            placeholder: "Manufacturer",
            control_name: "manufacturer",
            inputType: "unEditable",
            options: [
              { label: "IBM", value: "IBM" },
              { label: "HP", value: "HP" },
              { label: "DELL", value: "DELL" },
              { label: "Lenovo", value: "Lenovo" },
              { label: "Kodak", value: "Kodak" },
              { label: "HCL", value: "HCL" },
              { label: "Canon", value: "Canon" },
              { label: "DJ", value: "DJ" },
              { label: "SAMSUNG", value: "SAMSUNG" },
              { label: "Microsoft", value: "Microsoft" },
              { label: "EPSON", value: "EPSON" },
              { label: "Assemballed", value: "Assemballed" },
              { label: "Essae", value: "Essae" },
              { label: "Apple", value: "Apple" },
              { label: "ALLIED", value: "ALLIED" },
              { label: "CISCO", value: "CISCO" },
              { label: "D-LINK", value: "D-LINK" },
              { label: "NETGEAR", value: "NETGEAR" },
              { label: "TP-LINK", value: "TP-LINK" },
              { label: "3COM", value: "3COM" },
              { label: "Autodesk", value: "Autodesk" },
              { label: "BELKIN", value: "BELKIN" },
              { label: "CSI America", value: "CSI America" },
              { label: "DIGISOL", value: "DIGISOL" },
              { label: "Fortinet FortiGate", value: "Fortinet FortiGate" },
              { label: "Hanasis", value: "Hanasis" },
              { label: "QNAP", value: "QNAP" },
              { label: "Sonic", value: "Sonic" },
              { label: "Sophos", value: "Sophos" },
              { label: "SURECOM", value: "SURECOM" },
              { label: "TENDA", value: "TENDA" },
              { label: "Trimble", value: "Trimble" },
              { label: "XY-XEL", value: "XY-XEL" },
              { label: "ZYXEL", value: "ZYXEL" },
              { label: "Chaos Enscape", value: "Chaos Enscape" },
              { label: "Midas", value: "Midas" },
              { label: "Rhinoceros", value: "Rhinoceros" },
              { label: "Lumion", value: "Lumion" },
              ] ,
            validations: [Validators.required],
            field_width: "col-md-3",
          },
          {
            label: "Model Number/Version",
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
            inputType: "highLight",
           
            field_width: "col-md-3",
          },
          {
            label: "Hard Disk",
            placeholder: "Ram",
            control_name: "hard_disk",
            inputType: "highLight",
           
            field_width: "col-md-3",
          },
          {
            label: "Key Confuguration",
            placeholder: "Key Configuration",
            control_name: "configs",
            inputType: "highLight",
            validations: [Validators.required],
            field_width: "col-md-3",
          },
    
          {
            label: "Date of Purchase",
            placeholder: "Purchase date",
            control_name: "purchase_date",
            inputType: "datehighLight",
            validations: [Validators.required],
            field_width: "col-md-3",
          },
    
          {
            label: "Working Status",
            placeholder: "Level",
            control_name: "working_status",
            inputType: "single-highLight",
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
            inputType: "datehighLight",
          
    
            field_width: "col-md-3",
          },
    
          {
            label: "Residue Value",
            placeholder: "Level",
            control_name: "residue_value",
            inputType: "highLight",
    
           
            field_width: "col-md-3",
          },
    
          {
            label: "Purchase Type",
            placeholder: "Level",
            control_name: "purchase_type",
            inputType: "single-highLight",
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
            label: "Asset category",
            placeholder: "Level",
            control_name: "asset_category",
            inputType: "single-highLight",
            options: [
              { label: "Critical asset", value: "Critical asset" },
              { label: "Non-Critical asset", value: "Non-Critical asset" },
            ],
            validations: [Validators.required],
            field_width: "col-md-3",
          },
          {
            label: "Insured From",
            placeholder: "Role",
            control_name: "insured_from",
            inputType: "datehighLight",
          
            field_width: "col-md-3",
          },
          {
            label: "Insured to",
            placeholder: "Level",
            control_name: "insured_to",
            inputType: "datehighLight",
           
            field_width: "col-md-3",
          },
          {
            label: "Host Name",
            placeholder: "Host Name",
            control_name: "host_name",
            inputType: "highLight",
           
            field_width: "col-md-3",
          },
          {
            label: "Mac Address",
            placeholder: "Mac Address",
            control_name: "mac_address",
            inputType: "highLight",
           
            field_width: "col-md-3",
          },
          {
            label: "OS Details",
            placeholder: "Level",
            control_name: "os_details",
            inputType: "single-highLight",
            options: [
              {label : "Windows Server 2022" , value : "Windows Server 2022"},
              {label : "Windows Server 2019" , value : "Windows Server 2019"},
              {label : "Windows Server 2016" , value : "Windows Server 2016"},
              {label : "Windows Server 2012 (R2)" , value : "Windows Server 2012 (R2)"},
              {label : "Windows Server 2008 (R2)" , value : "Windows Server 2008 (R2)"},
              {label : "Windows Server 2003 (R2)" , value : "Windows Server 2003 (R2)"},
              {label : "Windows 2000 Server" , value : "Windows 2000 Server"},
              {label : "Windows NT 4.0" , value : "Windows NT 4.0"},
              {label : "Windows NT 3.51" , value : "Windows NT 3.51"},
              {label : "Windows NT 3.5" , value : "Windows NT 3.5"},
              {label : "Windows NT 3.1" , value : "Windows NT 3.1"},
              { label: "Window 11", value: "Window11" },
              { label: "Window 10s", value: "Window10s" },
              { label: "Window 10", value: "Window10" },
              { label: "Android Version 13", value: "Android Version 13" },
              { label: "Android Version 12", value: "Android Version 12" },
              { label: "Android Version 11", value: "Android Version 11" },
              { label: "IOS Version 17", value: "IOS Version 17" },
              { label: "IOS Version 16", value: "IOS Version 16" },
              { label: "IOS Version 15", value: "IOS Version 15" },
              { label: "IOS Version 15", value: "IOS Version 15" },
              { label: "IOS Version 15", value: "IOS Version 15" },
              { label: "Linux Mint 21.2", value: "Linux mint 21.2" },
              { label: "Ubuntu", value: "Ubuntu" },
              { label: "Not Applicable", value: "Not Applicable" },
            ],
            validations: [Validators.required],
            field_width: "col-md-3",
          },
        ]),
          (this.formArr14 = [
            {
              label: "Supplier Name",
              placeholder: "Name",
              control_name: "supplier_name",
              inputType: "single-highLight",
              options: [],
              validations: [Validators.required, Validators.maxLength(100)],
              field_width: "col-md-3",
            },
            {
              label: "Waranty Type",
              placeholder: "Name",
              control_name: "warranty_type",
              inputType: "single-highLight",
    
              options: [
                { label: "AMC", value: "AMC" },
                { label: "Manufacturer", value: "Manufacturer" },
                { label: "Supplier", value: "Supplier" },
              ],
               validations: [Validators.required, Validators.maxLength(100)],
              field_width: "col-md-3",
            },
            {
              label: "AMC vendor",
              placeholder: "Name",
              control_name: "amc_vendor",
              inputType: "highLight",
              hideField: false,
              // validations: [Validators.required, Validators.maxLength(100)],
              field_width: "col-md-3",
            },
            {
              label: "Warranty Expiry date",
              placeholder: "Name",
              control_name: "warranty_expiry_date",
              inputType: "datehighLight",
    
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
            }
          ]),
          (this.formArr15 = [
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
              placeholder: "Allocated to",
              control_name: "allocated_to",
              inputType: "unEditable",
              options: [],
              validations: [Validators.required],
              field_width: "col-md-3",
            },
            {
              label: "Employee Id",
              placeholder: "Employee ID",
              control_name: "employee_id",
              inputType: "unEditable",
            
           
              field_width: "col-md-3",
            },
            {
              label: "User email Id",
              placeholder: "Email",
              control_name: "employee_email",
              inputType: 'unEditable',
              
              validations: [Validators.required],
              field_width: "col-md-3",
            },
            {
              label: 'Company',
              placeholder: 'Company',
              control_name: 'company',
              inputType: 'single-highLight',
              options : [] ,
              validations: [Validators.required],
              field_width: 'col-md-3'
            },
    
            {
              label: "Department",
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
              inputType: "single-highLight",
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
              inputType: "datehighLight",
              initial_value:new Date(moment().format('YYYY-MM-DD hh:mm')),
              validations: [Validators.required],
              field_width: "col-md-3",
            },
            
           
            {
              label: "Asset Location",
              placeholder: "Level",
              control_name: "asset_location",
              inputType: "single-highLight",
              options : [ ] ,
              validations: [
                Validators.required,
                Validators.min(1),
               
              ],
              field_width: "col-md-3",
            },
    
            {
              label: "Main location",
              placeholder: "Level",
              control_name: "main_location",
              inputType: "highLight",
    
           
              field_width: "col-md-3",
            },
    
            {
              label: "Sub Location",
              placeholder: "Level",
              control_name: "sub_location",
              inputType: "highLight",
    
          
              field_width: "col-md-3",
            },
          ]);
      (this.formArr7 = [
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
          label: "Serial Number/Licence Number",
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
          label: "Model Number/Version",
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
          inputType: "highLight",
         
          field_width: "col-md-3",
        },
        {
          label: "Mac Address",
          placeholder: "Mac Address",
          control_name: "mac_address",
          inputType: "input",
         
          field_width: "col-md-3",
        },
        {
          label: "OS Details",
          placeholder: "Level",
          control_name: "os_details",
          inputType: "single-highLight",
          options: [
            {label : "Windows Server 2022" , value : "Windows Server 2022"},
            {label : "Windows Server 2019" , value : "Windows Server 2019"},
            {label : "Windows Server 2016" , value : "Windows Server 2016"},
            {label : "Windows Server 2012 (R2)" , value : "Windows Server 2012 (R2)"},
            {label : "Windows Server 2008 (R2)" , value : "Windows Server 2008 (R2)"},
            {label : "Windows Server 2003 (R2)" , value : "Windows Server 2003 (R2)"},
            {label : "Windows 2000 Server" , value : "Windows 2000 Server"},
            {label : "Windows NT 4.0" , value : "Windows NT 4.0"},
            {label : "Windows NT 3.51" , value : "Windows NT 3.51"},
            {label : "Windows NT 3.5" , value : "Windows NT 3.5"},
            {label : "Windows NT 3.1" , value : "Windows NT 3.1"},
            { label: "Window 11", value: "Window11" },
            { label: "Window 10s", value: "Window10s" },
            { label: "Window 10", value: "Window10" },
            { label: "Android Version 13", value: "Android Version 13" },
            { label: "Android Version 12", value: "Android Version 12" },
            { label: "Android Version 11", value: "Android Version 11" },
            { label: "IOS Version 17", value: "IOS Version 17" },
            { label: "IOS Version 16", value: "IOS Version 16" },
            { label: "IOS Version 15", value: "IOS Version 15" },
            { label: "IOS Version 15", value: "IOS Version 15" },
            { label: "IOS Version 15", value: "IOS Version 15" },
            { label: "Linux Mint 21.2", value: "Linux mint 21.2" },
            { label: "Ubuntu", value: "Ubuntu" },
            {label : "Not Applicable" , value : "Not Applicable"}
          ],
          validations: [Validators.required],
          field_width: "col-md-3",
        },
      ]),
      (this.formArr8 = [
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
            { label: "Manufacturer", value: "Manufacturer" },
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
        }
      ]),
      (this.formArr9 = [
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
          label: 'Company',
          placeholder: 'Company',
          control_name: 'company_name',
          inputType: 'unEditable',
          
          validations: [Validators.required],
          field_width: 'col-md-3'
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
          initial_value:new Date(moment().format('YYYY-MM-DD HH:mm')),
          inputType: "unEditable",
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Allocated till",
          placeholder: "Level",
          control_name: "allocated_till",
          inputType: "datepicker",
          initial_value:new Date(moment().format('YYYY-MM-DD HH:mm')),
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        {
          label: "Asset Location",
          placeholder: "Level",
          control_name: "asset_location",
          inputType: "single-highLight",
          options : [] ,
          validations: [
            Validators.required,
            Validators.min(1),
            
          ],
          field_width: "col-md-3",
        },
  
        {
          label: "Main location",
          placeholder: "Level",
          control_name: "main_location",
          inputType: "highLight",
  
       
          field_width: "col-md-3",
        },
  
        {
          label: "Sub Location",
          placeholder: "Level",
          control_name: "sub_location",
          inputType: "highLight",
  
      
          field_width: "col-md-3",
        },
        {
          label: "Asset Status",
          placeholder: "Level",
          control_name: "asset_status",
          inputType: "single-select",
          options: [
            { label: "De-allocate", value: "De-allocate" },
            { label: "Theft", value: "Theft" },
            { label: "Sold to Employee", value: "Sold to Employee" },
            { label: "E-Scrap", value: "E-Scrap" },
          ],
          validations: [Validators.required],
          field_width: "col-md-3",
        },
        // Conditional fields for Theft
       
      ]),
       (this.theftForm =    [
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
       (this.sodForm = [ // Conditional fields for Sold to Employee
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
        (this.escrapForm = [ // Conditional fields for E-Scrap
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
      (this.formArr16 = [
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
          label: "Serial Number/Licence Number",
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
          label: "Model Number/Version",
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
          inputType: "highLight",
         
          field_width: "col-md-3",
        },
        {
          label: "Mac Address",
          placeholder: "Mac Address",
          control_name: "mac_address",
          inputType: "input",
         
          field_width: "col-md-3",
        },
        {
          label: "OS Details",
          placeholder: "Level",
          control_name: "os_details",
          inputType: "single-highLight",
          options: [
            {label : "Windows Server 2022" , value : "Windows Server 2022"},
            {label : "Windows Server 2019" , value : "Windows Server 2019"},
            {label : "Windows Server 2016" , value : "Windows Server 2016"},
            {label : "Windows Server 2012 (R2)" , value : "Windows Server 2012 (R2)"},
            {label : "Windows Server 2008 (R2)" , value : "Windows Server 2008 (R2)"},
            {label : "Windows Server 2003 (R2)" , value : "Windows Server 2003 (R2)"},
            {label : "Windows 2000 Server" , value : "Windows 2000 Server"},
            {label : "Windows NT 4.0" , value : "Windows NT 4.0"},
            {label : "Windows NT 3.51" , value : "Windows NT 3.51"},
            {label : "Windows NT 3.5" , value : "Windows NT 3.5"},
            {label : "Windows NT 3.1" , value : "Windows NT 3.1"},
            { label: "Window 11", value: "Window11" },
            { label: "Window 10s", value: "Window10s" },
            { label: "Window 10", value: "Window10" },
            { label: "Android Version 13", value: "Android Version 13" },
            { label: "Android Version 12", value: "Android Version 12" },
            { label: "Android Version 11", value: "Android Version 11" },
            { label: "IOS Version 17", value: "IOS Version 17" },
            { label: "IOS Version 16", value: "IOS Version 16" },
            { label: "IOS Version 15", value: "IOS Version 15" },
            { label: "IOS Version 15", value: "IOS Version 15" },
            { label: "IOS Version 15", value: "IOS Version 15" },
            { label: "Linux Mint 21.2", value: "Linux mint 21.2" },
            { label: "Ubuntu", value: "Ubuntu" },
            {label : "Not Applicable" , value : "Not Applicable"}
          ],
          validations: [Validators.required],
          field_width: "col-md-3",
        },
      ]),
        (this.formArr17 = [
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
              { label: "Manufacturer", value: "Manufacturer" },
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
          }
        ]),
        (this.formArr18 = [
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
            placeholder: "Allocated to",
            control_name: "allocated_to",
            inputType: "single-highLight",
            options: [],
            validations: [Validators.required],
            field_width: "col-md-3",
          },
          {
            label: "Employee Id",
            placeholder: "Employee ID",
            control_name: "employee_id",
            inputType: "highLight",
          
         
            field_width: "col-md-3",
          },
          {
            label: "User email Id",
            placeholder: "Email",
            control_name: "employee_email",
            inputType: 'highLight',
            
            validations: [Validators.required],
            field_width: "col-md-3",
          },
          {
            label: 'Company',
            placeholder: 'Company',
            control_name: 'company',
            inputType: 'single-highLight',
            options : [] ,
            validations: [Validators.required],
            field_width: 'col-md-3'
          },
  
          {
            label: "Deparment",
            placeholder: "Level",
            control_name: "department",
            inputType: "highLight",
  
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
            inputType: "single-highLight",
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
            inputType: "datehighLight",
            initial_value:new Date(moment().format('YYYY-MM-DD hh:mm')),
            validations: [Validators.required],
            field_width: "col-md-3",
          },
         
          {
            label: "Asset Location",
            placeholder: "Level",
            control_name: "asset_location",
            inputType: "single-highLight",
            options : [ ] ,
            validations: [
              Validators.required,
              Validators.min(1),
             
            ],
            field_width: "col-md-3",
          },
  
          {
            label: "Main location",
            placeholder: "Level",
            control_name: "main_location",
            inputType: "highLight",
  
         
            field_width: "col-md-3",
          },
  
          {
            label: "Sub Location",
            placeholder: "Level",
            control_name: "sub_location",
            inputType: "highLight",
  
        
            field_width: "col-md-3",
          },
        ]);
  }

  
   
  




  getTableData1(event) {
    return new Promise((resolve, reject) => {
      this.globalService.getRequestWithParams("asset", { type: 'inventory' }).subscribe(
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
                item.created_at && moment(item.created_at).format("YYYY-MM-DD hh:mm");
              // item.raised_date =item.raised_date && moment(item.raised_date).format("YYYY-MM-DD hh:mm");
              // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY hh:mm HH:mm:ss");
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
              item["working_status"] = item.working_status;
              item["warranty_type"] = item.warranty_type;
              item["purchase_type"] = item.purchase_type;
              item["status"] = item.type == 1 ? "In Stock" : "In Use";
              item["type"] = item.type == 1 ? "Self" : "Outsourced";
              this.getMasterDropdown('company').then(data => {
                data = _.filter(data, item => {
                  return item.status == 1
                });
                this.companyOptions = data;
                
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

  onFileChange(event) {
    this.fileToUpload = event.target.files[0];
  }

  importData() {
    if (this.fileToUpload) {
      const reader: FileReader = new FileReader();
      reader.readAsBinaryString(this.fileToUpload);
      reader.onload = (e: any) => {
        /* read workbook */
        const bstr: string = e.target.result;
        const workbook: XLSX.WorkBook = XLSX.read(bstr, { type: 'binary' });

        /* grab first sheet */
        const worksheetName: string = workbook.SheetNames[0];
        const worksheet: XLSX.WorkSheet = workbook.Sheets[worksheetName];

        /* console log data */
        const data: any[] = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

        if (data) {
          _.each(data, item => {
            var tempitem = {
              asset_id: item[0]?.trim(),
              asset_type: item[1]?.trim(),
              asset_name: item[2]?.trim(),
              manufacturer: item[3]?.trim(),
              model_number: item[4],
              serial_number: item[5]?.trim(),
              processer: item[6]?.trim(),
              ram: item[7]?.trim(),
              key_config: item[8]?.trim(),
              purchase_date: item[9]?.trim(),
              working_status: item[11]?.trim(),
              eol_date: item[12]?.trim(),
              residue_value: item[13]?.trim(),
              purchase_type: item[14]?.trim(),
              asset_category: item[15]?.trim(),
              insured_from: item[16]?.trim(),
              insured_to: item[17]?.trim(),
              supplier_name: item[18]?.trim(),
              warranty_type: item[19]?.trim(),
              amc_vendor: item[20]?.trim(),
              amc_expiry_date: item[21]?.trim(),
              orderid: item[22]?.trim(),
              allocated_to: item[23]?.trim(),
              employee_id: item[24]?.trim(),
              email: item[25]?.trim(),
              company: item[26]?.trim(),
              department: item[27]?.trim(),
              allocation_type: item[28]?.trim(),
              outsourced_resource: item[29]?.trim(),
              allocated_since: item[30]?.trim(),
              allocated_till: item[31]?.trim(),
              asset_location: item[32]?.trim(),
              main_location: item[33]?.trim(),
              sub_location: item[34]?.trim(),
      
              
            }


         
          });
         
        }
      
      };
    }
  }
  getTableData(event) {
    return new Promise((resolve, reject) => {
      this.globalService.getRequestWithParams("asset" , { type : 'approve_allocation'}).subscribe(
        (response: any) => {
       
          if (
            response &&
            response.sc == 1 &&
            response.result 
          
          ) {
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
                moment(item.eol_date).format("YYYY-MM-DD hh:mm");
              // item.raised_date =item.raised_date && moment(item.raised_date).format("YYYY-MM-DD hh:mm");
              // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY hh:mm HH:mm:ss");
              // item.total_amount=item.total_amount && this.indCur.transform(item.total_amount);
              item.approvar_level_id == 7 ||
              item.approvar_level_id == 8 ||
              item.approvar_level_id == 9
                ? (item.isColorYellow = 1)
                : (item.isColorBlocked = 0);
              item.actionOptions = [
                {
                  icon: "fa fa-plus-circle",
                  label: "Edit Asset",
                  color: "rgb(121, 172,228)",
                },
               
              ];

              item.actionOptions= item.show_remark ==1? [ { icon: "fa fa-plus-circle", label: "Edit Asset", color: "rgb(121, 172, 228)"  },{ icon: 'fa-address-book far', label: 'Comment' ,color:'#72b5b7'}] : [{ icon: "fa fa-plus-circle", label: "Edit Asset", color: "rgb(121, 172, 228)"  } ]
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
        this.serialData =   response.result[0].serial_number 
          }
        },
        (error: any) => {
          reject();
        }
      );
    });
  }
  downloadTemplate() {
    const headers = ['Serial Number/Licence Number', 'Asset Type', 'Asset Name', 'Manufacturer', 'Model Number/Version', 'Processor/Printer', 'RAM', 'Hard Disk' , 'Key Configuration', 'Date of Purchase', 'Working Status', 'End of Life Date', 'Residue Value', 'Purchase Type','Asset Category', 'Insured By', 'Insured From', 'Insured To','Host Name' ,'Mac Address', 'OS Details','Supplier Name', 'Warranty Type', 'AMC Vendor',  'Warranty Expiry date', 'Order ID', 'Allocated to', 'Employee id', 'User email id', 'Company', 'Department', 'Allocation Type', 'Outsourced Resource', 'Allocated Since', 'Asset Location', 'Main Location', 'Sub Location'];
    const data = [[]];
    const worksheetName = 'Sheet1';
    const fileName = 'template.xlsx';

    const worksheet = XLSX.utils.aoa_to_sheet([headers, ...data]);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, worksheetName);
    const file = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    saveAs(new Blob([file]), fileName);
  }



 
  getTableData2(event) {
    return new Promise((resolve, reject) => {
      return
      this.globalService.getRequestWithParams("asset", { type: 'approve_deallocation' }).subscribe(
        (response: any) => {
       
          if (
            response &&
            response.sc == 1 &&
            response.result &&
            response.result.length
          ) {
            _.each(response.result, (item) => {
              item["typename"] = item.type == 1 ? "Standard" : "Non-Standard";


              item["working_status"] = item.working_status ;
              item["warranty_type"] = item.type == 1 ? "AMC" : "Manufacture";
              item["purchase_type"] = item.purchase_type;
              item["status"] = item.type == 1 ? "In Stock" : "In Use";
              item["type"] = item.type == 1 ? "Self" : "Outsourced";
              item.header_id = item.id;
              item.created_at =
                item.created_at && moment(item.created_at).format("YYYY-MM-DD hh:mm");
              // item.raised_date =item.raised_date && moment(item.raised_date).format("YYYY-MM-DD hh:mm");
              // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY hh:mm HH:mm:ss");
              // item.total_amount=item.total_amount && this.indCur.transform(item.total_amount);
              item.approvar_level_id == 7 ||
                item.approvar_level_id == 8 ||
                item.approvar_level_id == 9
                ? (item.isColorYellow = 1)
                : (item.isColorBlocked = 0);

              item.actionOptions = [{ icon: 'far fa-eye', label: 'Deallocate', color: 'rgb(121, 172, 228)' }];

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


  
  // getTableDataOrder() {
  //   const input = document.getElementById('search') as HTMLInputElement;
  // const value = input.value.trim();
   
  
  //   this.apihitting = true;
  //   const serialNumber = this.selectedSuggestion;
  //   if (value) {
  //     let obj = value
  //   }
    
  //    let obj = serialNumber
   
  //   this.globalService.getRequestWithParams("asset/" +  obj).subscribe(
  //       (response: any) => {
       
        
  //      if (response.result != null ) {
  //       this.showSearchData = true ;
  //       this.allocationHistoryBtn = true ;
  //       response.result.allocated_to = response.result.allocated_to.split('(')[0].trim();
  //       response.result.purchase_date =response.result.purchase_date && moment(response.result.purchase_date).format("YYYY-MM-DD hh:mm");
  //       response.result.eol_date =response.result.eol_date && moment(response.result.eol_date  ).format("YYYY-MM-DD hh:mm");
  //       response.result.insured_from =response.result.insured_from && moment(response.result.insured_from).format("YYYY-MM-DD hh:mm");
  //       response.result.insured_to =response.result.insured_to && moment(response.result.insured_to).format("YYYY-MM-DD hh:mm");
  //       response.result.warranty_expiry_date =response.result.warranty_expiry_date  && moment(response.result.warranty_expiry_date ).format("YYYY-MM-DD hh:mm");
  //       response.result.allocated_since  =response.result.allocated_since  && moment(response.result.allocated_since   ).format("YYYY-MM-DD hh:mm");
  //       response.result.allocated_till  =response.result.allocated_till  && moment(response.result.allocated_till   ).format("YYYY-MM-DD hh:mm");
  //        // item.raised_date =item.raised_date && moment(item.raised_date).format("YYYY-MM-DD hh:mm");
  //        // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY hh:mm HH:mm:ss");
  //        // item["delivery_status"]=item.delivery_status==0?"Pending" : item.delivery_status==1 ? "Partial Delivered" : item.delivery_status==2 ? "Delivered" : "";
  //       // if ( response.result.allocated_till != null ) {
  //       //   response.result.allocated_till = response.result.allocated_till
  //       // }
  //       // else {
  //       //   response.result.allocated_till = 'N/A'
  //       // }
 
  //       this.getMasterDropdown('company').then(data => {
  //         data = _.filter(data, item => {
  //           return item.status == 1
  //         });
  //         this.companyOptions = data;
       
  //         // let indexCompany = _.findIndex(this.formArrAllocation, { control_name: 'company' });
  //         // this.formArrAllocation[indexCompany]['options'] = data
  //       })
  //       let companyName = this.companyOptions.find(company => company.id === response.result.company);
        
  //      this.apihitting = false;
     
  //     //  this.showData = true
  //      const newObj = Object.setPrototypeOf(response.result, null);
      
       
     
  //      this.serialData =   response.result.serial_number 
  //       this.viewData = response.result
       
  //         this.searchData = response.result ;
  //       ; 
  //       const badStatus = ['e_scrap', 'theft', 'sold_to_employee'];

  //       // 1) Scrap / Theft / Sold → Only Message
  //       if (badStatus.includes(response.result.asset_status)) {
  //         this.showBtn = false;
  //         this.deallocated = false;
  //         this.showMessage = false;
  //         this.showStatus = true;
  //       }
        
  //       // 2) IT Helpdesk + Approved → Show Button
  //       else if (
  //         !badStatus.includes(response.result.asset_status) &&
  //         response.result.employee_email === 'ithelpdesk@dlf.in' &&
  //         response.result.allocation_approved_at != null
  //       ) {
  //         this.showBtn = true;
  //         this.deallocated = false;
  //         this.showMessage = false;
  //         this.showStatus = false;
  //       }
        
  //       // 3) Not IT Helpdesk + No allocated_till + Approved → Deallocate Btn
  //       else if (
  //         !badStatus.includes(response.result.asset_status) &&
  //         response.result.employee_email !== 'ithelpdesk@dlf.in' &&
  //         response.result.allocated_till == null &&
  //         response.result.allocation_approved_at != null
  //       ) {
  //         this.showBtn = false;
  //         this.deallocated = true;
  //         this.showMessage = false;
  //         this.showStatus = false;
  //       }
        
  //       // 4) Pending Approval OR Already Deallocated → Only Message
  //       else if (
  //         !badStatus.includes(response.result.asset_status) &&
  //         (
  //           response.result.allocation_approved_at == null ||
  //           response.result.allocated_till != null
  //         )
  //       ) {
  //         this.showBtn = false;
  //         this.deallocated = false;
  //         this.showMessage = true;
  //         this.showStatus = false;
  //       }
        
       
      
  //         this.searchData['company'] = companyName.name;
        
         
   
          
     
      
        
  //      }
      
        
         
  //       },
  //       (error: any) => {
  //         this.searchData = [];
  //         this.allocationHistoryBtn = false;
  //         this.apihitting = false
  //         this.showSearchData = false ;
  //         this.showData = false;
  //         this.showBtn = false
  //         this.deallocated = false
  //         // this.toaster.showToaster('success','Password Updated Successfully');
  //       }
  //     )
    
  // }

   
  getTableDataOrder() {
    const input = document.getElementById('search') as HTMLInputElement;
    const value = input ? input.value.trim() : '';
   
    this.apihitting = true;
    // Prioritize the actual input value (what user typed), then model value, then selected suggestion
    const serialNumber = (value || this.serialNumberSearch || this.selectedSuggestion || '').trim();
    
    if (!serialNumber) {
      this.apihitting = false;
      return;
    }
    
    let obj = serialNumber;
   
    this.globalService.getRequestWithParams("asset/" +  obj).subscribe(
        (response: any) => {
       
        
       if (response.result != null ) {
        this.showSearchData = true ;
        this.allocationHistoryBtn = true ;
        response.result.allocated_to = response.result.allocated_to.split('(')[0].trim();
        response.result.purchase_date =response.result.purchase_date && moment(response.result.purchase_date).format("YYYY-MM-DD hh:mm");
        response.result.eol_date =response.result.eol_date && moment(response.result.eol_date  ).format("YYYY-MM-DD hh:mm");
        response.result.insured_from =response.result.insured_from && moment(response.result.insured_from).format("YYYY-MM-DD hh:mm");
        response.result.insured_to =response.result.insured_to && moment(response.result.insured_to).format("YYYY-MM-DD hh:mm");
        response.result.warranty_expiry_date =response.result.warranty_expiry_date  && moment(response.result.warranty_expiry_date ).format("YYYY-MM-DD hh:mm");
        response.result.allocated_since  =response.result.allocated_since  && moment(response.result.allocated_since   ).format("YYYY-MM-DD hh:mm");
        response.result.allocated_till  =response.result.allocated_till  && moment(response.result.allocated_till   ).format("YYYY-MM-DD hh:mm");
         // item.raised_date =item.raised_date && moment(item.raised_date).format("YYYY-MM-DD hh:mm");
         // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY hh:mm HH:mm:ss");
         // item["delivery_status"]=item.delivery_status==0?"Pending" : item.delivery_status==1 ? "Partial Delivered" : item.delivery_status==2 ? "Delivered" : "";
        // if ( response.result.allocated_till != null ) {
        //   response.result.allocated_till = response.result.allocated_till
        // }
        // else {
        //   response.result.allocated_till = 'N/A'
        // }
 
        this.getMasterDropdown('company').then(data => {
          data = _.filter(data, item => {
            return item.status == 1
          });
          this.companyOptions = data;
       
          // let indexCompany = _.findIndex(this.formArrAllocation, { control_name: 'company' });
          // this.formArrAllocation[indexCompany]['options'] = data
        })
        let companyName = this.companyOptions.find(company => company.id === response.result.company);
        
       this.apihitting = false;
     
      //  this.showData = true
       const newObj = Object.setPrototypeOf(response.result, null);
       if (response.result.employee_email == 'ithelpdesk@dlf.in' && response.result.allocation_approved_at != null) {
         this.showBtn = true ;
         this.deallocated = false ;
         this.showMessage = false ;
       }
       else if (response.result.employee_email != 'ithelpdesk@dlf.in' && response.result.allocated_till ==  null && response.result.allocation_approved_at != null  ){
         this.showBtn = false ;
         this.deallocated = true ; 
         this.showMessage = false ;
       }
       else if (response.result.allocation_approved_at == null || response.result.allocated_till != null) {
          this.showBtn = false;
          this.deallocated = false
          this.showMessage = true ;
       }
       
     
       this.serialData =   response.result.serial_number 
        this.viewData = response.result
       
          this.searchData = response.result ;
        ; 
       
       
      
          this.searchData['company'] = companyName.name;
        
         
   
          
     
      
        
       }
      
        
         
        },
        (error: any) => {
          this.searchData = [];
          this.allocationHistoryBtn = false;
          this.apihitting = false
          this.showSearchData = false ;
          this.showData = false;
          this.showBtn = false
          this.deallocated = false
          // this.toaster.showToaster('success','Password Updated Successfully');
        }
      )
    
  }
  getTableDataEmpId() {
    const input = document.getElementById('empId') as HTMLInputElement;
  const value = input.value.trim();
    this.apihittingId = true;
    const serialNumber = this.selectedSuggestion;
    if (value) {
      let obj = value
    }
     let obj = value
    
    this.globalService.getRequestWithParams("asset/employeeemail/" +  obj).subscribe(
        (response: any) => {
          if (response.result.length === 0 ){
            this.showSearchData = false ;
            this.allocationHistoryBtn = false;
            this.showMessage = false;
            this.showStatus = false ;
            this.showBtn = false;
            this.deallocated = false ;
            this.toaster.showToaster('error','No Data Found');
        }
        this.apihittingId = false;
       if (response.result != null ) {
        this.showSearchData = true ;
        
      
        response.result.purchase_date =response.result.purchase_date && moment(response.result.purchase_date).format("YYYY-MM-DD hh:mm");
        response.result.eol_date =response.result.eol_date && moment(response.result.eol_date  ).format("YYYY-MM-DD hh:mm");
        response.result.insured_from =response.result.insured_from && moment(response.result.insured_from).format("YYYY-MM-DD hh:mm");
        response.result.insured_to =response.result.insured_to && moment(response.result.insured_to).format("YYYY-MM-DD hh:mm");
        response.result.warranty_expiry_date =response.result.warranty_expiry_date  && moment(response.result.warranty_expiry_date ).format("YYYY-MM-DD hh:mm");
        response.result.allocated_since  =response.result.allocated_since  && moment(response.result.allocated_since   ).format("YYYY-MM-DD hh:mm");
        response.result.allocated_till  =response.result.allocated_till  && moment(response.result.allocated_till   ).format("YYYY-MM-DD hh:mm");
         // item.raised_date =item.raised_date && moment(item.raised_date).format("YYYY-MM-DD hh:mm");
         // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY hh:mm HH:mm:ss");
         // item["delivery_status"]=item.delivery_status==0?"Pending" : item.delivery_status==1 ? "Partial Delivered" : item.delivery_status==2 ? "Delivered" : "";
        // if ( response.result.allocated_till != null ) {
        //   response.result.allocated_till = response.result.allocated_till
        // }
        // else {
        //   response.result.allocated_till = 'N/A'
        // }
          
        this.getMasterDropdown('company').then(data => {
          data = _.filter(data, item => {
            return item.status == 1
          });
          this.companyOptions = data;
       
          // let indexCompany = _.findIndex(this.formArrAllocation, { control_name: 'company' });
          // this.formArrAllocation[indexCompany]['options'] = data
        })
        let companyName = this.companyOptions.find(company => company.id === response.result.company);
        
       this.apihitting = false;
     
      //  this.showData = true
       const newObj = Object.setPrototypeOf(response.result, null);
       if (response.result[0].employee_email == 'ithelpdesk@dlf.in' && response.result[0].allocation_approved_at != null) {
         this.showBtn = true ;
         this.deallocated = false ;
         this.showMessage = false ;
         this.showStatus = false ;
       }
       else if (response.result[0].employee_email != 'ithelpdesk@dlf.in' && response.result[0].allocated_till ==  null && response.result[0].allocation_approved_at != null  ){
         this.showBtn = false ;
         this.deallocated = true ; 
         this.showMessage = false ;
         this.showStatus = false ;
       }
       else if ((response.result[0].allocation_approved_at == null || response.result[0].allocated_till != null) && response.result.length != 0 ) {
          this.showBtn = false;
          this.deallocated = false
          this.showMessage = true ;
          this.showStatus = false ;
       }
      
       this.serialData =   response.result.serial_number 
        // this.viewData = response.result
        this.employeeIdData = response.result;
      
       if ( response.result.length === 1 ) {
        this.allocationHistoryBtn = true;
        this.serialData =   response.result[0].serial_number; 
        this.selectedSuggestion =  response.result[0].serial_number ;
          this.searchData = response.result[0] ;
      } else if (response.result.length != 0){
        this.employeeData = true;
        this.showSearchData = false;
        this.allocationHistoryBtn = false;
        this.showMessage = false;
        this.showBtn = false;
        this.showStatus = false ;
        this.deallocated = false ;
      }

    //   if (response.result.length === 0 ){
    //     this.showSearchData = false ;
    //     this.allocationHistoryBtn = false;
    //     this.showMessage = false;
    //     this.showBtn = false;
    //     this.deallocated = false ;
    //     this.toaster.showToaster('error','Invalid Employee email');
    // }
          // this.searchData['company'] = companyName.name;
        

   
          
     
      
        
       }
      
        
         
        },
        (error: any) => {
          this.searchData = [];
          this.allocationHistoryBtn = false;
          this.apihittingId = false
          this.showSearchData = false ;
          this.showData = false;
          this.showBtn = false
          this.deallocated = false
          // this.toaster.showToaster('success','Password Updated Successfully');
        }
      )
    
  }
  getTableDataEmpName() {
    const input = document.getElementById('name') as HTMLInputElement;
  const value = input.value.trim();
   
  
    this.apihittingName = true;
    const serialNumber = this.selectedSuggestion;
    if (value) {
      let obj = value
    }
    
     let searchName = value;
  //  let type = typeof value;
  //  console.log('type' , type)
     
   
    this.globalService.getRequestWithParams("asset/name/" + searchName).subscribe(
        (response: any) => {
       
          if (response.result.length === 0 ){
            this.showSearchData = false ;
            this.allocationHistoryBtn = false;
            this.showMessage = false;
            this.showStatus = false ;
            this.showBtn = false;
            this.deallocated = false ;
            this.searchData = false;
              this.toaster.showToaster('error','No Data Found');
          }
       if (response.result != null ) {
        // this.employeeData = true ;
        this.showSearchData = true ;
        

        response.result.purchase_date =response.result.purchase_date && moment(response.result.purchase_date).format("YYYY-MM-DD hh:mm");
        response.result.eol_date =response.result.eol_date && moment(response.result.eol_date  ).format("YYYY-MM-DD hh:mm");
        response.result.insured_from =response.result.insured_from && moment(response.result.insured_from).format("YYYY-MM-DD hh:mm");
        response.result.insured_to =response.result.insured_to && moment(response.result.insured_to).format("YYYY-MM-DD hh:mm");
        response.result.warranty_expiry_date =response.result.warranty_expiry_date  && moment(response.result.warranty_expiry_date ).format("YYYY-MM-DD hh:mm");
        response.result.allocated_since  =response.result.allocated_since  && moment(response.result.allocated_since   ).format("YYYY-MM-DD hh:mm");
        response.result.allocated_till  =response.result.allocated_till  && moment(response.result.allocated_till   ).format("YYYY-MM-DD hh:mm");
         // item.raised_date =item.raised_date && moment(item.raised_date).format("YYYY-MM-DD hh:mm");
         // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY hh:mm HH:mm:ss");
         // item["delivery_status"]=item.delivery_status==0?"Pending" : item.delivery_status==1 ? "Partial Delivered" : item.delivery_status==2 ? "Delivered" : "";
        // if ( response.result.allocated_till != null ) {
        //   response.result.allocated_till = response.result.allocated_till
        // }
        // else {
        //   response.result.allocated_till = 'N/A'
        // }
   
        this.getMasterDropdown('company').then(data => {
          data = _.filter(data, item => {
            return item.status == 1
          });
          this.companyOptions = data;
       
          // let indexCompany = _.findIndex(this.formArrAllocation, { control_name: 'company' });
          // this.formArrAllocation[indexCompany]['options'] = data
        })
        let companyName = this.companyOptions.find(company => company.id === response.result.company);
        
       this.apihittingName = false;
     
      //  this.showData = true
       const newObj = Object.setPrototypeOf(response.result, null);
       if (response.result[0].employee_email == 'ithelpdesk@dlf.in' && response.result[0].allocation_approved_at != null) {
         this.showBtn = true ;
         this.deallocated = false ;
         this.showMessage = false ;
         this.showStatus = false ;
        
       }
       else if (response.result[0].employee_email != 'ithelpdesk@dlf.in' && response.result[0].allocated_till ==  null && response.result[0].allocation_approved_at != null  ){
         this.showBtn = false ;
         this.deallocated = true ; 
         this.showMessage = false ;
         this.showStatus = false ;
       
       }
       else if ((response.result[0].allocation_approved_at == null || response.result[0].allocated_till != null) && response.result.length != 0) {
          this.showBtn = false;
          this.deallocated = false
          this.showMessage = true ;
          this.showStatus = false ;
        
       }
       if ( response.result.length === 1 ) {
        this.allocationHistoryBtn = true ;
        this.serialData =   response.result[0].serial_number ;
        this.selectedSuggestion =  response.result[0].serial_number ;
        this.searchData = response.result[0] ;
    } else if (response.result.length != 0) {
      this.employeeData = true;
      this.showBtn = false;
      this.showSearchData = false;
      this.allocationHistoryBtn = false;
      this.showMessage = false;
      this.showStatus = false ;
      this.deallocated = false ;
    } 

    // if (response.result.length === 0 ){
    //   this.showSearchData = false ;
    //   this.allocationHistoryBtn = false;
    //   this.showMessage = false;
    //   this.showBtn = false;
    //   this.deallocated = false ;
    //     this.toaster.showToaster('error','Invalid Employee Name');
    // }
        this.viewData = response.result
  
         
        this.employeeIdData = response.result;
     
          this.searchData['company'] = companyName.name;
        

   
          
     
      
        
       }
      
        
         
        },
        (error: any) => {
          this.searchData = [];
          this.allocationHistoryBtn = false;
          this.apihittingName = false
          this.showSearchData = false ;
          this.showData = false;
          this.showBtn = false
          this.deallocated = false
          // this.toaster.showToaster('success','Password Updated Successfully');
        }
      )
    
  }
  getTableDataEmployeeID() {
    const input = document.getElementById('empid') as HTMLInputElement;
  const value = input.value.trim();
   
  
    this.apihittingempId = true;
    const serialNumber = this.selectedSuggestion;
    if (value) {
      let obj = value
    }
    
     let searchID = value;
  //  let type = typeof value;
  //  console.log('type' , type)
     
   
    this.globalService.getRequestWithParams("asset/employeeid/" + searchID).subscribe(
        (response: any) => {
       
          if (response.result.length === 0 ){
            this.showSearchData = false ;
            this.allocationHistoryBtn = false;
            this.showMessage = false;
            this.showStatus = false ;
            this.showBtn = false;
            this.deallocated = false ;
              this.toaster.showToaster('error','No Data Found');
          }
       if (response.result != null ) {
        // this.employeeData = true ;
        this.showSearchData = true ;
        

        response.result.purchase_date =response.result.purchase_date && moment(response.result.purchase_date).format("YYYY-MM-DD hh:mm");
        response.result.eol_date =response.result.eol_date && moment(response.result.eol_date  ).format("YYYY-MM-DD hh:mm");
        response.result.insured_from =response.result.insured_from && moment(response.result.insured_from).format("YYYY-MM-DD hh:mm");
        response.result.insured_to =response.result.insured_to && moment(response.result.insured_to).format("YYYY-MM-DD hh:mm");
        response.result.warranty_expiry_date =response.result.warranty_expiry_date  && moment(response.result.warranty_expiry_date ).format("YYYY-MM-DD hh:mm");
        response.result.allocated_since  =response.result.allocated_since  && moment(response.result.allocated_since   ).format("YYYY-MM-DD hh:mm");
        response.result.allocated_till  =response.result.allocated_till  && moment(response.result.allocated_till   ).format("YYYY-MM-DD hh:mm");
         // item.raised_date =item.raised_date && moment(item.raised_date).format("YYYY-MM-DD hh:mm");
         // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY hh:mm HH:mm:ss");
         // item["delivery_status"]=item.delivery_status==0?"Pending" : item.delivery_status==1 ? "Partial Delivered" : item.delivery_status==2 ? "Delivered" : "";
        // if ( response.result.allocated_till != null ) {
        //   response.result.allocated_till = response.result.allocated_till
        // }
        // else {
        //   response.result.allocated_till = 'N/A'
        // }
   
        this.getMasterDropdown('company').then(data => {
          data = _.filter(data, item => {
            return item.status == 1
          });
          this.companyOptions = data;
       
          // let indexCompany = _.findIndex(this.formArrAllocation, { control_name: 'company' });
          // this.formArrAllocation[indexCompany]['options'] = data
        })
        let companyName = this.companyOptions.find(company => company.id === response.result.company);
        
       this.apihittingempId = false;
      
      //  this.showData = true
       const newObj = Object.setPrototypeOf(response.result, null);
       if (response.result[0].employee_email == 'ithelpdesk@dlf.in' && response.result[0].allocation_approved_at != null) {
         this.showBtn = true ;
         this.deallocated = false ;
         this.showMessage = false ;
         this.showStatus = false ;
       
       }
       else if (response.result[0].employee_email != 'ithelpdesk@dlf.in' && response.result[0].allocated_till ==  null && response.result[0].allocation_approved_at != null  ){
         this.showBtn = false ;
         this.deallocated = true ; 
         this.showMessage = false ;
         this.showStatus = false ;
        
       }
       else if ((response.result[0].allocation_approved_at == null || response.result[0].allocated_till != null) && response.result.length != 0) {
          this.showBtn = false;
          this.deallocated = false
          this.showMessage = true ;
          this.showStatus = false ;
        
       }
       if ( response.result.length === 1 ) {
        this.allocationHistoryBtn = true ;
        this.serialData =   response.result[0].serial_number ;
        this.selectedSuggestion =  response.result[0].serial_number ;
        this.searchData = response.result[0] ;
    } else if (response.result.length != 0) {
      this.employeeData = true;
      this.showBtn = false;
      this.showSearchData = false;
      this.allocationHistoryBtn = false;
      this.showMessage = false;
      this.showStatus = false ;
      this.deallocated = false ;
    } 

    // if (response.result.length === 0 ){
    //   this.showSearchData = false ;
    //   this.allocationHistoryBtn = false;
    //   this.showMessage = false;
    //   this.showBtn = false;
    //   this.deallocated = false ;
    //     this.toaster.showToaster('error','Invalid Employee Name');
    // }
        this.viewData = response.result
  
         
        this.employeeIdData = response.result;
     
          this.searchData['company'] = companyName.name;
        

   
          
     
      
        
       }
      
        
         
        },
        (error: any) => {
          this.searchData = [];
          this.allocationHistoryBtn = false;
          this.apihittingempId = false
          this.showSearchData = false ;
          this.showData = false;
          this.showBtn = false
          this.deallocated = false
          // this.toaster.showToaster('success','Password Updated Successfully');
        }
      )
    
  }
  onInputFocus() {
    this.inputIsFocused = true;
    this.inputEmployeeIdFocused = false;
    this.inputEmailIsFocused = false;
   this.emailSearchText = '' ;
   this.empidSearch = '';
   
   this.serialNumberSearch = '' ;
   this.inputSerialFocused = false;
   this.showSuggestions = false ;
  }
  onInputEmployeeIDFocus() {
    this.inputIsFocused = false;
    this.inputEmailIsFocused = false;
   this.emailSearchText = '' ;
   this.showSuggestions = false ;
   this.searchText = '' ;
  
   this.serialNumberSearch = '';
   this.inputSerialFocused = false;
   this.inputEmployeeIdFocused = true ;
  }
  onInputEmailFocus(){
    this.inputIsFocused = false;
    this.inputEmployeeIdFocused = false;
    this.searchText = '' ;
    this.empidSearch = '';
   
    this.serialNumberSearch = '';
    this.inputEmailIsFocused = true;
    this.showSuggestions = false ;
    this.inputSerialFocused = false;
  }
  onInputSerialFocus(){
   
    this.inputIsFocused = false;
    this.inputEmployeeIdFocused = false;
    this.inputSerialFocused = true;
    this.inputEmailIsFocused = false ;
    this.searchText = '';
    this.emailSearchText = '' ;
    this.empidSearch = ''
  }
  onInputBlur() {
    this.inputIsFocused = false;
    // Clear the search text when the input loses focus
    // this.searchText = '';
    // Optionally, hide the name suggestions here
    // This can be done by setting a flag and using *ngIf as shown in the HTML.
  }

  onSerialNumberClick(item: any) {
  
    const serialNumber = item.serial_number;
  
    this.globalService.getRequestWithParams("asset/" +  serialNumber).subscribe(
      (response: any) => {
     
      
     if (response.result != null ) {
      this.showSearchData = true ;
      this.allocationHistoryBtn = true ;
      response.result.allocated_to = response.result.allocated_to.split('(')[0].trim();
      response.result.purchase_date =response.result.purchase_date && moment(response.result.purchase_date).format("YYYY-MM-DD hh:mm");
      response.result.eol_date =response.result.eol_date && moment(response.result.eol_date  ).format("YYYY-MM-DD hh:mm");
      response.result.insured_from =response.result.insured_from && moment(response.result.insured_from).format("YYYY-MM-DD hh:mm");
      response.result.insured_to =response.result.insured_to && moment(response.result.insured_to).format("YYYY-MM-DD hh:mm");
      response.result.warranty_expiry_date =response.result.warranty_expiry_date  && moment(response.result.warranty_expiry_date ).format("YYYY-MM-DD hh:mm");
      response.result.allocated_since  =response.result.allocated_since  && moment(response.result.allocated_since   ).format("YYYY-MM-DD hh:mm");
      response.result.allocated_till  =response.result.allocated_till  && moment(response.result.allocated_till   ).format("YYYY-MM-DD hh:mm");
       // item.raised_date =item.raised_date && moment(item.raised_date).format("YYYY-MM-DD hh:mm");
       // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY hh:mm HH:mm:ss");
       // item["delivery_status"]=item.delivery_status==0?"Pending" : item.delivery_status==1 ? "Partial Delivered" : item.delivery_status==2 ? "Delivered" : "";
      // if ( response.result.allocated_till != null ) {
      //   response.result.allocated_till = response.result.allocated_till
      // }
      // else {
      //   response.result.allocated_till = 'N/A'
      // }

      this.getMasterDropdown('company').then(data => {
        data = _.filter(data, item => {
          return item.status == 1
        });
        this.companyOptions = data;
     
        // let indexCompany = _.findIndex(this.formArrAllocation, { control_name: 'company' });
        // this.formArrAllocation[indexCompany]['options'] = data
      })
      let companyName = this.companyOptions.find(company => company.id === response.result.company);
      
     this.apihitting = false;
    
    //  this.showData = true
     const newObj = Object.setPrototypeOf(response.result, null);
     if (response.result.employee_email == 'ithelpdesk@dlf.in' && response.result.allocation_approved_at != null) {
       this.showBtn = true ;
       this.deallocated = false ;
       this.showMessage = false ;
       this.showStatus = false ;
     }
     else if (response.result.employee_email != 'ithelpdesk@dlf.in' && response.result.allocated_till ==  null && response.result.allocation_approved_at != null  ){
       this.showBtn = false ;
       this.deallocated = true ; 
       this.showMessage = false ;
       this.showStatus = false ;
     }
     else if (response.result.allocation_approved_at == null || response.result.allocated_till != null) {
        this.showBtn = false;
        this.deallocated = false
        this.showMessage = true ;
        this.showStatus = false ;
     }
     
    
     this.serialData =   response.result.serial_number ;
      this.selectedSuggestion = response.result.serial_number ;
     
        this.searchData = response.result ;
       this.viewData = response.result ;
     this.employeeData = false ;
     
      
        this.searchData['company'] = companyName.name;
      
       
 
        
   
    
      
     }
    
      
       
      },
      (error: any) => {
        this.searchData = [];
        this.allocationHistoryBtn = false;
        this.apihitting = false
        this.showSearchData = false ;
        this.showData = false;
        this.showBtn = false
        this.deallocated = false
        // this.toaster.showToaster('success','Password Updated Successfully');
      }
    )
    // You can perform further actions with the serialNumber here.
  }
  getApprovalHistory() {
    this.approvalsHistory = true;
    
    this.globalService.getRequestWithParams("asset/" + this.serialData + "/allocation-history").subscribe(
      (response: any) => {
    
       
        _.each(response.result,item =>{ 

         item.allocated_since = item.allocated_since && moment(item.allocated_since).format("YYYY-MM-DD hh:mm");
         item.allocated_till = item.allocated_till && moment(item.allocated_till).format("YYYY-MM-DD hh:mm");
         item.allocation_approved_at = item.allocation_approved_at && moment(item.allocation_approved_at ).format("YYYY-MM-DD hh:mm");
       

        } )
        
          this.ApprovalData = response.result;

      
      },
  
    );
  }
  getEditDataTable() {
  
    const input = document.getElementById('search') as HTMLInputElement;
  const value = input.value.trim();
   
  
    this.apihitting = true;
    const serialNumber = this.selectedSuggestion;
    if (value) {
      let obj = value
    }
    
     let obj = serialNumber
   
    this.globalService.getRequestWithParams("asset/" +  obj).subscribe(
        (response: any) => {
       
        
       if (response.result != null ) {
        this.showMessage = false;
        this.showStatus = false ;
        this.editBtnStore = true ;
        this.showEditData = true ;
        if (response.result.allocation_approved_at == null || response.result.allocated_till != null) {
          this.editBtnStore = false;
          this.showEditMessage = true ;
       }
        response.result.allocated_to = response.result.allocated_to.split('(')[0].trim();
        response.result.purchase_date =response.result.purchase_date && moment(response.result.purchase_date).format("YYYY-MM-DD hh:mm");
        response.result.eol_date =response.result.eol_date && moment(response.result.eol_date  ).format("YYYY-MM-DD hh:mm");
        response.result.insured_from =response.result.insured_from && moment(response.result.insured_from).format("YYYY-MM-DD hh:mm");
        response.result.insured_to =response.result.insured_to && moment(response.result.insured_to).format("YYYY-MM-DD hh:mm");
        response.result.warranty_expiry_date =response.result.warranty_expiry_date  && moment(response.result.warranty_expiry_date ).format("YYYY-MM-DD hh:mm");
        response.result.allocated_since  =response.result.allocated_since  && moment(response.result.allocated_since   ).format("YYYY-MM-DD hh:mm");
        response.result.allocated_till  =response.result.allocated_till  && moment(response.result.allocated_till   ).format("YYYY-MM-DD hh:mm");
         // item.raised_date =item.raised_date && moment(item.raised_date).format("YYYY-MM-DD hh:mm");
         // item.updated_at=item.updated_at && moment(item.updated_at).format("DD-MMM-YYYY hh:mm HH:mm:ss");
         // item["delivery_status"]=item.delivery_status==0?"Pending" : item.delivery_status==1 ? "Partial Delivered" : item.delivery_status==2 ? "Delivered" : "";
        // if ( response.result.allocated_till != null ) {
        //   response.result.allocated_till = response.result.allocated_till
        // }
        // else {
        //   response.result.allocated_till = 'N/A'
        // }
        this.getMasterDropdown('company').then(data => {
          data = _.filter(data, item => {
            return item.status == 1
          });
          this.companyOptions = data;
       
          // let indexCompany = _.findIndex(this.formArrAllocation, { control_name: 'company' });
          // this.formArrAllocation[indexCompany]['options'] = data
        })
        let companyName = this.companyOptions.find(company => company.id === response.result.company);
     
       this.apihitting = false;
      
       this.showData = true
       const newObj = Object.setPrototypeOf(response.result, null);
      
      
        this.serialNumber = response.result.serial_number
        this.viewData = response.result
       
          this.editData = response.result ;
          this.editData['company'] = companyName.name
          
        }
      
        
         
        },
        (error: any) => {
          this.editBtnStore = false ;
          this.apihitting = false
          this.showEditData = false ;
          this.showData = false;
          this.showBtn = false;
          this.deallocated = false;
          this.showEditMessage = false;
          // this.toaster.showToaster('success','Password Updated Successfully');
        }
      )
    
  }
    // getTableDataAsset() {
    //   const input = document.getElementById('search') as HTMLInputElement;
    //   const value = input.value.trim();
    //    this.showData = false;
    //   this.apihitting = true;
    //   const serialNumber = this.selectedSuggestion;
    
    //   let obj;
    //   if (value) {
    //     obj = value;
    //   } else {
    //     obj = serialNumber;
    //   }
    
    //   const assetId = obj;
    
    //   this.ngZone.run(() => {
    //     this.globalService.getRequestWithParams("asset/" + assetId).subscribe(
    //       (response: any) => {
    //         if (response.result != null) {
    //           this.showSearchData = true;
    //           this.showData = false;
    //           this.apihitting = false ;
    //           const newObj = Object.setPrototypeOf(response.result, null);
    //           this.serialNumber = response.result.serial_number;
    //           this.viewData = response.result;
    //           this.editableData = response.result;
    //           console.log(this.editableData , 'editableData' , response.result)
    //         }
    //         if (response.result.employee_email == 'ithelpdesk@dlf.in' && response.result.allocation_approved_at != null) {
    //           this.editBtn = true ;
           
    //         }
    //         else {
    //           this.editBtn = false;
    //         }
    //       },
    //       (error: any) => {
    //         this.searchData = [];
    //         this.apihitting = false;
    //         this.showSearchData = false;
    //         this.showData = false;
    //         this.showBtn = false;
    //         this.deallocated = false;
    //       }
    //     );
    //   });
    // }
    openFileInput() {
      this.fileInputRef.nativeElement.click();
    }
  
    onPofile1Selected(event: Event) {
      const fileInput = event.target as HTMLInputElement;
      // Handle the file selection and further processing
    }
    editAsset() {
     this.isDeleteInvoiceClicked= false;
     this.isDeleteIconClicked = false;
     this.editableAsset = true ;
     let obj = this.selectedSuggestion
     this.showData = false ;
     this.globalService.getRequestWithParams("asset/" +  obj).subscribe(
         (response: any) => { 
          this.result = response.result
           this.getMasterDropdown('location').then(data => {
             data = _.filter(data, item => {
               return item.status == 1
             });
           
             
             let indexCompany = _.findIndex(this.formArr12, { control_name: 'asset_location' });
            
             this.locationOptions = data;
             _.each(this.locationOptions,item=>{
            
               item.value = item.label= item.asset_location = item.name;
               
              
              });
             this.formArr12[indexCompany]['options'] = data
           }) 
           this.patchData = response.result
           // this.form6.newForm.controls["employee_id"].disable();
           // this.form6.newForm.controls["employee_email"].disable();
           // this.form6.newForm.controls["company"].disable();
           // this.form6.newForm.controls["department"].disable();
           setTimeout(() => {
             this.form12.newForm.controls["allocation_type"].valueChanges.subscribe(
               (val) => {
               
                 if (val == 'Self') {
               this.showOutsourcedForm = false;
                 } else {
                  this.showOutsourcedForm = true;
                 }
         
               }
             )
             this.form11.newForm.controls["warranty_type"].valueChanges.subscribe(
               (val) => {
            
                 if (val == 'Manufacturer') {
                   this.formArr11[
                     _.findIndex(this.formArr11, {
                       control_name: "amc_vendor",
                     })
                   ].hideField = true;
                 } else {
                   this.formArr11[
                     _.findIndex(this.formArr11, {
                       control_name: "amc_vendor",
                     })
                   ].hideField = false;
                 }
           
               }
             )
             this.getMasterDropdown('company').then(data => {
               data = _.filter(data, item => {
                 return item.status == 1
               });
               this.companyOptions = data;
               
               let indexCompany = _.findIndex(this.formArr12, { control_name: 'company' });
               this.formArr12[indexCompany]['options'] = data
             })
             this.getMasterDropdown('vendor').then(data => {
              data = _.filter(data, item => {
                return item.status == 1
              });
            
            
              let indexCompany = _.findIndex(this.formArr11, { control_name: 'supplier_name' });
             
              this.vendorOptions = data;
              _.each(this.vendorOptions,item=>{
             
                item.value = item.label= item.supplier_name = item.name ;
                
               
               });
              this.formArr11[indexCompany]['options'] = this.vendorOptions
           
            }) 
            //  delete this.patchData.company,
            //  delete this.patchData.company_name
            
             this.patchData.allocated_to = this.patchData.allocated_to.split('(')[0].trim();
             
             this.form10.newForm.patchValue( this.patchData);
             this.form11.newForm.patchValue(this.patchData);
             this.form12.newForm.patchValue(this.patchData);
            
        
           }, 20);
          
         } )
         
       
 
     this.getMasterDropdown('employee').then(data => {
       data = _.filter(data, item => {
         return item.status == 1
       });
       
       this.employeeOptions = data;
     
       _.each(this.employeeOptions,item=>{
        
         item.label = item.name + " " + '('+ item.email+')';
         item.value = item.allocated_to = item.name
        
        });
        
       let indexCompany = _.findIndex(this.formArr12, { control_name: 'allocated_to' });
       
          this.formArr12[indexCompany]['options'] = this.employeeOptions
         
       this.form12.newForm.controls["allocated_to"].valueChanges.subscribe(
         (val ) => {
      
           
           
           const myObject = this.employeeOptions.find(item =>{
          
          return   item.allocated_to == val
          });
        
          
         this.form6.newForm.patchValue({employee_id : myObject.id , employee_email : myObject.email , department : myObject.department});
            
          
         }
       )
     })
 
   }
   loadAssets() {
    this.globalService.getRequest(`asset?type=asset_master`)
      .subscribe((response: any) => {
        this.allAssets = response.result.filter((item: any) =>
          !['e_scrap', 'theft', 'sold_to_employee'].includes(item.asset_status)
        );
      });
  }
  loadEmployees() {
    this.getMasterDropdown('employee').then((data: Employee[]) => {
      this.allEmployees = data.filter(item => item.status === 1);
    });
  }


   getEditAsset() {
    this.isDeleteInvoiceClicked= false;
    this.isDeleteIconClicked = false;
    this.editAssets = true ;
    let obj = this.selectedSuggestion
    this.showData = false ;
    this.globalService.getRequestWithParams("asset/" +  obj).subscribe(
        (response: any) => { 
           response.result.purchase_date =
            response.result.purchase_date &&
            moment(response.result.purchase_date).format("YYYY-MM-DD hh:mm");
            response.result.created_at =
            response.result.created_at &&
            moment(response.result.created_at).format("YYYY-MM-DD hh:mm");
            response.result.allocation_approved_at =
            response.result.allocation_approved_at &&
            moment(response.result.allocation_approved_at).format("YYYY-MM-DD hh:mm");
            response.result.allocated_since = response.result.allocated_since &&
            moment(response.result.allocated_since).format("YYYY-MM-DD hh:mm");
            response.result.insured_from =
            response.result.insured_from &&
            moment(response.result.insured_from).format("YYYY-MM-DD hh:mm");
            response.result.insured_to =
            response.result.insured_to &&
            moment(response.result.insured_to).format("YYYY-MM-DD hh:mm");
            response.result.warranty_expiry_date =
            response.result.warranty_expiry_date &&
            moment(response.result.warranty_expiry_date).format("YYYY-MM-DD hh:mm");
            response.result.warranty_expiry_date =
            response.result.warranty_expiry_date &&
            moment(response.result.warranty_expiry_date).format("YYYY-MM-DD hh:mm");
            response.result.eol_date =
            response.result.eol_date &&
            moment(response.result.eol_date).format("YYYY-MM-DD hh:mm");
         this.result = response.result
          this.getMasterDropdown('location').then(data => {
            data = _.filter(data, item => {
              return item.status == 1
            });
          
            
            let indexCompany = _.findIndex(this.formArr15, { control_name: 'asset_location' });
          
            this.locationOptions = data;
            _.each(this.locationOptions,item=>{
           
              item.value = item.label= item.asset_location = item.name;
              
             
             });
            this.formArr15[indexCompany]['options'] = data
          }) 
          if (response.result.department == '' || response.result.department == null) {
         
            response.result.department = "Not Available";
          }

          this.patchData = response.result
          // this.form6.newForm.controls["employee_id"].disable();
          // this.form6.newForm.controls["employee_email"].disable();
          // this.form6.newForm.controls["company"].disable();
          // this.form6.newForm.controls["department"].disable();
          setTimeout(() => {
            this.form13.newForm.controls["name"].valueChanges.subscribe(
              (val) => {
              
             
                if (val === 'Software') {
                  this.form13.newForm.controls['ram'].setValue('N/A');
                  this.form13.newForm.controls['hard_disk'].setValue('N/A');
                  this.form13.newForm.controls['working_status'].setValue('Working');
                  this.form13.newForm.controls['os_details'].setValue('Not Applicable');
                  this.form14.newForm.controls['warranty_type'].setValue('Supplier');
                }
                else if (val === 'Device') {
                  this.form13.newForm.controls['ram'].setValue('');
                  this.form13.newForm.controls['hard_disk'].setValue('');
                }
                }
             )
            this.form15.newForm.controls["allocation_type"].valueChanges.subscribe(
              (val) => {
              
                if (val == 'Self') {
              this.showOutsourcedForm = false;
                } else {
               this.showOutsourcedForm = true;
                }
        
              }
            )
            this.form14.newForm.controls["warranty_type"].valueChanges.subscribe(
              (val) => {
             
                if (val == 'Manufacturer') {
                  this.formArr14[
                    _.findIndex(this.formArr14, {
                      control_name: "amc_vendor",
                    })
                  ].hideField = true;
                } else {
                  this.formArr14[
                    _.findIndex(this.formArr14, {
                      control_name: "amc_vendor",
                    })
                  ].hideField = false;
                }
          
              }
            )
            this.getMasterDropdown('company').then(data => {
              data = _.filter(data, item => {
                return item.status == 1
              });
              this.companyOptions = data;
              _.each(this.companyOptions,item=>{
             
                item.value = item.id;
                 item.label = item.name
                
               
               });
              let indexCompany = _.findIndex(this.formArr15, { control_name: 'company' });
              this.formArr15[indexCompany]['options'] = data
            })
            this.getMasterDropdown('vendor').then(data => {
             data = _.filter(data, item => {
               return item.status == 1
             });
           
           
             let indexCompany = _.findIndex(this.formArr14, { control_name: 'supplier_name' });
            
             this.vendorOptions = data;
             _.each(this.vendorOptions,item=>{
            
               item.value = item.label= item.supplier_name = item.name ;
               
              
              });
             this.formArr14[indexCompany]['options'] = this.vendorOptions
           
           }) 
           //  delete this.patchData.company,
           //  delete this.patchData.company_name
           
            this.patchData.allocated_to = this.patchData.allocated_to.split('(')[0].trim();
            
            this.form13.newForm.patchValue( this.patchData);
            this.form14.newForm.patchValue(this.patchData);
            this.form15.newForm.patchValue(this.patchData);
           
       
          }, 20);
         
        } )
        
      

    this.getMasterDropdown('employee').then(data => {
      data = _.filter(data, item => {
        return item.status == 1
      });
      
      this.employeeOptions = data;
   
      _.each(this.employeeOptions,item=>{
       
        item.label = item.name + " " + '('+ item.email+')';
        item.value = item.allocated_to = item.name
       
       });
        
      let indexCompany = _.findIndex(this.formArr15, { control_name: 'allocated_to' });
      
         this.formArr12[indexCompany]['options'] = this.employeeOptions
        
      this.form15.newForm.controls["allocated_to"].valueChanges.subscribe(
        (val ) => {
     
         
          
          const myObject = this.employeeOptions.find(item =>{
          
         return   item.allocated_to == val
         });
       
       
        this.form15.newForm.patchValue({employee_id : myObject.id , employee_email : myObject.email , department : myObject.department});
           
         
        }
      )
    })

  }
  onCancelClick(e) {
    this.display = false;
    this.deallocation = false;
    this.allocationForm = false;
    this.ReallocationForm = false ;
    this.view = false;
    this.editableAsset = false;
    
  }
  onEditCancel(e){
    this.editableAsset = false;
    this.PoFile = null;  // Clear PoFile
    this.selectedFile = null;  // Clear selectedFile
    const poFileInput = document.getElementById('poFileInput') as HTMLInputElement;
    const invoiceFileInput = document.getElementById('invoiceFileInput') as HTMLInputElement;
    if (poFileInput) poFileInput.value = '';
    if (invoiceFileInput) invoiceFileInput.value = '';
  }
  onCancelManufactured(e){
    this.manufactured = false
  }
  addManufacture(e){
   this.manufactured = true;
  }
  addManufactureData(event) {
    if (this.form19 && this.form19.newForm && this.form19.newForm.valid) {
      let obj = this.form19.newForm && this.form19.newForm.value;
      obj['masterType'] = 'manufacturer'
      this.apihitting = true;
      this.form.isFormInvalid = false;
      this.globalService.postRequest('master/create', obj).subscribe(
        (res: any) => {
          if (res && res.sc == 1) {
            this.toaster.showToaster('success', 'Manufacturer Added Successfully')
            this.manufactured = false;
            this.apihitting = false;
            this.addNewAsset(event);
            // this.getMasterData(this.master)
          }
        },
        (err: any) => {
          this.apihitting = false
        }
      )
    }
    else {
      this.form19.isFormInvalid = true;
    }
  }
  Deallocate(e) {

    // this.assetDetails = this.form.newForm && this.form.newForm.value;
    console.log('Deallocate method called');
    console.log('Form9 valid:', this.form9.newForm.valid);
    console.log('Form9 errors:', this.form9.newForm.errors);
    console.log('Form9 value:', this.form9.newForm.value);
    
    // Check if main form is valid and conditional forms are valid if shown
    const isMainFormValid = this.form9.newForm.valid;
    const isTheftFormValid = !this.showTheftForm || (this.showTheftForm && this.form20?.newForm?.valid);
    const isSoldFormValid = !this.showSoldForm || (this.showSoldForm && this.form21?.newForm?.valid);
    const isEscrapFormValid = !this.showEscrapForm || (this.showEscrapForm && this.form22?.newForm?.valid);
    
    if(isMainFormValid && isTheftFormValid && isSoldFormValid && isEscrapFormValid){
    const asset1 = this.form7.newForm.value;
    const asset2 = this.form8.newForm.value;
    const asset3 = this.form9.newForm.value;

    // Get conditional form data safely
    const theftData = this.showTheftForm && this.form20?.newForm ? this.form20.newForm.value : {};
    const soldData = this.showSoldForm && this.form21?.newForm ? this.form21.newForm.value : {};
    const escrapData = this.showEscrapForm && this.form22?.newForm ? this.form22.newForm.value : {};

    // Initialize all possible fields with null values
    let obj = {
      ...asset1,
      ...asset2,
      ...asset3,
      ...theftData,
      ...soldData,
      ...escrapData,
      deallocated_by: this.role,
      
    };

    // Handle different asset statuses and populate fields accordingly
    const assetStatus = asset3.asset_status;
    
    if (assetStatus === 'De-allocate') {
      obj.status = 'deallocate';
    } else if (assetStatus === 'Theft') {
      obj.status = 'theft';
      // Get theft form data if available
      if (this.showTheftForm && theftData) {
        obj.theft_date = theftData.theft_date || null;
        obj.fir_number = theftData.fir_number || null;
        obj.theft_remarks = theftData.theft_remarks || null;
      }
    } else if (assetStatus === 'Sold to Employee') {
      obj.status = 'sold_to_employee';
      // Get sold form data if available
      if (this.showSoldForm && soldData) {
        obj.sales_date = soldData.sales_date || null;
        obj.sales_value = soldData.sales_value || null;
        obj.sales_invoice_no = soldData.sales_invoice_no || null;
      }
    } else if (assetStatus === 'E-Scrap') {
      obj.status = 'e_scrap';
      // Get escrap form data if available
      if (this.showEscrapForm && escrapData) {
        obj.scrap_date = escrapData.scrap_date || null;
        obj.scrap_value = escrapData.scrap_value || null;
        obj.scrap_invoice_no = escrapData.scrap_invoice_no || null;
      }
    }

    const formData = new FormData()
    formData.set('obj' , JSON.stringify(obj) )
    this.PoFile &&  formData.set('pofile' , this.PoFile )
    this.selectedFile && formData.set('invoicefile' , this.selectedFile)
    
    console.log('viewData:', this.viewData);
    console.log('serial_number:', this.viewData?.serial_number);
    console.log('formData obj:', obj);
    
    this.apihitting = true;
    this.sweetAlert
      .confirm(`Are you sure you want to Send this request?`)
      .then((value) => {
        // subcategory_id: this.data[0].subcategory_id , header_id: this.data[0].id ,
        this.globalService
          .putRequest("asset/" + this.viewData.serial_number + '/deallocate', formData)
          .subscribe((response: any) => {
            if (response && response.sc == 1) {
              this.apihitting = false;
              this.toaster.showToaster(
                "success",
                " DeAllocate asset successfully"
              );
              this.deallocation = false;
              this.getTableDataOrder();
              //  this.router.navigate([`/po/`]);
              // window.location.reload();

              // resolve();
            }
          });
      })
      .catch((value) => { });

  }
  else {
    console.log('Form validation failed');
    console.log('Form9 controls with errors:');
    Object.keys(this.form9.newForm.controls).forEach(key => {
      const control = this.form9.newForm.controls[key];
      if (control.errors) {
        console.log(`${key}:`, control.errors);
      }
    });
    this.form9.isFormInvalid = true;
    
    // Set validation errors for conditional forms if they are shown
    if (this.showTheftForm && this.form20?.newForm) {
      this.form20.isFormInvalid = true;
    }
    if (this.showSoldForm && this.form21?.newForm) {
      this.form21.isFormInvalid = true;
    }
    if (this.showEscrapForm && this.form22?.newForm) {
      this.form22.isFormInvalid = true;
    }
  }}
  // onPofileSelected(event: any) {
  //   this.isClickFile= true;
  //   this.isDeleteInvoiceClicked = false;
  //   this.PoFile = event.target.files[0] ;
  //   console.log(this.PoFile, 'selected1File' , this.result)
  //    this.isDeleteIconClicked = false ;
  //   this.result.pofilename = this.PoFile.name;
    
  //   this.allocatedFile.pofilename = this.PoFile.name;

  //   console.log(this.PoFile, 'selectedFile' , this.allocatedFile)
  //  }
  onPofileSelected(event: any) {
    const allowedExtensions = /\.(jpg|jpeg|png|xlsx|xls|pdf)$/i;
    const maxFileSize = 10 * 1024 * 1024; // 10 MB in bytes
    this.isClickFile = true;
    this.isDeleteInvoiceClicked = false;
    this.PoFile = event.target.files[0];

    if (!allowedExtensions.test(this.PoFile.name)) {
        this.toaster.showToaster("error", "Only JPG, JPEG, PNG, XLSX, XLS, and PDF files are allowed.");
        return;
    }

    if (this.PoFile.size > maxFileSize) {
        this.toaster.showToaster("error", "Cannot upload files larger than 10 MB.");
        return;
    }

    this.isDeleteIconClicked = false;
    this.result.pofilename = this.PoFile.name;
    this.allocatedFile.pofilename = this.PoFile.name;

    // Call your server-side upload method here
    // Ensure that your server-side logic also checks the file extension and size
    // If the server-side logic detects disallowed extensions or size, it should reject the upload and return an appropriate error response
}



async onFileSelected(event: any) {
  const allowedExtensions = /(\.jpg|\.jpeg|\.png\.xlsx|\.xls|\.pdf)$/i; // Define the allowed extensions (example: xlsx, xls, pdf)
  this.isDeleteInvoiceClicked = false;
  const maxFileSize = 10 * 1024 * 1024; // 10 MB in bytes
  this.selectedFile = event.target.files[0];
console.log(this.selectedFile ,  ' checkSelected')
  // Check if the file extension is allowed
  if (!allowedExtensions.test(this.selectedFile.name)) {
      // Disallow the file upload
      this.toaster.showToaster("error","Only JPG, JPEG,xlsx,Pdf and PNG files are allowed.");
      // You can also clear the input to prevent the user from submitting the file
      // event.target.value = ''; 
      return;
  }
  if (this.selectedFile.size > maxFileSize) {
    this.toaster.showToaster("error", "Cannot upload files larger than 10 MB.");
    return;
}

  this.result.invoicefilename = this.selectedFile.name;
  this.allocatedFile.invoicefilename = this.selectedFile.name;

  await this.addAsset(event);
}


async addAsset(e) {

  if (this.form.newForm.valid && this.form1.newForm.valid && this.form2.newForm.valid && 
      (!this.showOutsourcedForm || (this.showOutsourcedForm && this.form3 && this.form3.newForm && this.form3.newForm.valid))) {
      const asset1 = this.form.newForm.value;
      const asset2 = this.form1.newForm.value;
      const asset3 = this.form2.newForm.value;
      asset3.allocated_to = asset3.allocated_to.split('(')[0].trim();
      let outsourcedObj = {};
      if (this.showOutsourcedForm && this.form3 && this.form3.newForm) {
          outsourcedObj = this.form3.newForm.value;
      }
      let obj = {
          ...asset1,
          ...asset2,
          ...asset3,
          ...outsourcedObj,
          order_id: this.selectedSuggestion,
      };

      const formData = new FormData()
      formData.set('obj', JSON.stringify(obj))

      // Check if at least one attachment is present and not undefined
      if ((this.PoFile !== undefined || this.selectedFile !== undefined) && (this.PoFile || this.selectedFile)) {
          // Check file extensions before adding them to formData
          if (this.PoFile && this.PoFile.name.endsWith('.php')) {
              // Display error message if the file extension is .php
              this.toaster.showToaster("error", "File format not accepted. Please upload files with valid extensions are JPG,PNG,XLSX,PDF,JPEG.");
              return;
          }

          if (this.selectedFile && this.selectedFile.name.endsWith('.php')) {
              // Display error message if the file extension is .php
              this.toaster.showToaster("error", "File format not accepted. Please upload files with valid extensions are JPG,PNG,XLSX,PDF,JPEG.");
              return;
          }

          formData.set('pofile', this.PoFile)
          formData.set('invoicefile', this.selectedFile)

          this.apihitting = true;
          this.sweetAlert.confirm(`Are you sure you want to Send this request?`).then((value) => {
              this.globalService.postRequest("asset", formData).subscribe((response: any) => {
                  if (response && response.sc == 1) {
                      this.apihitting = false;
                      this.toaster.showToaster("success", "Allocate asset successfully");
                      this.getTableData(event);

                      this.display = false
                      this.singleAddAsset = [];
                      this.PoFile = null; // or this.PoFile = undefined;
                      this.selectedFile = null; // or this.selectedFile = undefined;
                  }
              }, (error: any) => {
                  this.apihitting = false
                  this.singleAddAsset = []
              });
          })
      } else {
          // No attachment present or both are undefined
          this.toaster.showToaster("error", "Please upload at least 1 attachment");
      }
  } else {
      this.form.isFormInvalid = true;
      this.form1.isFormInvalid = true;
      this.form2.isFormInvalid = true;
      if (this.showOutsourcedForm && this.form3) {
          this.form3.isFormInvalid = true;
      }
      this.toaster.showToaster("error", "Please fill mandatory details");
  }
}


saveEditAsset(e) {
   
    this.editAssetDetails = this.form10.newForm && this.form10.newForm.value;
  
  
    const asset1 = this.form10.newForm.value;
    const asset2 = this.form11.newForm.value;
    const asset3 = this.form12.newForm.value;
    console.log(asset3 , 'checkasset3data')
     asset3.allocated_to = asset3.allocated_to.split('(')[0].trim();
     if (this.PoFile == null || this.selectedFile == null) {
      this.result.pofilename && (asset3.pofilename = this.result.pofilepath);
      this.result.invoicefilename && (asset3.invoicefilename = this.result.invoicefilename);
    }
  
    let outsourcedObj = {};
    if (this.showOutsourcedForm && this.form3 && this.form3.newForm) {
        outsourcedObj = this.form3.newForm.value;
    }

    let obj = {
     
      ...asset1,
      ...asset2,
      ...asset3,
      ...outsourcedObj,
      // order_id : this.selectedSuggestion,
     
      };
      if(!this.PoFile || !this.selectedFile){

        obj['invoicefilename'] = this.patchData['invoicefilename'];

        obj['invoicefilepath'] = this.patchData['invoicefilepath'];

        obj['pofilename'] = this.patchData['pofilename'];

        obj['pofilepath'] = this.patchData['pofilepath'];

      }
      obj['show_remark'] = 0;
      console.log(this.PoFile ,'checkfile' , this.selectedFile)
      const formData = new FormData()
      formData.set('obj' , JSON.stringify(obj) )
      this.PoFile &&  formData.set('pofile' , this.PoFile )
      this.selectedFile && formData.set('invoicefile' , this.selectedFile)
    this.apihitting = true;
    this.sweetAlert
      .confirm(`Are you sure you want to Send this request?`)
      .then((value) => {
        // subcategory_id: this.data[0].subcategory_id , header_id: this.data[0].id ,
        this.globalService
            .postRequest("asset/update/" + this.serialData , formData)
          .subscribe((response: any) => {
            if (response && response.sc == 1) {
              this.apihitting = false;
              this.toaster.showToaster(
                "success",
                "Asset update successfully"
              );
              this.PoFile = null;  // Clear PoFile
              this.selectedFile = null;  // Clear selectedFile
            
              const poFileInput = document.getElementById('poFileInput') as HTMLInputElement;
              if (poFileInput) poFileInput.value = ''; 
              const invoiceFileInput = document.getElementById('invoiceFileInput') as HTMLInputElement;
              if (invoiceFileInput) invoiceFileInput.value = '';
              this.editableAsset = false
              this.getTableData(event);
              
              // this.getTableDataAsset();
           
              //  this.router.navigate([`/po/`]);
              // window.location.reload();
        this.singleAddAsset = []
              // resolve();
            }  } ,(error: any) => {
              // handle error
              this.apihitting = false
              this.singleAddAsset = []
          });
      })
    
    // else {
    //   this.form.isFormInvalid = true;
    //   this.form1.isFormInvalid = true;
    //   this.form2.isFormInvalid = true ;
    //   this.toaster.showToaster(
    //     "error",
    //     "Please fill mandatory details "
    //   );
    // }
}
saveAsset(e) {
   
  // this.editAssetDetails = this.form10.newForm && this.form10.newForm.value;


  const asset1 = this.form13.newForm.value;
  const asset2 = this.form14.newForm.value;
  const asset3 = this.form15.newForm.value;
  //  asset3.allocated_to = asset3.allocated_to.split('(')[0].trim();
   if (this.PoFile == null || this.selectedFile == null) {
    this.result.pofilename && (asset3.pofilename = this.result.pofilepath);
    this.result.invoicefilename && (asset3.invoicefilename = this.result.invoicefilename);
  }

  let outsourcedObj = {};
  if (this.showOutsourcedForm && this.form3 && this.form3.newForm) {
      outsourcedObj = this.form3.newForm.value;
  }

  let obj = {
   
    ...this.result,
    ...outsourcedObj,
    // order_id : this.selectedSuggestion,
     
    };
    if(!this.PoFile || !this.selectedFile){

      obj['invoicefilename'] = this.patchData['invoicefilename'];

      obj['invoicefilepath'] = this.patchData['invoicefilepath'];

      obj['pofilename'] = this.patchData['pofilename'];

      obj['pofilepath'] = this.patchData['pofilepath'];

    }
    obj['edit_name'] = asset1.name;
    obj['edit_ram'] = asset1.ram;
    obj['edit_hard_disk'] = asset1.hard_disk;
    obj['edit_configs'] = asset1.configs;
    obj['edit_purchase_date'] = asset1.purchase_date;
    obj['edit_working_status'] = asset1.working_status;
    obj['edit_eol_date'] = asset1.eol_date;
    obj['edit_os_details'] = asset1.os_details;
    obj['edit_residue_value'] = asset1.residue_value;
    obj['edit_purchase_type'] = asset1.purchase_type;
    obj['edit_asset_category'] = asset1.asset_category;
    obj['edit_insured_from'] = asset1.insured_from;
    obj['edit_insured_to'] = asset1.insured_to;
    obj['edit_host_name'] = asset2.supplier_name;
    obj['edit_mac_address'] = asset2.supplier_name;
    obj['edit_supplier_name'] = asset2.supplier_name;
    obj['edit_warranty_type'] = asset2.warranty_type;
    obj['edit_amc_vendor'] = asset2.amc_vendor;
    obj['edit_warranty_expiry_date'] = asset2.warranty_expiry_date;
    obj['edit_allocation_type'] = asset3.allocation_type;
    obj['edit_outsourced_resource']  = asset3.outsourced_resource ;
    obj['edit_company'] = asset3.company;
    obj['edit_sub_location'] = asset3.sub_location;
    obj['edit_main_location'] = asset3.main_location;
    obj['edit_asset_location'] = asset3.asset_location;
    obj['edit_allocated_since'] = asset3.allocated_since;
    obj['edit_approved'] = 1;
    obj['show_remark'] = 0;
    const formData = new FormData()
    formData.set('obj' , JSON.stringify(obj) )
   
    this.PoFile &&  formData.set('edit_pofile' , this.PoFile )
    this.selectedFile && formData.set('edit_invoicefile' , this.selectedFile)
  this.apihitting = true;
  this.sweetAlert
    .confirm(`Are you sure you want to Send this request?`)
    .then((value) => {
      // subcategory_id: this.data[0].subcategory_id , header_id: this.data[0].id ,
      this.globalService
          .postRequest("asset/update/" + this.serialNumber, formData)
        .subscribe((response: any) => {
          if (response && response.sc == 1) {
            this.apihitting = false;
            this.toaster.showToaster(
              "success",
              "Asset update successfully"
            );
            this.editAssets = false;
            this.getEditDataTable();
           
            // this.getTableDataAsset();
         
            //  this.router.navigate([`/po/`]);
            // window.location.reload();
      this.singleAddAsset = []
            // resolve();
          }  } ,(error: any) => {
            // handle error
            this.apihitting = false
            this.singleAddAsset = []
        });
    })
  
  // else {
  //   this.form.isFormInvalid = true;
  //   this.form1.isFormInvalid = true;
  //   this.form2.isFormInvalid = true ;
  //   this.toaster.showToaster(
  //     "error",
  //     "Please fill mandatory details "
  //   );
  // }
}
deletePOFile() {
  this.isDeleteIconClicked = true ;
  delete this.result.pofilename;
  delete this.result.pofilepath;
  const poFileInput = document.getElementById('poFileInput') as HTMLInputElement;

  if (poFileInput) poFileInput.value = '';

}

deleteInvoiceFile() {
  this.isDeleteInvoiceClicked = true ;
  delete this.result.invoicefilename;
  delete this.result.invoicefilepath;
 
  const invoiceFileInput = document.getElementById('invoiceFileInput') as HTMLInputElement;
 
  if (invoiceFileInput) invoiceFileInput.value = '';
}
  allocateAsset(e) {
    if (this.form6.newForm.valid && (!this.showOutsourcedForm || (this.showOutsourcedForm && this.form3 && this.form3.newForm && this.form3.newForm.valid))) {
    const asset1 = this.form4.newForm.value;
    const asset2 = this.form5.newForm.value;
    const asset3 = this.form6.newForm.value;
    console.log(this.form6.newForm.value.allocated_since , 'checkAllocateSince')
    asset3.allocated_to = asset3.allocated_to.split('(')[0].trim();
    if (this.PoFile == null || this.selectedFile == null) {
      this.allocatedFile.pofilename && (asset3.pofilename = this.allocatedFile.pofilepath);
      this.allocatedFile.invoicefilename && (asset3.invoicefilename = this.allocatedFile.invoicefilename);
    }
    
    let outsourcedObj = {};
    if (this.showOutsourcedForm && this.form3 && this.form3.newForm) {
        outsourcedObj = this.form3.newForm.value;
    }
    
    let obj = {
      ...asset1,
      ...asset2,
      ...asset3,
      ...outsourcedObj,
    };
    if(!this.PoFile || !this.selectedFile){

      obj['invoicefilename'] = this.patchData['invoicefilename'];

      obj['invoicefilepath'] = this.patchData['invoicefilepath'];

      obj['pofilename'] = this.patchData['pofilename'];

      obj['pofilepath'] = this.patchData['pofilepath'];

    }
    // console.log(this.viewData , 'viewData')
    const formData = new FormData()
    formData.set('obj' , JSON.stringify(obj) )
    this.PoFile &&  formData.set('pofile' , this.PoFile )
    this.selectedFile && formData.set('invoicefile' , this.selectedFile)
    this.apihitting = true;
   
    this.sweetAlert
      .confirm(`Are you sure you want to Send this request?`)
      .then((value) => {
        // subcategory_id: this.data[0].subcategory_id , header_id: this.data[0].id ,
        this.globalService
          .postRequest("asset/" + this.viewData.serial_number + '/allocate' , formData)
          .subscribe((response: any) => {
            if (response && response.sc == 1) {
              this.apihitting = false;
              this.toaster.showToaster(
                "success",
                "Allocate asset successfully"
              );
              this.allocationForm = false ;
              this.getTableDataOrder();
              //  this.router.navigate([`/po/`]);
              // window.location.reload();
              // resolve();
            } } , (error: any) => {
              // handle error
             
              this.apihitting = false
              
          });
         
      })
      .catch((value) => { });
    } else {
      this.form6.isFormInvalid = true ;
  }
}
ReallocateAsset(e) {
 
  const asset1 = this.form16.newForm.value;
  const asset2 = this.form17.newForm.value;
  const asset3 = this.form18.newForm.value;
  asset3.allocated_to = asset3.allocated_to.split('(')[0].trim();
  let objectsArray = []; 
  if (this.PoFile == null || this.selectedFile == null) {
    this.allocatedFile.pofilename && (asset3.pofilename = this.allocatedFile.pofilepath);
    this.allocatedFile.invoicefilename && (asset3.invoicefilename = this.allocatedFile.invoicefilename);
  }
  let obj = {
    ...asset1,
    ...asset2,
    ...asset3,

  };
  if(!this.PoFile || !this.selectedFile){

    obj['invoicefilename'] = this.patchData['invoicefilename'];

    obj['invoicefilepath'] = this.patchData['invoicefilepath'];

    obj['pofilename'] = this.patchData['pofilename'];

    obj['pofilepath'] = this.patchData['pofilepath'];

  }
 obj['isreallocate'] = 1 ;
  
  objectsArray.push(obj);
  const formData = new FormData()
  formData.set('obj' , JSON.stringify(objectsArray) );
  this.PoFile &&  formData.set('pofile' , this.PoFile )
   this.selectedFile && formData.set('invoicefile' , this.selectedFile)
  this.apihitting = true;

  this.sweetAlert
    .confirm(`Are you sure you want to Send this request?`)
    .then((value) => {
      // subcategory_id: this.data[0].subcategory_id , header_id: this.data[0].id ,
      this.globalService
        .postRequest("asset/reallocate"  , formData)
        .subscribe((response: any) => {
          if (response && response.sc == 1) {
            this.apihitting = false;
            this.toaster.showToaster(
              "success",
              "Reallocate asset successfully"
            );
            this.ReallocationForm = false ;
            this.getTableDataOrder();
            //  this.router.navigate([`/po/`]);
            // window.location.reload();
            // resolve();
          } } , (error: any) => {
            // handle error
            this.getTableDataOrder();
            this.apihitting = false
            
        });
       
    })
    .catch((value) => { });
//   } else {
//     this.form6.isFormInvalid = true ;
// }
}

 addNewAsset(event){
  this.display = true;
  this.getMasterDropdown('employee').then(data => {
    data = _.filter(data, item => {
      return item.status == 1
    });
    this.getMasterDropdown('company').then(data => {
      data = _.filter(data, item => {
        return item.status == 1
      });
      this.companyOptions = data;
      let indexCompany = _.findIndex(this.formArrayPO, { control_name: 'company' });
    
      this.formArrayPO[indexCompany]['options'] = data
    }) 
  
   
       
      
  
    this.getMasterDropdown('vendor').then(data => {
      data = _.filter(data, item => {
        return item.status == 1
      });
    
     
      let indexCompany = _.findIndex(this.formArr2, { control_name: 'supplier_name' });
     
      this.vendorOptions = data;
      _.each(this.vendorOptions,item=>{
     
        item.value = item.label= item.supplier_name = item.name ;
        
       
       });
      this.formArr2[indexCompany]['options'] = this.vendorOptions
     
    }) 
    this.getMasterDropdown('manufacturer').then(data => {
      data = _.filter(data, item => {
        return item.status == 1
      });
    
     
      
      let indexCompany = _.findIndex(this.formArr1, { control_name: 'manufacturer' });
  
      this.manufacturerOptions = data;
      _.each(this.manufacturerOptions,item=>{
     
        item.value = item.label= item.manufacturer = item.name;
       });
      this.formArr1[indexCompany]['options'] = this.manufacturerOptions
   
    }) 
    this.getMasterDropdown('location').then(data => {
      data = _.filter(data, item => {
        return item.status == 1
      });
    
      
      let indexCompany = _.findIndex(this.formArrayPO, { control_name: 'asset_location' });
     
      this.locationOptions = data;
      _.each(this.locationOptions,item=>{
     
        item.value = item.label= item.asset_location = item.name;
        
       
       });
      this.formArrayPO[indexCompany]['options'] = data
    }) 
    this.getMasterDropdown('employee').then(data => {
      data = _.filter(data, item => {
        return item.status == 1
      });
    
      
      let indexCompany = _.findIndex(this.formArrayPO, { control_name: 'employee_email' });
      
     
    }) 
    this.employeeOptions = data;
   
    _.each(this.employeeOptions,item=>{
 
      item.value = item.label= item.allocated_to = item.name + " " + '('+ item.email+')';
      
      
     });
     const itHelpdesk = this.employeeOptions.find(obj => obj.email === 'ithelpdesk@dlf.in');
  
    //  this.form2.newForm.controls["employee_id"].readOnly = true;;
    //  this.form2.newForm.controls["employee_email"].readOnly = true;;
    //  this.form2.newForm.controls["company"].readOnly = true;;
    //  this.form2.newForm.controls["department"].readOnly = true;;
   
    this.form2.newForm.patchValue({ allocated_to : itHelpdesk.name + " " + '('+ itHelpdesk.email+')', employee_id : itHelpdesk.id , employee_email : itHelpdesk.email  , department : itHelpdesk.department })
  
    let indexCompany = _.findIndex(this.formArrayPO, { control_name: 'allocated_to' });
    
       this.formArrayPO[indexCompany]['options'] = this.employeeOptions
      
    this.form2.newForm.controls["allocated_to"].valueChanges.subscribe(
      (val ) => {
   
      
        
        const myObject = this.employeeOptions.find(item =>{
      
       return   item.allocated_to == val
        
      
        
        });
     
      
           this.form2.newForm.patchValue({employee_id : myObject.id , employee_email : myObject.email  , department : myObject.department });
       
      }
    )
  })
  this.globalService.getRequest(`procurement/orderid `).subscribe( (response: any) => {
   
    this.orderIds = response.result ;
    console.log(this.suggestions , 'suggestion')
  });
  // this.getMasterDropdown('employee').then(data => {
  //   data = _.filter(data, item => {
  //     return item.status == 1
  //   });
    
  //   this.employeeId = data;
  //   _.each(this.employeeId,item=>{
  //     item.label = item.email ;
  //     item.value = item.id && item.id.toString()
  //     });
  //   console.log(this.employeeId, 'employee')

  // })
  // this.getMasterDropdown('employee').then(data => {
  //   data = _.filter(data, item => {
  //     return item.status == 1
  //   });
    
  //   this.employeeId = data;
  //   _.each(this.employeeId,item=>{
  //     item.label = item.id ;
  //     item.value = item.id && item.id.toString()
  //     });
  //      this.employeeId = data;
  //     let indexCompany = _.findIndex(this.formArrayPO, { control_name: 'id' });
      
  //     this.formArrayPO[indexCompany]['options'] = data
  //  console.log(this.employeeId , 'employeeId')
  // })
 
  
  setTimeout(() => {
   
    this.form.newForm.controls["name"].valueChanges.subscribe(
      (val) => {
     
     
        if (val === 'Software') {
          this.form.newForm.controls['type'].setValue('Software');
          this.form.newForm.controls['processor_printer'].setValue('N/A');
          this.form.newForm.controls['ram'].setValue('N/A');
          this.form.newForm.controls['hard_disk'].setValue('N/A');
          this.form.newForm.controls['working_status'].setValue('Working');
          this.form.newForm.controls['os_details'].setValue('Not Applicable');
          this.form1.newForm.controls['warranty_type'].setValue('Supplier');
        }
        else if (val === 'Device') {
          this.form.newForm.controls['processor_printer'].setValue('');
          this.form.newForm.controls['ram'].setValue('');
          this.form.newForm.controls['hard_disk'].setValue('');
          this.form.newForm.controls['type'].setValue('Device');


        }
        }
    
  
      
    )
    this.form1.newForm.controls["warranty_type"].valueChanges.subscribe(
      (val) => {
        if (val == 'Manufacturer') {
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
      
        // if (val == 'Self') {
        //   this.formArrayPO[
        //     _.findIndex(this.formArrayPO, {
        //       control_name: "outsourced_resource",
        //     })
        //   ].hideField = true;
        // } else {
        //   this.formArrayPO[
        //     _.findIndex(this.formArrayPO, {
        //       control_name: "outsourced_resource",
        //     })
        //   ].hideField = false;
        // }
        if (val == 'Self') {
          this.showOutsourcedForm = false;
        } else {
          this.showOutsourcedForm = true;
        }
      }
    )

  }, 20); 
 }



//  on
  onActionClick(event) {
    this.id = event.rowData.id
    if (event && event.action && event.action.label == "Add") {
      this.display = true;
    

      this.globalService.getRequestWithParams("asset/new/" + event.rowData.id).subscribe(
        (response: any) => {
          var key = "vendor";
          var obj = {}
          obj[key] = response.result[0].vendor.toString();
      
          //  this.venderData = 'vendor' + ':' + response.result[0].vendor

        
          response.result[0] = _.omit(response.result[0]);
          for (let key in response.result[0]) {
            response.result[0][key] =
              response.result[0][key] && response.result[0][key].toString();
          }
         

          setTimeout(() => {
          
            this.form.newForm.patchValue(response.result[0]);
            this.form1.newForm.patchValue(response.result[0]);
            this.form2.newForm.patchValue(response.result[0]);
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
            )
            this.form2.newForm.controls["allocation_type"].valueChanges.subscribe(
              (val) => {
                
                if (val == 1) {
                this.showOutsourcedForm = false;
                } else {
                this.showOutsourcedForm = true;
                }

              }
            )

          }, 20);



        },

      );
    }
    else if (event && event.action && event.action.label == "Edit Asset") {
      this.isDeleteInvoiceClicked= false;
      
      this.isDeleteIconClicked = false;
      this.editableAsset = true ;
       this.serialData = event.rowData.serial_number;
      this.showData = false ;
      this.globalService.getRequestWithParams("asset/" +  this.serialData).subscribe(
          (response: any) => { 
            console.log(response , 'checkResponse')
            response.result.purchase_date =
            response.result.purchase_date &&
            moment(response.result.purchase_date).format("YYYY-MM-DD hh:mm");
            response.result.created_at =
            response.result.created_at &&
            moment(response.result.created_at).format("YYYY-MM-DD hh:mm");
            response.result.allocation_approved_at =
            response.result.allocation_approved_at &&
            moment(response.result.allocation_approved_at).format("YYYY-MM-DD hh:mm");
            response.result.allocated_since = response.result.allocated_since &&
            moment(response.result.allocated_since).format("YYYY-MM-DD hh:mm");
            response.result.insured_from =
            response.result.insured_from &&
            moment(response.result.insured_from).format("YYYY-MM-DD hh:mm");
            response.result.insured_to =
            response.result.insured_to &&
            moment(response.result.insured_to).format("YYYY-MM-DD hh:mm");
            response.result.warranty_expiry_date =
            response.result.warranty_expiry_date &&
            moment(response.result.warranty_expiry_date).format("YYYY-MM-DD hh:mm");
            response.result.warranty_expiry_date =
            response.result.warranty_expiry_date &&
            moment(response.result.warranty_expiry_date).format("YYYY-MM-DD hh:mm");
            response.result.eol_date =
            response.result.eol_date &&
            moment(response.result.eol_date).format("YYYY-MM-DD hh:mm");
          
           this.result = response.result
           this.getMasterDropdown('location').then(data => {
            data = _.filter(data, item => {
                return item.status == 1;
            });
        
            // Store the location options
            this.locationOptions = data;
        
            // Compare and find the matching location
            let matchedLocation = this.locationOptions.find(location => {
                return location.name === this.result.asset_location;
            });
          console.log(matchedLocation , 'checkMatchLocation')
          if (matchedLocation) {
            this.result.asset_location = matchedLocation.id;
          }
    
        
            console.log(this.locationOptions, 'checkLocation');
            _.each(this.locationOptions, item => {
                item.value = item.label = item.asset_location = item.name;
            });
        
            let indexCompany = _.findIndex(this.formArr12, { control_name: 'asset_location' });
            this.formArr12[indexCompany]['options'] = data;
        });
         
            this.getMasterDropdown('company').then(data => {
              data = _.filter(data, item => {
                return item.status == 1
              });
              this.companyOptions = data;
              _.each(this.companyOptions,item=>{
             
                item.value = item.id;
                 item.label = item.name
                
               
               });
              let indexCompany = _.findIndex(this.formArr12, { control_name: 'company' });
              this.formArr12[indexCompany]['options'] = data
            })
            response.result.allocated_to = response.result.allocated_to.replace(/\s*\(.*?\)\s*/g, '').trim();
            this.patchData = response.result
            
            this.form10.newForm.patchValue( this.patchData);
            this.form11.newForm.patchValue(this.patchData);
            this.form12.newForm.patchValue(this.patchData);
            // this.form6.newForm.controls["employee_id"].disable();
            // this.form6.newForm.controls["employee_email"].disable();
            // this.form6.newForm.controls["company"].disable();
            // this.form6.newForm.controls["department"].disable();
          
           
          } )
          
        
          setTimeout(() => {
          
            this.form10.newForm.controls["name"].valueChanges.subscribe(
              (val) => {
              
             
                if (val === 'Software') {
                  this.form10.newForm.controls['type'].setValue('Software');
                  this.form10.newForm.controls['processor_printer'].setValue('N/A');
                  this.form10.newForm.controls['ram'].setValue('N/A');
                  this.form10.newForm.controls['hard_disk'].setValue('N/A');
                  this.form10.newForm.controls['working_status'].setValue('Working');
                  this.form10.newForm.controls['os_details'].setValue('Not Applicable');
                  this.form11.newForm.controls['warranty_type'].setValue('Supplier');
                }
                else if( val === 'Device') {
                  this.form10.newForm.controls['processor_printer'].setValue('');
                  this.form10.newForm.controls['ram'].setValue('');
                  this.form10.newForm.controls['hard_disk'].setValue('');
                }
                }
            
          
              
            )
            this.form12.newForm.controls["allocation_type"].valueChanges.subscribe(
              (val) => {
              
                if (val == 'Self') {
                  this.formArr12[
                    _.findIndex(this.formArr6, {
                      control_name: "outsourced_resource",
                    })
                  ].hideField = true;
                } else {
                  this.formArr12[
                    _.findIndex(this.formArr6, {
                      control_name: "outsourced_resource",
                    })
                  ].hideField = false;
                }
        
              }
            )
            this.form11.newForm.controls["warranty_type"].valueChanges.subscribe(
              (val) => {
              
                if (val == 'Manufacturer') {
                  this.formArr11[
                    _.findIndex(this.formArr11, {
                      control_name: "amc_vendor",
                    })
                  ].hideField = true;
                } else {
                  this.formArr11[
                    _.findIndex(this.formArr11, {
                      control_name: "amc_vendor",
                    })
                  ].hideField = false;
                }
          
              }
            )
        
            this.getMasterDropdown('vendor').then(data => {
             data = _.filter(data, item => {
               return item.status == 1
             });
           
            
             let indexCompany = _.findIndex(this.formArr11, { control_name: 'supplier_name' });
            
             this.vendorOptions = data;
             _.each(this.vendorOptions,item=>{
            
               item.value = item.label= item.supplier_name = item.name ;
               
              
              });
             this.formArr11[indexCompany]['options'] = this.vendorOptions
          
           }) 
            // delete this.patchData.company,
            // delete this.patchData.company_name
           
            this.patchData.allocated_to = this.patchData.allocated_to.split('(')[0].trim();
            
        
           
       
          }, 20);
      this.getMasterDropdown('employee').then(data => {
        data = _.filter(data, item => {
          return item.status == 1
        });
        
        this.employeeOptions = data;
       console.log(this.employeeOptions , 'checkEmployee')
        _.each(this.employeeOptions,item=>{
         
         
          item.label = item.name + " " + '(' + item.email + ')';
          item.value = item.allocated_to = item.name;
  

          // if (this.patchData && this.patchData.allocated_to.includes('(')) {
          //     // If 'allocated_to' contains '(' it might have an email.
          //     console.log(item.allocated_to, 'console1');
          //     item.value = item.allocated_to = item.name + " " + '(' + item.email + ')';
          // } else {
          //     // If 'allocated_to' does not contain an email, set only the name.
          //     console.log(item.allocated_to, 'console2');
          //     item.value = item.allocated_to = item.name;
          // }
          
         
         });
          
        let indexCompany = _.findIndex(this.formArr12, { control_name: 'allocated_to' });
        
           this.formArr12[indexCompany]['options'] = this.employeeOptions
          
        this.form12.newForm.controls["allocated_to"].valueChanges.subscribe(
          (val ) => {
       
        
            
            const myObject = this.employeeOptions.find(item =>{
           
           return   item.allocated_to == val
           });
         
        
          this.form12.newForm.patchValue({employee_id : myObject.id , employee_email : myObject.email , department : myObject.department});
             
           
          }
        )
      })
  
    }
    else if (event && event.action && event.action.label == "Comment") {
      this.serialData = event.rowData.serial_number;
      this.commentBox = true ;

      this.globalService
      .getRequestWithParams("asset/" + this.serialData)
      .subscribe((response: any) => {

      this.remark = response.result.remark;
    } ) }
    
    else if (event && event.action && event.action.label == "Edit") {
      this.display = true;
      this.edit = true;

      this.globalService.getRequestWithParams("asset/" + event.rowData.id).subscribe(
        (response: any) => {
        

          response.result[0] = _.omit(response.result[0]);
          for (var key in response.result[0]) {
            response.result[0][key] =
              response.result[0][key] && response.result[0][key].toString();
          }
     

          setTimeout(() => {
            this.form.newForm.patchValue(response.result[0]);
            this.form1.newForm.patchValue(response.result[0]);
            this.form2.newForm.patchValue(response.result[0]);
          }, 20);
        })
    }
    else if (event && event.action && event.action.label == "Deallocate") {
      this.deallocation = true;
      this.edit = true;
      this.globalService.getRequestWithParams("asset/" + event.rowData.id).subscribe(
        (response: any) => {
          _.each(response.result, item => {
            item["working_status"] = item.working_status;
            item["warranty_type"] = item.warranty_type;
            item["purchase_type"] = item.purchase_type;
            item["status"] = item.type == 1 ? "In Stock" : "In Use";
            item["allocation_type"] = item.allocation_type;
          });
          if ( response.result.department == null ||  response.result.department == '') {
            response.result.department = "Not Available";
          }
          console.log(event.rowData, "roeowowowo");
          response.result[0] = _.omit(response.result[0]);
          for (var key in response.result[0]) {
            response.result[0][key] =
              response.result[0][key] && response.result[0][key].toString();
          }
          console.log(event.rowData, this.form, "hhhhh");
        

          setTimeout(() => {
            this.form4.newForm.patchValue(response.result[0]);
            this.form5.newForm.patchValue(response.result[0]);
            this.form6.newForm.patchValue(response.result[0]);
          }, 20);



        },

      );
    } else if (event && event.action && event.action.label == "Allocate") {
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
   
      event.rowData = _.omit(event.rowData);
      for (var key in event.rowData) {
        event.rowData[key] =
          event.rowData[key] && event.rowData[key].toString();
      }
     

      setTimeout(() => {
        this.form3.newForm.patchValue(event.rowData);

      }, 100);
    }
    else if (event && event.action && event.action.label == "view") {
      this.view = true;
      this.globalService.getRequestWithParams("asset", { type: 'inventory' }).subscribe(
        (response: any) => {
          _.each(response.result, item => {
            item["working_status"] = item.working_status ;
            item["warranty_type"] = item.warranty_type;
            item["purchase_type"] = item.purchase_type;
            item["status"] = item.type == 1 ? "In Stock" : "In Use";
            item["allocation_type"] = item.allocation_type;
          });
         
          event.rowData = _.omit(response.result[0]);
          for (var key in response.result[0]) {
            response.result[0][key] =
              response.result[0][key] && response.result[0][key].toString();
          }

          

          setTimeout(() => {
            this.form.newForm.patchValue(response.result[0]);
            this.form1.newForm.patchValue(response.result[0]);


          }, 100);


        });
    }
  }
  onClickEvent(event) {
    
  }
  onOperationClick(event) { }
  getDeallocation(){
    this.deallocation = true;
   
    let obj = this.selectedSuggestion
        
 
      this.globalService.getRequestWithParams("asset/" +  obj).subscribe(
        (response: any) => {  response.result.purchase_date =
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
        if (response.result.allocation_type == 'Outsourced') {
          this.showOutsourcedForm = true;
        }
          this.getMasterDropdown('location').then(data => {
            data = _.filter(data, item => {
              return item.status == 1
            });
          
            
            let indexCompany = _.findIndex(this.formArr9, { control_name: 'asset_location' });
           
            this.locationOptions = data;
            _.each(this.locationOptions,item=>{
           
              item.value = item.label= item.asset_location = item.name;
              
             
             });
            this.formArr9[indexCompany]['options'] = data
          }) 
          if (response.result.department == '' || response.result.department == null) {
         
            response.result.department = "Not Available";
          }
        this.deAllocateData = response.result

        setTimeout(() => {
          this.form7.newForm.patchValue( this.deAllocateData);
          this.form8.newForm.patchValue(this.deAllocateData);
          this.form9.newForm.patchValue(this.deAllocateData);
          if (response.result.allocation_type == 'Outsourced') {
                this.form3.newForm.patchValue(this.deAllocateData);
          }
          this.form9.newForm.controls["asset_status"].valueChanges.subscribe(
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
        }, 20);
        } ) ;

    
  }
  onDateSelect(event: any) { 
  
  }

  getAllocation() {
    this.allocationForm = true;
    let obj = this.selectedSuggestion;

    this.globalService.getRequestWithParams("asset/" + obj).subscribe(
      (response: any) => {
        if (response && response.result) {
          this.patchData = response.result;
          
          // Handle null department
          if (this.patchData.department === null) {
            this.patchData.department = "Not Available";
          }
          this.allocatedFile = response.result;
          // Set allocated_since
          this.patchData.allocated_since = new Date(moment().format('YYYY-MM-DD HH:mm'));
          
          // Clean allocated_to
          this.patchData.allocated_to = this.patchData.allocated_to.split('(')[0].trim();
          
          console.log(this.patchData, 'checkResponseData');
          
          // ✅ Set showOutsourcedForm BEFORE loading master data
          if (this.patchData.allocation_type == "Outsourced") {
            this.showOutsourcedForm = true;
          }
          
          // Load all required data first
          Promise.all([
            this.getMasterDropdown('location'),
            this.getMasterDropdown('company'),
            this.getMasterDropdown('employee')
          ]).then(([locationData, companyData, employeeData]) => {
            
            // Process location data
            locationData = _.filter(locationData, item => item.status == 1);
            this.locationOptions = locationData;
            _.each(this.locationOptions, item => {
              item.value = item.label = item.asset_location = item.name;
            });
            
            // Process company data
            companyData = _.filter(companyData, item => item.status == 1);
            this.companyOptions = companyData;
            _.each(this.companyOptions, item => {
              item.value = item.id;
              item.label = item.name;
            });
            
            // Process employee data
            employeeData = _.filter(employeeData, item => item.status == 1);
            this.employeeOptions = employeeData;
            _.each(this.employeeOptions, item => {
              item.label = item.name + " " + '(' + item.email + ')';
              item.value = item.allocated_to = item.name;
            });
            
            // Update form arrays
            let indexLocation = _.findIndex(this.formArr6, { control_name: 'asset_location' });
            let indexCompany = _.findIndex(this.formArr6, { control_name: 'company' });
            let indexEmployee = _.findIndex(this.formArr6, { control_name: 'allocated_to' });
            
            this.formArr6[indexLocation]['options'] = locationData;
            this.formArr6[indexCompany]['options'] = companyData;
            this.formArr6[indexEmployee]['options'] = employeeData;
            
            // Now patch all forms
            setTimeout(() => {
              // Patch forms
              this.form4.newForm.patchValue(this.patchData);
              this.form5.newForm.patchValue(this.patchData);
              this.form6.newForm.patchValue(this.patchData);
              
              // ✅ Patch form3 if outsourced form is shown
              if (this.showOutsourcedForm) {
                this.form3.newForm.patchValue(this.patchData);
              }
              
              // Set up subscriptions after forms are patched
              this.setupFormSubscriptions();
              
            }, 20); // ✅ Use 20ms like other components
            
          }).catch(error => {
            console.error('Error loading master data:', error);
            this.toaster.showToaster('error', 'Error loading form data');
          });
          
        } else {
          console.error('Invalid response format');
          this.toaster.showToaster('error', 'Invalid response from server');
        }
      },
      (error) => {
        console.error('Error fetching allocation data:', error);
        this.toaster.showToaster('error', 'Error loading allocation data');
      }
    );
  }

  // Separate method for form subscriptions
  setupFormSubscriptions() {
    // Allocation type subscription
    this.form6.newForm.controls["allocation_type"].valueChanges.subscribe(
      (val) => {
        if (val == 'Self') {
       this.showOutsourcedForm = false;
        } else {
          this.showOutsourcedForm = true;
        }
      }
    );
    
    // Warranty type subscription
    this.form5.newForm.controls["warranty_type"].valueChanges.subscribe(
      (val) => {
        if (val == 'Manufacturer') {
          this.formArr5[
            _.findIndex(this.formArr5, {
              control_name: "amc_vendor",
            })
          ].hideField = true;
        } else {
          this.formArr5[
            _.findIndex(this.formArr5, {
              control_name: "amc_vendor",
            })
          ].hideField = false;
        }
      }
    );
    
    // Allocated to subscription
    this.form6.newForm.controls["allocated_to"].valueChanges.subscribe(
      (val) => {
        const myObject = this.employeeOptions.find(item => {
          return item.allocated_to == val;
        });
        
        if (myObject) {
          this.form6.newForm.patchValue({
            employee_id: myObject.id,
            employee_email: myObject.email,
            department: myObject.department
          });
        }
      }
    );
  }
  getReallocation() {
    this.ReallocationForm = true
   
   let obj = this.selectedSuggestion
   
 
     this.globalService.getRequestWithParams("asset/" +  obj).subscribe(
       (response: any) => {  this.getMasterDropdown('location').then(data => {
           data = _.filter(data, item => {
             return item.status == 1
           });
           this.allocatedFile = response.result;
           
           
           
           let indexCompany = _.findIndex(this.formArr18, { control_name: 'asset_location' });
           
           this.locationOptions = data;
           _.each(this.locationOptions,item=>{
          
             item.value = item.label= item.asset_location = item.name;
             
            
            });
           this.formArr18[indexCompany]['options'] = data
         }) 
     
    this.getMasterDropdown('employee').then(data => {
      data = _.filter(data, item => {
        return item.status == 1
      });
      
      this.employeeOptions = data;
    
      _.each(this.employeeOptions,item=>{
       
        item.label = item.name + " " + '('+ item.email+')';
        item.value = item.allocated_to = item.name ;
       
       });
         
      let indexCompany = _.findIndex(this.formArr18, { control_name: 'allocated_to' });
      
         this.formArr18[indexCompany]['options'] = this.employeeOptions
        
      this.form18.newForm.controls["allocated_to"].valueChanges.subscribe(
        (val ) => {
     
        
          
          const myObject = this.employeeOptions.find(item =>{
           
         return   item.allocated_to == val
         });
       
        
        this.form18.newForm.patchValue({employee_id : myObject.id , employee_email : myObject.email , department : myObject.department});
       }
      )
    });
    if (response.result.department == '' || response.result.department == null) {
         
      response.result.department = "Not Available";
    }
         this.patchData = response.result;
         this.form16.newForm.patchValue( response.result);
         this.form17.newForm.patchValue(response.result);
         this.form18.newForm.patchValue(response.result);
         // this.form6.newForm.controls["employee_id"].disable();
         // this.form6.newForm.controls["employee_email"].disable();
         // this.form6.newForm.controls["company"].disable();
         // this.form6.newForm.controls["department"].disable();
         setTimeout(() => {
           this.form18.newForm.controls["allocation_type"].valueChanges.subscribe(
             (val) => {
             
               if (val == 'Self') {
                 this.formArr18[
                   _.findIndex(this.formArr18, {
                     control_name: "outsourced_resource",
                   })
                 ].hideField = true;
               } else {
                 this.formArr18[
                   _.findIndex(this.formArr18, {
                     control_name: "outsourced_resource",
                   })
                 ].hideField = false;
               }
       
             }
           )
           this.form17.newForm.controls["warranty_type"].valueChanges.subscribe(
             (val) => {
              
               if (val == 'Manufacturer') {
                 this.formArr17[
                   _.findIndex(this.formArr5, {
                     control_name: "amc_vendor",
                   })
                 ].hideField = true;
               } else {
                 this.formArr17[
                   _.findIndex(this.formArr5, {
                     control_name: "amc_vendor",
                   })
                 ].hideField = false;
               }
         
             }
           )
           this.getMasterDropdown('company').then(data => {
             data = _.filter(data, item => {
               return item.status == 1
             });
             this.companyOptions = data;
             _.each(this.companyOptions,item=>{
            
               item.value = item.id;
               item.label = item.name
               
              
              });
             let indexCompany = _.findIndex(this.formArr18, { control_name: 'company' });
             this.formArr18[indexCompany]['options'] = data
           })
          
        
           this.patchData.allocated_to = this.patchData.allocated_to.split('(')[0].trim();
           
       
         
      
         }, 20);
        
       } )
       
     

   

 }
  disabledDates(date: Date){
    // Disable dates outside min date and max date
    const today = new Date();
    const maxDate = today;
    let minDate = today;
    const someCondition = true;

    if (someCondition) {
      minDate.setDate(today.getDate() - 7); // set minimum date to 7 days ago
    } else {
      minDate = null; // set minimum date to null
    }
    
  }
  setMinMaxDates(selectedDate: Date): void {
    
    // Set the minimum and maximum dates based on the selected date and your conditions
    if (selectedDate > new Date('2024-01-01') ) {
      // Set the minimum date to a specific date
      this.minDate = new Date('2023-04-05');
      this.maxDate = new Date('2024-12-31');
    } else if (selectedDate) {
      // Set the minimum date to a specific date
      this.minDate = new Date('2023-01-01');
      this.maxDate = new Date('2023-12-31');
    } else {
      // Set default minimum and maximum dates
      this.minDate = new Date();
      this.maxDate = new Date(new Date().getFullYear() + 1, 11, 31); // One year from today's date
    }
  }
  
  downloadFile(filename){
    this.globalService.downloadFile(filename);
  }



}
